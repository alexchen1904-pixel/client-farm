/**
 * 分享与推广任务数据模型。
 * 负责：农场一次性推广任务的合并/排序、任务奖励领取、客服与渠道配置缓存。
 */
import { oops } from "../Oops";
import { NetMgr } from "../Net/NetMgr";
import { NetEvt } from "db://assets/GameFrame/Event/EventMessage";

// ── 任务列表合并 ──────────────────────────────────────────

/** 任务 status 排序权重：1 可领取 > 0 进行中 > 2 已领取 */
function taskStatusRank(status: number): number {
    if (status === 1) return 0;
    if (status === 0) return 1;
    if (status === 2) return 2;
    return 3;
}

/** 按 status 与 sort_order 对农场一次性任务列表原地排序 */
function sortFarmTaskOnceList(list: any[]) {
    list.sort((a, b) => {
        const ra = taskStatusRank(a.status);
        const rb = taskStatusRank(b.status);
        if (ra !== rb) return ra - rb;
        return (a.sort_order || 0) - (b.sort_order || 0);
    });
}

/**
 * 合并配置表、服务端 task_data / task_info，生成农场任务面板用的 farmTaskOnceList。
 *
 * 流程：
 * 1. enabled=1 且在 task_data 中的任务进入列表
 * 2. task_data 提供 status、count、sort_order
 * 3. task_info 提供 total_value；reward 解析自 prop["[prop_id:qty]"] 格式
 * 4. reward_prop_kind 来自 farm_prop_config
 * 5. 按 status 与 sort_order 排序后写入 ShareModel.inst.farmTaskOnceList
 */
function updateFarmTaskOnceList(data: any): any[] {
    const taskDataMap = new Map<number, any>();
    if (data?.task_data) {
        for (const td of data.task_data) {
            if (td?.id != null) {
                taskDataMap.set(td.id, td);
            }
        }
    }

    const taskInfoMap = new Map<number, any>();
    if (data?.task_info) {
        for (const ti of data.task_info) {
            if (ti?.id != null) {
                taskInfoMap.set(ti.id, ti);
            }
        }
    }

    const propConfigMap = new Map<number, any>();
    for (const item of oops.config.getFarmPropConfig()) {
        propConfigMap.set(item.prop_id, item);
    }

    const enabledTaskList = [];
    for (const item of oops.config.getFarmTaskOnceConfig()) {
        if (item.enabled == 1 && taskDataMap.has(item.task_id)) {
            enabledTaskList.push(item);
        }
    }

    const mergedList: any[] = enabledTaskList.map((cfg) => {
        const td = taskDataMap.get(cfg.task_id);
        const ti = taskInfoMap.get(cfg.task_id);
        const status = td?.status != null ? td.status : 0;
        const count = td?.count != null ? td.count : "0";
        const sort_order = td?.sort_order != null ? td.sort_order : 0;
        const total_value = ti?.total_value != null ? ti.total_value : "0";

        const rewardStr = ti?.reward != null ? String(ti.reward) : "";
        const bracket = rewardStr.match(/\[(\d+):(\d+)\]/);
        let reward_prop_id = cfg.reward_prop_id != null ? cfg.reward_prop_id : 0;
        let reward_prop_qty = cfg.reward_prop_qty != null ? Number(cfg.reward_prop_qty) : 0;
        if (bracket) {
            reward_prop_id = Number(bracket[1]) || 0;
            reward_prop_qty = Number(bracket[2]) || 0;
        }

        const propConfig = propConfigMap.get(reward_prop_id);
        const reward_prop_kind = propConfig?.prop_kind != null ? propConfig.prop_kind : 0;
        const configTargetValue = Number(cfg.target_value);

        return Object.assign({}, cfg, {
            status,
            count,
            sort_order,
            config_target_value: configTargetValue,
            target_value: Number(total_value) || configTargetValue,
            reward_prop_id,
            reward_prop_qty,
            reward_prop_kind,
        });
    });

    sortFarmTaskOnceList(mergedList);
    ShareModel.inst.farmTaskOnceList = mergedList;
    return mergedList;
}

// ── 协议回调 ──────────────────────────────────────────────

let c2s = new Map<string, (data: any) => void>([
    /** 领取推广任务奖励 */
    ["req_get_promotion_task_reward", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            for (const task of ShareModel.inst.farmTaskOnceList || []) {
                if (task.task_id == data.task_id) {
                    task.status = 2;
                    break;
                }
            }
            if (ShareModel.inst.farmTaskOnceList) {
                sortFarmTaskOnceList(ShareModel.inst.farmTaskOnceList);
            }
            oops.message.dispatchEvent(NetEvt.req_get_promotion_task_reward, data);
        }
        // 领取失败：由 UI 根据 error_code 处理，此处无额外逻辑
    }],

    /** 请求推广任务记录（含 task_data / task_info） */
    ["req_promotion_task_reward_log", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            updateFarmTaskOnceList(data);
            oops.message.dispatchEvent(NetEvt.push_task_promotion, data);
        }
    }],

    /** 请求客服配置 */
    ["req_customer_service_config", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            ShareModel.inst.customerServiceConfig = JSON.stringify(data);
        }
        oops.message.dispatchEvent(NetEvt.req_customer_service_config, data);
    }],
]);

let s2c = new Map<string, (data: any) => void>([
    /** 推送推广任务进度更新 */
    ["push_task_promotion", function (data: any) {
        updateFarmTaskOnceList(data);
        oops.message.dispatchEvent(NetEvt.push_task_promotion, data);
    }],
]);

class ShareModel {
    private static _inst: ShareModel;
    public static get inst(): ShareModel {
        if (this._inst == null) {
            this._inst = new ShareModel();
        }
        return this._inst;
    }

    public static registProto(network: NetMgr) {
        network.addProtoFun(c2s, s2c);
    }

    // ── 缓存数据 ──────────────────────────────────────────

    /** 农场一次性推广任务（配置 + 进度合并、已排序），供 FarmTaskPanel 使用 */
    public farmTaskOnceList: any[];

    /** 客服配置 JSON 字符串（getCustomerServiceConfig 解析用） */
    public customerServiceConfig: string = null;

    /** 登出/切场景时清空缓存 */
    public onClear() {
        this.farmTaskOnceList = null;
        this.customerServiceConfig = null;
    }

    // ── 配置读取 ──────────────────────────────────────────

    public getCustomerServiceConfig(): any {
        if (this.customerServiceConfig) {
            return JSON.parse(this.customerServiceConfig);
        }
        return {};
    }

    /** 解析客服配置中的渠道分享参数（FarmShareView 等使用） */
    public getChannelConfig(): any {
        const customerServiceConfig = this.getCustomerServiceConfig();
        if (customerServiceConfig?.channel_config_json) {
            return JSON.parse(customerServiceConfig.channel_config_json);
        }
        return {};
    }

    // ── 网络请求 ──────────────────────────────────────────

    public reqGetCustomerServiceConfig() {
        oops.net.sendData("req_customer_service_config", null);
    }

    public reqGetPromotionTaskReward(task_id: number) {
        oops.net.sendData("req_get_promotion_task_reward", { task_id });
    }

    /** 拉取推广任务列表（响应走 req_promotion_task_reward_log 回调） */
    public reqGetTaskRecord() {
        oops.net.sendData("req_promotion_task_reward_log", null);
    }
}

export { ShareModel };
