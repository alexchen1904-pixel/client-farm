import { sys } from "cc";
import { DEBUG } from "cc/env";
import { CommonHelper } from "db://assets/GameFrame/Managers/CommonHelper";
import { oops } from "../Oops";
import { ISocket, NetData } from "./NetInterface";
import { sproto } from "./protocol/sproto.mjs";
import { WebSock } from "./WebSock";

type VoidFunc = () => void;
type BoolFunc = (param?: any) => boolean;
type ParamFunc = (param: any) => void;

/** 网络连接状态 */
export enum NetNodeState {
    Closed,      // 已关闭
    Connecting,  // 握手中
    Connected,   // 可收发业务数据
}

/** 建立连接时的参数 */
export interface NetConnectOptions {
    host?: string;
    port?: number;
    /** 与 host+port 二选一 */
    url?: string;
    /** -1 永久重连；0 不自动重连；正整数为剩余重试次数 */
    autoReconnect?: number;
    /** 连接成功后是否走登录流程 */
    isLogin?: boolean;
}

/** 自动重连默认次数（与 LoginModel 配置一致） */
export const maxAutoReconnectCount = 3;

/** 连接握手超时（毫秒） */
const CONNECT_TIMEOUT_MS = 5000;

/**
 * 网络管理器（单例）
 *
 * 职责：
 * - WebSocket 连接 / 断开 / 超时 / 自动重连
 * - sproto 编解码与 C2S 请求、S2C 推送分发
 * - 前后台切换时断开 / 重连
 *
 * 协议回调注册约定：每个 proto 只注册一个处理函数，由业务 Model 集中注册，
 * 不使用 EventTarget 广播，避免同一消息多处处理导致逻辑混乱。
 */
export class NetMgr {
    //#region 单例
    private static _inst: NetMgr;

    public static get inst(): NetMgr {
        if (this._inst == null) {
            this._inst = new NetMgr();
        }
        return this._inst;
    }
    //#endregion

    //#region 对外状态
    /** 最近一次收到服务器数据的时间戳 */
    public lastRecvTime: number;
    /** 是否处于后台（拼写保留，外部已引用） */
    public isInBackround = false;
    //#endregion

    //#region 连接与 Socket
    /** 因切后台主动断开，回前台需重连 */
    private _disconnectedByBackground = false;
    protected _isSocketInit = false;
    protected _isSocketOpen = false;
    protected _socket: ISocket | null = null;
    protected _state: NetNodeState = NetNodeState.Closed;

    protected _connectedCallback: ParamFunc | null = null;
    protected _disconnectCallback: BoolFunc | null = null;
    protected _connectedTimeOutCallback: VoidFunc | null = null;

    protected _connectOptions: NetConnectOptions | null = null;
    protected _autoReconnect = 0;

    private _connectTimer: ReturnType<typeof setTimeout> | null = null;
    private _reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    private _lastConnectTime = 0;
    //#endregion

    //#region sproto 与协议分发
    protected c2s_proto;
    protected s2c_proto;
    protected send_request;
    protected s2c_host;

    /** C2S 响应：session 对应请求的回调 */
    c2s_process_fun: Record<string, (data: any) => void> = {};
    /** S2C 推送：服务器主动下发 */
    s2c_process_fun: Record<string, (data: any) => void> = {};
    _session = 0;
    //#endregion

    //#region 日志
    private is_log_message_log = true;
    private filter_log_msg_c2s = new Set<string>();
    private filter_log_msg_s2c = new Set<string>();
    private heartbeat_proto_names = new Set(["heartbeat", "heartbeat_pause", "heartbeat_resume"]);
    private is_log_heartbeat = false;
    //#endregion

    //#region 初始化
    /** 加载 sproto 二进制并构建编解码器 */
    public init(c2s_bin: Uint8Array, s2c_bin: Uint8Array) {
        this.is_log_message_log = DEBUG;

        this.c2s_proto = sproto.createNew(c2s_bin);
        this.s2c_proto = sproto.createNew(s2c_bin);

        this.s2c_host = this.s2c_proto.host();
        this.send_request = this.s2c_host.attach(this.c2s_proto);
    }

    /** 注册连接成功 / 断线 / 连接超时回调 */
    public setCallBacks(connectFun: ParamFunc, disconnectFun: BoolFunc, connectTimeOutFun: VoidFunc) {
        this._connectedCallback = connectFun;
        this._disconnectCallback = disconnectFun;
        this._connectedTimeOutCallback = connectTimeOutFun;
    }

    public setLogMessage(is_log: boolean) {
        this.is_log_message_log = is_log;
    }

