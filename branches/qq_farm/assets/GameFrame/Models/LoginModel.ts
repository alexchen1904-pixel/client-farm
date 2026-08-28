/**
 * 登录与用户基础数据模型。
 * 负责：WebSocket 连接/重连、login 协议、踢线处理、服务器时间同步、
 * 引导步骤、金币/经验等 user_info 字段的读写与事件派发。
 */
import { sys } from 'cc';
import { oops } from "../Oops";
import { NetMgr, maxAutoReconnectCount } from "../Net/NetMgr";
import { InterEvt, NetEvt } from "db://assets/GameFrame/Event/EventMessage";
import { UIDef } from "../UIDef";
import { Constant } from "db://assets/GameFrame/Constant";
import { CommonHelper } from "db://assets/GameFrame/Managers/CommonHelper";
import { NativeHelper, NativeNavigatePage } from '../NativePlatform';
import { GameUtil } from "db://assets/GameFrame/Utils/GameUtil";
import { shutdownGameSession } from "db://assets/GameFrame/Models/ModelClear";
import { ServerAddressModel } from "./ServerAddressModel";

// ── 协议回调 ──────────────────────────────────────────────

let c2s = new Map<string, (data: any) => void>([
    /** 登录 */
    ["login", function (data: any) {
        if (!oops.net.checkErrorCodeOK(data.error_code)) {
            LoginModel.inst.onLoginFailed(data)
            return
        }
        try {
            LoginModel.inst.user_info = JSON.parse(data.user_info)
            LoginModel.inst.applyReconnectToken()
            LoginModel.inst.setServerTime(LoginModel.inst.user_info.server_time)
            LoginModel.inst.initGuideStep()
            LoginModel.inst.clearForegroundReconnectBlock()
            LoginModel.inst.startPingIfAvailable()
            oops.message.dispatchEvent(NetEvt.c2s_login, data)
            oops.message.dispatchEvent(NetEvt.net_connect)
        } catch (err) {
            oops.log.logView("login user_info parse failed: " + String(err))
            LoginModel.inst.onLoginFailed(data)
        }
    }],
    /** 请求服务器时间 */
    ["req_server_time", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            LoginModel.inst.setServerTime(data.server_time)
        }
    }],
    /** 设置引导步骤 */
    ["req_set_guide", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            LoginModel.inst.user_info.guide_steps.push(data.id)
            LoginModel.inst.guide_step.set(data.id, 1)
            LoginModel.inst.user_info.gold = data.gold
            oops.message.dispatchEvent(InterEvt.update_gold, data.gold)
        }
    }],
])

let s2c = new Map<string, (data: any) => void>([
    /** 踢用户下线 */
    ["kick_user", function (data) {
        let kick_reason = data.reason
        oops.log.logNet("kick_user" + kick_reason)

        if (oops.ping != null) {
            oops.ping.stopPing()
        }
        oops.net.clearSocketCB()
        oops.net.close()

        // 静默踢线：直接重连，不弹窗
        if (kick_reason == Constant.kick_user_reason.kick_silent) {
            LoginModel.inst.connectServer();
            return;
        }

        let reason_str = "";
        switch (kick_reason) {
            case Constant.kick_user_reason.servers_optimize:
            case Constant.kick_user_reason.load_data_failed:
            case Constant.kick_user_reason.login_other_place:
            case Constant.kick_user_reason.inactive:
            case Constant.kick_user_reason.server_being_close:
            case Constant.kick_user_reason.reg_nums_limit:
            case Constant.kick_user_reason.banned_account:
                reason_str = "common_word_tips_" + kick_reason
                break;
            default:
                reason_str = "common_word_tips_13"
                break;
        }
        CommonHelper.showMessageBoxBtn1(oops.language.getLangByID(reason_str), () => {
            LoginModel.inst.goToHall()
        }, null, false, oops.language.getLangByID("system_pop"));
    }],
    /** 推送维护公告 */
    ["push_maintenance_notice", function (data) {
        CommonHelper.showMaintenanceNotice(data)
    }],
    /** 同步广播信息（由农场界面消费） */
    ["sync_broadcast_info", function (data) {
        oops.message.dispatchEvent(NetEvt.sync_broadcast_info, data.info)
    }],
    /** 玩家支付结果（App 内充值成功后服务端推送） */
    ["pay_order_result", function (data: any) {
        if (!data.success) {
            CommonHelper.toast("pay_order_status_2", true)
            return
        }
        // 引导期不 setGold / 不弹到账窗，避免挡住拖拽、打乱假金币；结束后 req_set_guide 回包纠顶栏
        if (oops.ui?.isShowing(UIDef.Guide) || oops.ui?.isShowing(UIDef.FarmGuide)) {
            return
        }
        if (data.gold != null) {
            LoginModel.inst.setGold(Number(data.gold))
        }
        const addGold = Number(data.add_gold) || 0
        if (addGold > 0) {
            CommonHelper.showReward(addGold)
        }
    }],
])

