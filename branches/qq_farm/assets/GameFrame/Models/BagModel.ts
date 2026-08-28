/**
 * 背包数据模型。
 * 负责：背包道具列表的拉取与本地增减、虚拟道具（金币）分流、施肥 CD 时间管理。
 * 进农场前需先 reqBagpackData，否则播种等操作 decProp 时 props 未初始化会异常。
 */
import { oops } from "../Oops";
import { NetMgr } from "../Net/NetMgr";
import { NetEvt } from "db://assets/GameFrame/Event/EventMessage";
import { Constant } from "../Constant";

/** 背包道具条目：{ id: number, quantity: number } */
type BagProp = { id: number; quantity: number };

// ── 协议回调 ──────────────────────────────────────────────

let c2s = new Map<string, (data: any) => void>([
    /** 请求背包数据 */
    ["req_backpack_data", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            BagModel.inst.props = data.props ?? [];
            BagModel.inst.fertilizer_cd_end_time = data.fertilizer_cd_end_time;
            oops.message.dispatchEvent(NetEvt.req_backpack_data, data);
        }
    }],
]);

let s2c = new Map<string, (data: any) => void>([]);

class BagModel {
    private static _inst: BagModel;
    public static get inst(): BagModel {
        if (this._inst == null) {
            this._inst = new BagModel();
        }
        return this._inst;
    }

    public static registProto(network: NetMgr) {
        network.addProtoFun(c2s, s2c);
    }

    // ── 背包状态 ──────────────────────────────────────────

    /** 非虚拟道具列表（金币走 login.gold，不在此数组） */
    public props: BagProp[] = [];

    /** 施肥冷却结束时间（服务器时间戳，秒） */
    public fertilizer_cd_end_time: number = 0;

    // ── 网络请求 ──────────────────────────────────────────

    /** 向服务器拉取背包全量数据 */
    public reqBagpackData() {
        oops.net.sendData("req_backpack_data", null);
    }

    // ── 道具增减 ──────────────────────────────────────────

    private ensureProps(): BagProp[] {
        if (this.props == null) {
            this.props = [];
        }
        return this.props;
    }

    /** 批量增加道具 */
    public addProps(prop_list: BagProp[]) {
        if (prop_list == null || prop_list.length === 0) {
            return;
        }
        for (let i = 0; i < prop_list.length; i++) {
            this.addProp(prop_list[i]);
        }
    }

    /**
     * 增加单个道具；已存在则累加 quantity，否则插入新条目。
     * 金币（virtual_item.gold）转交 login.addGold 处理。
     */
    public addProp(prop: BagProp) {
        if (prop.id == Constant.virtual_item.gold) {
            oops.login.addGold(prop.quantity);
            return;
        }
        const props = this.ensureProps();
        let find_prop: BagProp = null;
        for (let i = 0; i < props.length; i++) {
            if (props[i].id == prop.id) {
                find_prop = props[i];
                break;
            }
        }
        if (find_prop == null) {
            props.push(prop);
        } else {
            find_prop.quantity += prop.quantity;
        }
    }

    /**
     * 扣除单个道具；数量归零时从列表移除。
     * 金币走 login.addGold（与 addProp 相同入口，由调用方传入正负 quantity）。
     */
    public decProp(prop: BagProp) {
        if (prop.id == Constant.virtual_item.gold) {
            oops.login.addGold(prop.quantity);
            return;
        }
        const props = this.ensureProps();
        let find_prop: BagProp = null;
        let find_idx = -1;
        for (let i = 0; i < props.length; i++) {
            if (props[i].id == prop.id) {
                find_prop = props[i];
                find_idx = i;
                break;
            }
        }
        if (find_prop != null) {
            find_prop.quantity -= prop.quantity;
            if (find_prop.quantity < 0) {
                find_prop.quantity = 0;
                oops.log.logView(`decProp quantity < 0 ${JSON.stringify(find_prop)}`);
            }
            if (find_prop.quantity <= 0) {
                props.splice(find_idx, 1);
            }
        }
    }

    /** 查询指定道具数量，不存在返回 0 */
    public getPropNum(id: number): number {
        const props = this.props;
        if (props == null || props.length === 0) {
            return 0;
        }
        for (let i = 0; i < props.length; i++) {
            if (props[i].id == id) {
                return props[i].quantity;
            }
        }
        return 0;
    }

    /** 直接设置指定道具数量（仅更新已存在条目，不自动新增） */
    public setPropNum(id: number, quantity: number) {
        const props = this.ensureProps();
        for (let i = 0; i < props.length; i++) {
            if (props[i].id == id) {
                props[i].quantity = quantity;
                break;
            }
        }
    }

    // ── 施肥 CD ───────────────────────────────────────────

    public setFertilizerCDEndTime(end_time: number) {
        this.fertilizer_cd_end_time = end_time;
    }

    public getFertilizerCDEndTime(): number {
        return this.fertilizer_cd_end_time;
    }
}

export { BagModel };