    protected initSocket() {
        this._socket = new WebSock();
        this._session = 0;
        this._socket.onConnected = (event) => { this.onConnected(event); };
        this._socket.onMessage = (msg) => { this.onMessage(msg); };
        this._socket.onError = (event) => { this.onError(event); };
        this._socket.onClosed = (event) => { this.onClosed(event); };
        this._isSocketInit = true;
    }

    /** 清空 Socket 事件回调，防止 close 后仍触发 onClosed 引发重连 */
    public clearSocketCB() {
        this._socket?.clearCB();
    }
    //#endregion

    //#region 连接 / 断开
    public connectUrl(url: string, autoReconnect = 0, isLogin = false): boolean {
        oops.log.logView(`connectUrl ${url}`);
        return this.connect({ url, autoReconnect, isLogin });
    }

    /**
     * 发起连接。仅 Closed 状态可进入；Connecting / Connected 时返回 false。
     */
    public connect(options: NetConnectOptions): boolean {
        if (this._state !== NetNodeState.Closed) {
            return false;
        }

        this.initSocket();
        this._state = NetNodeState.Connecting;

        if (!this._socket!.connect(options)) {
            this._state = NetNodeState.Closed;
            this._socket = null;
            return false;
        }

        if (options && typeof options.autoReconnect === "number") {
            this._autoReconnect = options.autoReconnect;
        }
        oops.log.logNet(`NetMgr connect autoReconnect: ${this._autoReconnect}`);

        this._lastConnectTime = sys.now();
        this._connectOptions = options;

        this.clearReconnectTimer();
        this.startConnectTimeout();

        return true;
    }

    /**
     * 客户端主动关闭（登出、切后台重连等）。
     * 与历史实现保持一致：向 WebSocket 始终发送正常关闭码 1000；
     * 入参 code 保留仅为兼容签名，当前业务调用均为 close() 无参。
     */
    close(_code?: number, reason?: string) {
        this.clearTimer();
        this._socket?.close(1000, reason);
        this._isSocketOpen = false;
        this._state = NetNodeState.Closed;
    }

    /**
     * 登出 / 页面销毁时关闭连接。
     * 先清回调再 close，避免触发业务层断线重连。
     */
    public shutdown(code = 1000, reason?: string) {
        this.clearTimer();
        this.clearSocketCB();
        if (this._socket != null) {
            this._socket.close(code, reason);
            this._socket = null;
        }
        this._state = NetNodeState.Closed;
        this._isSocketOpen = false;
        this.isInBackround = false;
        this._disconnectedByBackground = false;
    }

    public isConnect() {
        return this._state === NetNodeState.Connected;
    }

    public isConnecting() {
        return this._state === NetNodeState.Connecting;
    }

    get autoReconnect() {
        return this._autoReconnect;
    }

    set autoReconnect(value: number) {
        this._autoReconnect = value;
    }

    /** 距离上次 connect 调用经过的毫秒数 */
    getConnectElapseTime() {
        return sys.now() - this._lastConnectTime;
    }
    //#endregion

    //#region 收发数据
    /** 发送 sproto 业务包（Connected 状态下递增 session） */
    public sendData(proto_name: string, data: any) {
        if (this._state !== NetNodeState.Connected) {
            console.error(`连接中。。`);
            return -1;
        }

        this._session++;
        const dataArr = this.send_request(proto_name, data, this._session);
        const dataUnit8Arr = new Uint8Array(dataArr);
        this._socket?.send(dataUnit8Arr);

        if (this.isHeartbeatProto(proto_name)) {
            this.logHeartbeatSend(proto_name, data, this._session);
        } else if (this.is_log_message_log && !this.filter_log_msg_c2s.has(proto_name)) {
            oops.log.logNet(this.parseJsonStringsDeep(data), "客户端发送: " + proto_name);
        }
        return dataUnit8Arr;
    }

    /** 发送原始二进制（一般用 sendData） */
    send(buf: NetData): number {
        if (this._state !== NetNodeState.Connected) {
            console.error(`连接中。。`);
            return -1;
        }
        return this._socket!.send(buf);
    }
    //#endregion

    //#region 协议注册
    public addC2SFun(proto_name: string, fun: (data: any) => void) {
        if (this.c2s_process_fun[proto_name] != null) {
            console.error("addC2SFun already exist " + proto_name);
            return;
        }
        if (this.c2s_proto.queryproto(proto_name) == null) {
            console.error("Network addC2SFun proto not exist protoanme = ", proto_name);
            return;
        }
        this.c2s_process_fun[proto_name] = fun;
    }

    public addS2CFun(proto_name: string, fun: (data: any) => void) {
        if (this.s2c_process_fun[proto_name] != null) {
            console.error("addS2CFun already exist " + proto_name);
            return;
        }
        if (this.s2c_proto.queryproto(proto_name) == null) {
            console.error("Network addS2CFun proto not exist protoanme = ", proto_name);
            return;
        }
        this.s2c_process_fun[proto_name] = fun;
    }

