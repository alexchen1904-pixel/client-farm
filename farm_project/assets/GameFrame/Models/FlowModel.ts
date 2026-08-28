/**
 * 资金流水数据模型。
 * 负责：金币等资金变动记录的拉取、按 change_type 分页缓存与合并，
 * 供游戏历史（GameHistoryView）等界面展示。
 */
import { oops } from "../Oops";
import { NetMgr } from "../Net/NetMgr";
import { NetEvt } from "db://assets/GameFrame/Event/EventMessage";

// ── 协议回调 ──────────────────────────────────────────────

let c2s = new Map<string, (data: any) => void>([
    /**
     * 请求资金流水。
     * 成功时按 change_type 写入/追加 flows；失败时清空缓存并派发 req_money_flow_failed。
     */
    ["req_money_flow", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            FlowModel.inst.cur_page_money_flows = data;
            let money_flows = FlowModel.inst.money_flows;
            if (money_flows == null) {
                money_flows = {};
            }
            if (FlowModel.inst.isFirstReq) {
                money_flows[data.change_type] = data.flows || [];
            } else {
                const existed = money_flows[data.change_type] || [];
                const incoming = data.flows || [];
                money_flows[data.change_type] = existed.concat(incoming);
            }
            oops.message.dispatchEvent(NetEvt.req_money_flow, data);
        } else {
            FlowModel.inst.money_flows = {};
            FlowModel.inst.cur_page_money_flows = null;
            oops.message.dispatchEvent(NetEvt.req_money_flow_failed, data.error_code);
        }
    }],
]);

let s2c = new Map<string, (data: any) => void>([]);

class FlowModel {
    private static _inst: FlowModel;
    public static get inst(): FlowModel {
        if (this._inst == null) {
            this._inst = new FlowModel();
        }
        return this._inst;
    }

    public static registProto(network: NetMgr) {
        network.addProtoFun(c2s, s2c);
    }

    // ── 流水缓存 ──────────────────────────────────────────

    /**
     * 按 change_type 索引的流水列表。
     * change_type：0 全部 / 1 收入 / 2 支出（与 GameHistoryView 筛选一致）。
     */
    public money_flows: Record<number, any[]> = {};

    /** 当前页响应元信息（idx、HasMore、flows 等） */
    public cur_page_money_flows: any;

    /** 每页条数，默认 20 */
    public page_size: number = 20;

    /** idx == 0 时为 true，表示覆盖而非追加当前 change_type 的列表 */
    public isFirstReq: boolean = true;

    // ── 重置 ──────────────────────────────────────────────

    /** 登出/切场景时清空流水缓存 */
    public onClear() {
        this.money_flows = {};
        this.cur_page_money_flows = null;
        this.isFirstReq = true;
    }

    // ── 查询 ──────────────────────────────────────────────

    /** 获取指定筛选类型的已缓存流水列表 */
    public getMoneyFlows(change_type: number): any[] {
        return this.money_flows[change_type];
    }

    /**
     * 下一页请求用的 idx；无更多数据时返回 0。
     * HasMore 由服务端在当前页响应中返回。
     */
    public getNextPageIdx(): number {
        if (this.cur_page_money_flows == null || this.cur_page_money_flows.HasMore == 0) {
            return 0;
        }
        return this.cur_page_money_flows.idx;
    }

    // ── 网络请求 ──────────────────────────────────────────

    /**
     * 请求资金流水。
     * @param money_type  货币类型（如 Constant.money_type.gold）
     * @param idx         分页游标，首屏传 0
     * @param change_type 筛选类型：0 全部 / 1 收入 / 2 支出
     * @param query_day   查询日期截止时间戳（字符串）
     */
    public reqMoneyFlow(
        money_type: number,
        idx: number,
        change_type: number,
        query_day: string,
        page_size: number = this.page_size
    ) {
        this.isFirstReq = idx == 0;
        oops.net.sendData("req_money_flow", {
            money_type, idx, change_type, query_day, page_size,
        });
    }
}

export { FlowModel };