/** 断线后各次重连的等待间隔（毫秒） */
const tryReconnectSpans = [2000, 5000, 5000, 5000, 5000]

class LoginModel {
    private static _inst: LoginModel;
    public static get inst(): LoginModel {
        if (this._inst == null) {
            this._inst = new LoginModel();
        }
        return this._inst;
    }

    public static registProto(network: NetMgr) {
        network.addProtoFun(c2s, s2c);
    }

    // ── 登录凭证（Root 从平台 URL 注入，或测试/正式登录入口赋值） ──

    /** 外放平台用户 ID（Root.initQueryConfig 注入） */
    public account_id
    /** 登录 token；成功后可能被 reconnect_token 覆盖 */
    public token: string;
    /** WebView 透传的设备标识 */
    public machine_code: string;
    /** 登录渠道：live | club ，见 Constant.account_type */
    public account_type: string
    /** 测试登录 openid；gameapi 登录时与 account_id 一致 */
    public openid: string;

    // ── 用户数据 ──

    /** 登录成功后服务端下发的用户信息 */
    public user_info;
    public client_ip: string
    /** 已完成引导步骤 id → 1 */
    public guide_step: Map<number, number> = new Map()

    // ── 服务器时间 ──

    public server_time: number
    /** 收到 server_time 时的本地时间戳，用于推算当前服务器时间 */
    private sever_time_recv: number

    // ── 连接状态 ──

    /** 登录连接阶段：尚未连上，可尝试地址池 failover */
    private _loginConnectAttempt = false;
    private _lastConnectIsLogin = true;
    /** 由切后台回前台触发的重连，失败时不弹「网络不稳定」toast */
    private _reconnectFromBackground = false;
    /** login 已失败且弹框未处理：禁止切后台再回前台时自动重连 */
    private _blockForegroundReconnect = false;
    private _backgroundReconnectFallbackFun: () => void = null;
    /** 回前台重连等待数据就绪的最长秒数（兜底关 waiting） */
    private static readonly BACKGROUND_RECONNECT_FALLBACK_SEC = 15;

    // ── 登录入口 ──

    /** 是否为外放平台登录（account_id + token 均由宿主注入） */
    public isThirdLogin() {
        return this.account_id != null &&
            this.account_id != "" &&
            this.token != null &&
            this.token != "";
    }

    /** 测试账号登录（LoginView / URL userid） */
    public testAccountLogin(openid: string, token: string) {
        this.openid = openid;
        this.token = token;
        if (oops.login.account_type && oops.login.account_type != "") {
            this.account_type = oops.login.account_type;
        } else {
            this.account_type = Constant.account_type.club;
        }
        LoginModel.inst.connectServer();
    }

    /** 游戏 API 登录（AppEntry 自动登录） */
    public gameApiLogin(uid: string, token: string) {
        this.openid = uid;
        this.token = token;
        if (oops.login.account_type && oops.login.account_type != "") {
            this.account_type = oops.login.account_type;
        } else {
            this.account_type = Constant.account_type.club;
        }
        LoginModel.inst.connectServer();
    }

    /** 组装并发送 login 协议 */
    public sendLogin() {
        const channel = oops.config.game.channel
        let androidid = this.getLoginDeviceId()
        let os_type = 0
        if (sys.isMobile) {
            if (sys.os === sys.OS.IOS) {
                os_type = 2 // ios
            } else {
                os_type = 1 // android
            }
        } else {
            os_type = 3 // desktop
        }
        let device_info = { "os_type": os_type, "androidid": androidid, "ChannelId": channel }
        device_info["deviceModel"] = sys.browserType
        device_info["os_version"] = sys.platform

        if (this.openid == null || this.openid == "") {
            this.openid = "test_uid"
        }
        let extra = {}
        if (this.user_info != null && this.user_info.reconnect_token != null && this.user_info.reconnect_token != "") {
            extra["reconnect_token"] = this.user_info.reconnect_token
        }
        const res_ver_key = "res_ver_key"
        var res_ver = oops.storage.get(res_ver_key, "")
        let appver = oops.config.game.version
        if (res_ver != null && res_ver != "") {
            appver = res_ver
        }

        let data = {
            "account_type": this.account_type,
            "openid": String(this.openid),  // openid 可能为数字，需转字符串
            "token": this.token,
            "device_info": JSON.stringify(device_info),
            "appver": appver,
            "extra": JSON.stringify(extra)
        }
        oops.net.sendData("login", data)
    }

