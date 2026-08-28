import { NetMgr } from "../Net/NetMgr";
import { FlowModel } from "./FlowModel";
import { LoginModel } from "./LoginModel";
import { PingModel } from "./PingModel";
import { ShareModel } from "./ShareModel";
import { FarmModel } from "./FarmModel";
import { BagModel } from "./BagModel";
import { clearModels, shutdownGameSession } from "db://assets/GameFrame/Models/ModelClear";

export class ModelMgr {
    public static init(network: NetMgr) {
        LoginModel.registProto(network)
        PingModel.registProto(network)
        FlowModel.registProto(network)
        ShareModel.registProto(network)
        FarmModel.registProto(network)
        BagModel.registProto(network)
    }

    /** 仅清空 Model 缓存 */
    public static clear() {
        clearModels();
    }

    /** 登出/销毁：停心跳 + 关连接 + 清空 Model */
    public static shutdown() {
        shutdownGameSession();
    }
}