    public removeS2CFun(proto_name: string) {
        if (this.s2c_process_fun[proto_name] == null) {
            console.warn("removeS2CFun not exist " + proto_name);
            return;
        }
        this.s2c_process_fun[proto_name] = null;
    }

    /** 批量注册 C2S / S2C 处理函数（Map 形式） */
    public addProtoFun(c2s: Map<string, (data: any) => void>, s2c: Map<string, (data: any) => void>) {
        for (const [key, value] of c2s) {
            this.addC2SFun(key, value);
        }
        for (const [key, value] of s2c) {
            this.addS2CFun(key, value);
        }
    }
    //#endregion

    //#region 自动重连
    /** delay > 0 时延迟执行；否则立即消耗一次重连次数并 connect */
    tryAutoReconnect(delay = 0) {
        if (this._autoReconnect <= 0) {
            console.error("重连次数用完");
            return;
        }

        this.clearReconnectTimer();

        if (delay > 0) {
            this._reconnectTimer = setTimeout(() => {
                this._reconnectTimer = null;
                this.tryAutoReconnect(0);
            }, delay);
            return;
        }

        this._autoReconnect--;
        if (this._socket != null) {
            this._socket.close();
            this._socket = null;
        }
        this._state = NetNodeState.Closed;
        this._isSocketOpen = false;

        if (this._connectOptions) {
            this._connectOptions.autoReconnect = this._autoReconnect;
        }
        this.connect(this._connectOptions!);
    }
    //#endregion

    //#region Socket 事件
    protected onConnected(_event: unknown) {
        oops.log.logNet("网络已连接");
        this._isSocketOpen = true;
        this._state = NetNodeState.Connected;
        this.lastRecvTime = sys.now();

        this.clearConnectTimer();

        this._connectedCallback?.(this._connectOptions?.isLogin ?? false);
    }

    /**
     * 收到完整二进制包：sproto 解包后按 REQUEST(S2C) / RESPONSE(C2S) 分发。
     */
    protected onMessage(msg: NetData) {
        if (!msg) {
            return;
        }

        this.lastRecvTime = sys.now();

        const dataArr = Array.prototype.slice.call(new Uint8Array(msg as ArrayBuffer));
        const rets = this.s2c_host.dispatch(dataArr);
        const { type: t, session, name: proto_name, result: prototab } = rets;

        if (t === "REQUEST") {
            this.dispatchS2C(rets.pname, prototab);
        } else if (t === "RESPONSE") {
            this.dispatchC2S(proto_name, prototab);
        } else {
            oops.log.logNet("not process type t = " + t);
        }
    }

    protected onError(event: unknown) {
        console.error(event);
        // 统一走断线清理，与 onClosed 一致
        this.onClosed(event);
    }

    /**
     * 非客户端主动断开（网络异常、被踢等）。
     * 主动断开场景：1) 心跳超时后清回调并重连；2) 被踢后按原因决定是否重连。
     */
    protected onClosed(event: unknown) {
        this.clearTimer();
        console.warn(event);
        oops.log.logNet("网络连接已断开");

        this.resetSocketToClosed();

        // 回调放最后：内部可能触发 tryAutoReconnect
        this._disconnectCallback?.(this._autoReconnect);
    }

    protected onConnectTimeOut() {
        this.clearTimer();
        console.warn("connect time out");

        this.resetSocketToClosed();
        this._connectedTimeOutCallback?.();
    }
    //#endregion

    //#region 前后台
    onEventShow() {
        this.isInBackround = false;
        if (oops.login?.isForegroundReconnectBlocked()) {
            this._disconnectedByBackground = false;
            return;
        }
        if (!this._disconnectedByBackground) {
            return;
        }
        this._disconnectedByBackground = false;
        if (this.isConnect()) {
            return;
        }
        oops.log.logNet("NetMgr foreground reconnect");
        oops.login.connectServerFromBackground();
    }

    onEventHide() {
        this.isInBackround = true;
        this.clearReconnectTimer();
        CommonHelper.hideWaiting();
        oops.login?.cancelBackgroundReconnectAttempt();

        if (this._state === NetNodeState.Closed) {
            // 前台已断线（如网络异常重连定时器被清）：回前台仍需重连
            if (oops.login?.user_info != null && !oops.login.isForegroundReconnectBlocked()) {
                this._disconnectedByBackground = true;
            }
            return;
        }
        oops.log.logNet("NetMgr background disconnect");
        this._disconnectedByBackground = true;
        if (oops.ping != null) {
            oops.ping.stopPing();
        }
        this.clearSocketCB();
        this.close();
        this._socket = null;
    }
    //#endregion