    /** 登录成功后用 reconnect_token 覆盖平台 token，供后续重连使用 */
    public applyReconnectToken() {
        const reconnect_token = this.user_info?.reconnect_token
        if (reconnect_token != null && reconnect_token != "") {
            this.token = reconnect_token
        }
    }

    /** 登录失败：断线并提示返回大厅 */
    public onLoginFailed(data?: any) {
        this._blockForegroundReconnect = true;
        this.finishBackgroundReconnect();
        if (oops.ping != null) {
            oops.ping.stopPing();
        }
        oops.net.shutdown();
        oops.message.dispatchEvent(InterEvt.login_failed, data);

        let reason_str = "unstable_network_login_2"
        if (data != null && data.error_code != null && data.error_code === 101008) {
            reason_str = "error_code_101008"
        }
        CommonHelper.showMessageBoxBtn1(oops.language.getLangByID(reason_str), () => {
            this.goToHall()
        }, null);
    }

    /** 连接/登录失败后返回大厅或刷新测试登录页 */
    goToHall() {
        this.clearForegroundReconnectBlock();

        //club
        if (oops.login.account_type == Constant.account_type.club) {
            shutdownGameSession();
            location.href = "gjavaobjectgclub://navigateToPage?NativeNavigatePage=" + NativeNavigatePage.jump_to_hall;
            return;
        }

        //live
        if (NativeHelper.isApk()) {
            shutdownGameSession();
            NativeHelper.navigateToPage(NativeNavigatePage.jump_to_hall);
            return;
        }

        shutdownGameSession();
        oops.ui.hideAll();
        window.location.reload();
    }

    // ── WebSocket 连接 / 重连 ──

    public connectServer(isLogin: boolean = true) {
        this._loginConnectAttempt = true;
        this._lastConnectIsLogin = isLogin;
        NetMgr.inst.setCallBacks(this.onNetConnect.bind(this), this.onNetDisconnect.bind(this), this.onNetConectTimeOut.bind(this));
        const wsUrl = oops.config.game.getGameAddress();
        oops.log.logNet(`LoginModel connectServer url=${wsUrl} isLogin=${isLogin}`);
        const ok = NetMgr.inst.connectUrl(wsUrl, maxAutoReconnectCount, isLogin);
        if (!ok) {
            this.onConnectRequestRejected();
        }
    }

    public isForegroundReconnectBlocked(): boolean {
        return this._blockForegroundReconnect;
    }

    public clearForegroundReconnectBlock() {
        this._blockForegroundReconnect = false;
    }

    /** 切后台回前台：显示等待圈并静默重试，数据就绪后由 finishBackgroundReconnect 收尾 */
    public connectServerFromBackground() {
        if (this._blockForegroundReconnect) {
            oops.log.logNet("LoginModel connectServerFromBackground skipped (login failed)");
            return;
        }
        this.clearBackgroundReconnectFallback();
        this._reconnectFromBackground = true;
        CommonHelper.showWaiting();
        this.connectServer();
        this._backgroundReconnectFallbackFun = () => {
            if (this._reconnectFromBackground) {
                oops.log.logNet("LoginModel background reconnect fallback timeout");
                this.finishBackgroundReconnect();
            }
        };
        oops.timer.scheduleOnce(
            this._backgroundReconnectFallbackFun,
            LoginModel.BACKGROUND_RECONNECT_FALLBACK_SEC
        );
    }

    public isReconnectFromBackground(): boolean {
        return this._reconnectFromBackground;
    }

    /** 回前台重连结束（成功拉取数据或放弃重连） */
    public finishBackgroundReconnect() {
        this.clearBackgroundReconnectFallback();
        if (!this._reconnectFromBackground) {
            return;
        }
        this._reconnectFromBackground = false;
        CommonHelper.hideWaiting();
    }

    /** 切后台时取消进行中的回前台重连（清标记与 waiting） */
    public cancelBackgroundReconnectAttempt() {
        this.finishBackgroundReconnect();
    }

    private clearBackgroundReconnectFallback() {
        if (this._backgroundReconnectFallbackFun != null) {
            oops.timer.unschedule(this._backgroundReconnectFallbackFun);
            this._backgroundReconnectFallbackFun = null;
        }
    }

