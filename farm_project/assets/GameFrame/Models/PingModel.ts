/**
 * 心跳保活模型。
 * 负责：定时发送 heartbeat、检测收包超时并触发重连。
 * 前后台切换由 NetMgr 断开/重连，不在此处暂停心跳。
 * 连接成功后由 LoginModel.onNetConnect 调用 startPing，断线/踢线时 stopPing。
 */
import { macro, sys } from "cc";
import { oops } from "../Oops";
import { NetMgr, maxAutoReconnectCount } from "../Net/NetMgr";
import { CommonHelper } from "../Managers/CommonHelper";

/** 无收包超时阈值（毫秒） */
const k_heartbeat_timeout = 6000;

/** 心跳调试日志开关：测试时改为 true，或运行时调用 PingModel.setHeartbeatDebugLog(true) */
let HEARTBEAT_DEBUG_LOG = false;

function logHeartbeatDebug(msg: string, data?: any) {
    if (!HEARTBEAT_DEBUG_LOG) {
        return;
    }
    if (data !== undefined) {
        oops.log.logNet(`${msg} ${JSON.stringify(data)}`);
    } else {
        oops.log.logNet(msg);
    }
}

// ── 协议回调 ──────────────────────────────────────────────

let c2s = new Map<string, (data: any) => void>([
    /** 心跳应答（仅维持连接，无业务字段） */
    ["heartbeat", function (data: any) {
        logHeartbeatDebug("[Heartbeat] PingModel C2S.heartbeat ack", data);
    }],
]);

let s2c = new Map<string, (data: any) => void>([
    /** 服务端主动心跳推送 */
    ["heartbeat", function (data: any) {
        logHeartbeatDebug("[Heartbeat] PingModel S2C.heartbeat", data);
    }],
]);

class PingModel {
    private static _inst: PingModel;
    public static get inst(): PingModel {
        if (this._inst == null) {
            this._inst = new PingModel();
        }
        return this._inst;
    }

    /** 运行时开关心跳调试日志（与 HEARTBEAT_DEBUG_LOG 等效） */
    public static setHeartbeatDebugLog(enabled: boolean) {
        HEARTBEAT_DEBUG_LOG = enabled;
    }

    public static registProto(network: NetMgr) {
        network.addProtoFun(c2s, s2c);
    }

    // ── 定时器 ────────────────────────────────────────────

    private heartbeatFun: () => void;
    private checkHeartbeatFun: () => void;

    /** 每 3 秒向服务端发送一次 heartbeat */
    private onHeartTimer() {
        logHeartbeatDebug("[Heartbeat] PingModel send heartbeat");
        NetMgr.inst.sendData("heartbeat", null);
    }

    /**
     * 每秒检查距上次收包是否超时。
     * 超时后 toast 提示（非首次重连）、断线并走 login.connectServer 重连。
     */
    private checkHeartbeat() {
        const elapse_t = sys.now() - oops.net.lastRecvTime;
        if (elapse_t >= k_heartbeat_timeout) {
            oops.log.logNet("PingModel Heartbeat timeout reconnect." + elapse_t);
            if (oops.net.autoReconnect < maxAutoReconnectCount) {
                CommonHelper.toast(oops.language.getLangByID("unstable_network_login"));
            }
            PingModel.inst.stopPing();
            oops.net.clearSocketCB();
            oops.net.close();
            oops.login.connectServer();
        }
    }

    // ── 生命周期 ──────────────────────────────────────────

    /** 启动心跳发送与超时检测（连接成功后调用） */
    public startPing() {
        logHeartbeatDebug("[Heartbeat] PingModel startPing");
        if (this.heartbeatFun != null) {
            oops.timer.unschedule(this.heartbeatFun);
        }
        this.heartbeatFun = this.onHeartTimer.bind(this);
        oops.timer.schedule(this.heartbeatFun, 3, macro.REPEAT_FOREVER, 0);

        if (this.checkHeartbeatFun != null) {
            oops.timer.unschedule(this.checkHeartbeatFun);
        }
        this.checkHeartbeatFun = this.checkHeartbeat.bind(this);
        oops.timer.schedule(this.checkHeartbeatFun, 1, macro.REPEAT_FOREVER, 0);
    }

    /** 停止心跳定时器（断线、踢线、超时重连前调用） */
    public stopPing() {
        logHeartbeatDebug("[Heartbeat] PingModel stopPing");
        if (this.heartbeatFun != null) {
            oops.timer.unschedule(this.heartbeatFun);
            this.heartbeatFun = null;
        }
        if (this.checkHeartbeatFun != null) {
            oops.timer.unschedule(this.checkHeartbeatFun);
            this.checkHeartbeatFun = null;
        }
    }
}

export { PingModel };
