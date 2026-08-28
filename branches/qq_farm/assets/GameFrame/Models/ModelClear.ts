import { oops } from "../Oops";
import { FlowModel } from "./FlowModel";
import { FarmModel } from "./FarmModel";
import { ShareModel } from "./ShareModel";

/** 清空各 Model 内存缓存（不处理网络与心跳） */
export function clearModels() {
    FlowModel.inst.onClear();
    FarmModel.inst.onClear();
    ShareModel.inst.onClear();
}

/**
 * 登出/返回大厅/页面销毁：停心跳、关 WebSocket（不触发重连）、清空 Model 缓存。
 */
export function shutdownGameSession() {
    if (oops.ping != null) {
        oops.ping.stopPing();
    }
    if (oops.login != null) {
        oops.login.finishBackgroundReconnect();
        oops.login.clearForegroundReconnectBlock();
    }
    if (oops.net != null) {
        oops.net.shutdown();
    }
    clearModels();
}