    private onConnectRequestRejected() {
        oops.log.logNet("LoginModel connectServer rejected");
        if (this._reconnectFromBackground) {
            this.scheduleAutoReconnect();
            return;
        }
        this.handleConnectFailure();
    }

    public startPingIfAvailable() {
        if (oops.ping != null) {
            oops.ping.startPing();
        } else {
            console.error("LoginModel 没有 ping 组件");
        }
    }

    private onNetConnect(isLogin: boolean) {
        this._loginConnectAttempt = false;
        ServerAddressModel.inst.clearAddressPool();
        oops.net.autoReconnect = maxAutoReconnectCount
        if (isLogin) {
            this.sendLogin();
        } else {
            oops.message.dispatchEvent(NetEvt.net_connect);
            this.startPingIfAvailable();
        }
    }

    private onNetDisconnect(code: number) {
        oops.log.logNet(`LoginModel onNetDisconnect autoReconnect: ${oops.net.autoReconnect}`)
        if (oops.ping != null) {
            oops.ping.stopPing()
        }
        // 前台断线：作废拜访等进行中的 Waiting（后台重连保留 Waiting，由 finishBackgroundReconnect 收尾）
        if (!this._reconnectFromBackground) {
            CommonHelper.hideWaiting();
        }
        if (this._loginConnectAttempt) {
            this.handleConnectFailure();
            return;
        }
        this.scheduleAutoReconnect();
    }

    private onNetConectTimeOut() {
        oops.log.logNet(`LoginModel onNetCoonectTimeOut`);
        this.handleConnectFailure();
    }

    /**
     * 连接失败处理：
     * 1. 登录阶段且当前地址重试用尽 → 切换地址池下一地址
     * 2. 否则按间隔 schedule 自动重连
     */
    private handleConnectFailure() {
        if (this._loginConnectAttempt && oops.net.autoReconnect <= 0) {
            const nextUrl = ServerAddressModel.inst.tryNextAddress();
            if (nextUrl != null) {
                oops.log.logNet(
                    `LoginModel current address retries exhausted, switch to next: ${nextUrl}`
                );
                oops.net.autoReconnect = maxAutoReconnectCount;
                oops.net.close();
                const ok = NetMgr.inst.connectUrl(nextUrl, maxAutoReconnectCount, this._lastConnectIsLogin);
                if (!ok) {
                    this.onConnectRequestRejected();
                }
                return;
            }
            oops.log.logNet(
                `LoginModel all addresses(${ServerAddressModel.inst.getAddressPoolSize()}) retries exhausted`
            );
            this._loginConnectAttempt = false;
            if (this._reconnectFromBackground) {
                this.finishBackgroundReconnect();
                return;
            }
            this.showConnectTips(0);
            return;
        }

        this.scheduleAutoReconnect();
    }

    /** 按剩余重连次数决定延迟后再次 connect */
    private scheduleAutoReconnect() {
        if (this._reconnectFromBackground) {
            if (oops.net.autoReconnect > 0) {
                const elapse_t = oops.net.getConnectElapseTime();
                let span = 2000;
                if (oops.net.autoReconnect <= tryReconnectSpans.length) {
                    span = tryReconnectSpans[oops.net.autoReconnect - 1];
                }
                if (elapse_t < span) {
                    oops.net.tryAutoReconnect(span - elapse_t);
                } else {
                    oops.net.tryAutoReconnect();
                }
            } else {
                this.finishBackgroundReconnect();
            }
            return;
        }
        this.showConnectTips(oops.net.autoReconnect);
        if (oops.net.autoReconnect > 0) {
            const elapse_t = oops.net.getConnectElapseTime();
            let span = 2000;
            if (oops.net.autoReconnect <= tryReconnectSpans.length) {
                span = tryReconnectSpans[oops.net.autoReconnect - 1];
            }
            if (elapse_t < span) {
                oops.net.tryAutoReconnect(span - elapse_t);
            } else {
                oops.net.tryAutoReconnect();
            }
        }
    }

    /** 网络不稳定提示：首次重连静默，之后 toast，用尽后弹窗 */
    private showConnectTips(autoReconnect: number) {
        oops.log.logNet("剩余重连次数" + autoReconnect)
        if (autoReconnect >= maxAutoReconnectCount) {
            return;
        }
        if (autoReconnect > 0 || autoReconnect === -1) {
            oops.log.logNet("toast 展示")
            CommonHelper.toast(oops.language.getLangByID("unstable_network_login_1"))
        } else {
            oops.log.logNet("showMessageBoxBtn 展示")
            oops.message.dispatchEvent(InterEvt.login_failed);
            CommonHelper.showMessageBoxBtn1(oops.language.getLangByID("unstable_network_login_2"), () => {
                this.goToHall()
            }, null, false, oops.language.getLangByID("system_pop"));
        }
    }