    //#region 工具
    public checkErrorCodeOK(code: number, disable_err_tips = false): boolean {
        if (code === 0) {
            return true;
        }
        if (!disable_err_tips) {
            oops.log.logNet(`error_code_${code}`);
            if (code !== 100001) {
                CommonHelper.toast(`error_code_${code}`, true);
            }
        }
        return false;
    }

    /** 深度解析对象中的 JSON 字符串字段，便于日志阅读 */
    parseJsonStringsDeep<T>(obj: T): any {
        if (obj === null || obj === undefined) {
            return obj;
        }

        if (typeof obj === "string") {
            try {
                const trimmed = obj.trim();
                if ((trimmed.startsWith("{") && trimmed.endsWith("}"))
                    || (trimmed.startsWith("[") && trimmed.endsWith("]"))) {
                    return JSON.parse(trimmed);
                }
            } catch (_e) {
                // 非 JSON 字符串，保留原值
            }
            return obj;
        }

        if (Array.isArray(obj)) {
            return obj.map(item => this.parseJsonStringsDeep(item));
        }

        if (typeof obj === "object") {
            const result: Record<string, any> = {};
            for (const key in obj) {
                if (obj.hasOwnProperty(key)) {
                    result[key] = this.parseJsonStringsDeep(obj[key]);
                }
            }
            return result;
        }

        return obj;
    }
    //#endregion

    //#region 内部辅助
    private isHeartbeatProto(proto_name: string): boolean {
        return this.heartbeat_proto_names.has(proto_name);
    }

    private logHeartbeatSend(proto_name: string, data: any, session: number) {
        if (!this.is_log_heartbeat) {
            return;
        }
        const payload = data != null ? ` ${JSON.stringify(data)}` : "";
        oops.log.logNet(`[Heartbeat] Req.${proto_name} session=${session}${payload}`);
    }

    private logHeartbeatRecv(direction: string, proto_name: string, prototab: any) {
        if (!this.is_log_heartbeat) {
            return;
        }
        const payload = prototab != null ? ` ${JSON.stringify(prototab)}` : "";
        oops.log.logNet(`[Heartbeat] ${direction}.${proto_name}${payload}`);
    }

    private dispatchS2C(proto_name: string, prototab: any) {
        const fun = this.s2c_process_fun[proto_name];
        if (fun == null) {
            oops.log.logView(`Network onSocketMessage unhandle proto S2C.${proto_name}`);
            return;
        }
        if (this.isHeartbeatProto(proto_name)) {
            this.logHeartbeatRecv("S2C", proto_name, prototab);
        } else if (this.is_log_message_log && !this.filter_log_msg_s2c.has(proto_name)) {
            oops.log.logNet(this.parseJsonStringsDeep(prototab), "服务器广播: " + proto_name);
        }
        fun(prototab);
    }

    private dispatchC2S(proto_name: string, prototab: any) {
        const fun = this.c2s_process_fun[proto_name];
        if (fun == null) {
            oops.log.logView(`Network onSocketMessage unhandle proto = C2S.${proto_name}`);
            return;
        }
        if (this.isHeartbeatProto(proto_name)) {
            this.logHeartbeatRecv("C2S", proto_name, prototab);
        } else if (this.is_log_message_log && !this.filter_log_msg_c2s.has(proto_name)) {
            oops.log.logNet(this.parseJsonStringsDeep(prototab), "服务器返回 :" + proto_name);
        }
        fun(prototab);
    }

    /** 断线 / 超时后统一重置 Socket 与状态，不触发 disconnect 回调 */
    private resetSocketToClosed() {
        this.clearSocketCB();
        if (this._socket != null) {
            this._socket.close();
            this._socket = null;
        }
        this._state = NetNodeState.Closed;
        this._isSocketOpen = false;
    }

    private startConnectTimeout() {
        if (this._connectTimer != null) {
            console.error("connectTimer already exist");
            clearTimeout(this._connectTimer);
        }
        this._connectTimer = setTimeout(() => {
            this.onConnectTimeOut();
        }, CONNECT_TIMEOUT_MS);
    }

    private clearConnectTimer() {
        if (this._connectTimer != null) {
            clearTimeout(this._connectTimer);
            this._connectTimer = null;
        }
    }

    private clearReconnectTimer() {
        if (this._reconnectTimer != null) {
            clearTimeout(this._reconnectTimer);
            this._reconnectTimer = null;
        }
    }

    protected clearTimer() {
        this.clearConnectTimer();
        this.clearReconnectTimer();
    }
    //#endregion
}