    // ── 设备标识 ──

    /** 浏览器端生成随机 UUID（含 client_ip 与时间戳） */
    public getWebUUID() {
        let guid: string = ""
        for (let i = 1; i <= 12; i++) {
            let n = Math.floor(Math.random() * 16.0).toString(16);
            guid += n
        }
        let random_str = sys.now() + guid
        if (this.client_ip != null) {
            random_str = random_str + this.client_ip
        }
        oops.log.logView(`random_str = ${random_str}`)
        return random_str
    }

    /** WebView 用 URL 透传的 machine_code；浏览器用本地缓存 UUID */
    private getLoginDeviceId(): string {
        //club
        if (oops.login.account_type == Constant.account_type.club) {
            return this.machine_code ?? "";
        }

        //live
        if (NativeHelper.isApk()) {
            return this.machine_code ?? ""
        }

        const androidid_key = "androidid_key"
        let cache_androidid = oops.storage.get(androidid_key);
        if (cache_androidid == null || cache_androidid == "") {
            cache_androidid = this.getWebUUID()
            oops.storage.set(androidid_key, cache_androidid);
        }
        return cache_androidid
    }

    // ── 服务器时间 ──

    public setServerTime(t) {
        this.server_time = t;
        this.sever_time_recv = sys.now()
        oops.timer.setServerTime(t)
    }

    /** 根据上次同步点推算当前服务器时间（秒） */
    public getCurTime() {
        var elapse_t = (sys.now() - this.sever_time_recv) / 1000
        return this.server_time + elapse_t
    }

    public reqServerTime() {
        oops.net.sendData("req_server_time", null)
    }

    // ── 引导 ──

    public initGuideStep() {
        this.user_info.guide_steps = this.user_info.guide_steps || []
        this.guide_step.clear()
        let guide_steps = this.user_info.guide_steps
        for (let i = 0; i < guide_steps.length; i++) {
            this.guide_step.set(guide_steps[i], 1)
        }
    }

    /** 该引导步骤是否尚未完成 */
    public isGuideStep(id: number) {
        return !this.guide_step.has(id)
    }

    public reqSetGuide(id) {
        oops.net.sendData("req_set_guide", { "id": id })
    }

    // ── 金币 / 经验（读写 user_info 并派发 UI 事件） ──

    public decGold(num: number) {
        this.user_info.gold -= num
        oops.message.dispatchEvent(InterEvt.update_gold, -num)
    }

    public addGold(num: number, is_updata_now: boolean = true) {
        this.user_info.gold += num
        if (is_updata_now) {
            oops.message.dispatchEvent(InterEvt.update_gold, num)
        }
    }

    public getGold() {
        return this.user_info.gold
    }

    public setGold(num: number) {
        this.user_info.gold = num
        oops.message.dispatchEvent(InterEvt.update_gold, this.user_info.gold)
    }

    /** 更新农场经验，并按配置表重算 farm_level */
    public setExp(num: number, is_updata_now: boolean = true) {
        this.user_info.farm_exp = num
        if (this.user_info.farm_level == null) {
            oops.log.logView(`setExp farm_level is null`)
            LoginModel.inst.user_info.farm_level = GameUtil.getFarmLevel(LoginModel.inst.user_info.farm_exp)
        }
        let level_cfg = oops.config.getLevelCfg(this.user_info.farm_level)
        if (level_cfg == null) {
            oops.log.logView(`setExp level_cfg is nil ${this.user_info.farm_level}, info ${JSON.stringify(this.user_info)}`)
            return
        }
        if (this.user_info.farm_exp >= level_cfg.max) {
            for (let i = this.user_info.farm_level + 1; i < oops.config.farm_level_config.config.length; i++) {
                let cfg = oops.config.getLevelCfg(i)
                if (this.user_info.farm_exp < cfg.max) {
                    this.user_info.farm_level = cfg.id
                    break
                }
            }
        } else if (this.user_info.farm_exp < level_cfg.min) {
            for (let i = this.user_info.farm_level - 1; i > 0; i--) {
                let cfg = oops.config.getLevelCfg(i)
                if (this.user_info.farm_exp >= cfg.min) {
                    this.user_info.farm_level = cfg.id
                    break
                }
            }
        }
        if (is_updata_now) {
            oops.message.dispatchEvent(InterEvt.update_exp)
        }
    }
}

export { LoginModel }
