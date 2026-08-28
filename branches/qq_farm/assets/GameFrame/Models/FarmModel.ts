/**
 * 农场核心数据模型。
 * 负责：自己/他人农场土地状态、拜访与偷取、开垦/播种/收获/升级等协议收发与本地同步、
 * 排行榜/关注/佣金等业务数据的缓存与分页合并。
 */
import { Node } from "cc";
import { oops } from "../Oops";
import { NetMgr } from "../Net/NetMgr";
import { NetEvt } from "db://assets/GameFrame/Event/EventMessage";
import { Constant } from "../Constant";
import { CommonHelper } from "../Managers/CommonHelper";

/** 土地列表按 id 升序排序 */
const land_sort_fun = function (a: any, b: any) {
    return a.id - b.id;
};

// ── 协议回调（C2S 响应）──────────────────────────────────────

let c2s = new Map<string, (data: any) => void>([
    /** 请求农场用户信息 */
    ["req_farm_user_info", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            FarmModel.inst.visit_bio = data;
            if (data.left_quota != null) {
                FarmModel.inst.setStealLeftQuota(data.left_quota);
            }
            oops.message.dispatchEvent(NetEvt.req_farm_user_info, data);
        } else {
            oops.message.dispatchEvent(NetEvt.req_farm_user_info, data);
        }
    }],

    /** 请求农场开垦（单块） */
    ["req_farm_open_up", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            if (data.exp != null) {
                oops.login.setExp(Number(data.exp));
            }
            if (data.land_id != null) {
                const my_lands = FarmModel.inst.my_lands;
                for (let i = 0; i < my_lands.length; i++) {
                    const land = my_lands[i];
                    if (Number(land.id) === Number(data.land_id)) {
                        FarmModel.inst.applyOpenedLandState(land);
                        break;
                    }
                }
            }
            if (data.cost_gold != null) {
                oops.login.decGold(data.cost_gold);
            }
            CommonHelper.toast("farm_tips_reclamation", true);
            oops.message.dispatchEvent(NetEvt.req_farm_open_up, data);
        }
    }],

    /** 请求农场批量开垦（土地卷） */
    ["req_farm_open_up_batch", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            if (data.exp != null) {
                oops.login.setExp(Number(data.exp));
            }
            if (data.open_ids != null) {
                const my_lands = FarmModel.inst.my_lands;
                for (let j = 0; j < data.open_ids.length; j++) {
                    const open_id = Number(data.open_ids[j]);
                    for (let i = 0; i < my_lands.length; i++) {
                        if (Number(my_lands[i].id) === open_id) {
                            FarmModel.inst.applyOpenedLandState(my_lands[i]);
                            break;
                        }
                    }
                }
            }
            if (data.ticket_used != null && data.ticket_used > 0) {
                oops.bag.decProp({ id: 1201, quantity: data.ticket_used });
            }
            CommonHelper.toast("farm_tips_reclamation", true);
            oops.message.dispatchEvent(NetEvt.req_farm_open_up_batch, data);
        }
    }],

    /** 请求农场升级土地 */
    ["req_farm_upgrade_land", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            const my_lands = FarmModel.inst.my_lands;
            for (let i = 0; i < my_lands.length; i++) {
                const land = my_lands[i];
                if (land.id == data.land_id) {
                    land.food_id = 0;
                    land.state = Constant.land_state.empty;
                    land.level = data.level;
                    break;
                }
            }
            if (data.exp != null) {
                oops.login.setExp(Number(data.exp));
            }
            if (data.cost_gold != null) {
                oops.login.decGold(data.cost_gold);
            }
            CommonHelper.toast("farm_tips_upland", true);
            oops.message.dispatchEvent(NetEvt.req_farm_upgrade_land, data);
        } else {
            oops.message.dispatchEvent(NetEvt.req_farm_upgrade_land, data);
        }
    }],

    /** 请求农场出售所有土地 */
    ["req_farm_sell_all_land", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            if (data.exp != null && Number(data.exp) > 0) {
                oops.login.setExp(Number(data.exp));
            }
            if (data.land_list != null) {
                for (let j = 0; j < data.land_list.length; j++) {
                    FarmModel.inst.updateLandInfo(data.land_list[j]);
                }
            }
            if (data.add_gold != null) {
                oops.login.addGold(data.add_gold);
            }
        }
        oops.message.dispatchEvent(NetEvt.req_farm_sell_all_land, data);
    }],

    /** 请求农场出售所有土地预览信息 */
    ["req_farm_sell_all_land_info", function (data: any) {
        oops.message.dispatchEvent(NetEvt.req_farm_sell_all_land_info, data);
    }],

    /** 请求农场播种 */
    ["req_farm_sow", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            if (data.land_info != null) {
                FarmModel.inst.updateLandInfo(data.land_info);
            }
            if (data.cost_gold != null) {
                oops.login.decGold(data.cost_gold);
            }
            if (data.exp != null) {
                oops.login.setExp(Number(data.exp));
            }
            if (data.food_id != null) {
                oops.bag.decProp({ id: data.food_id, quantity: 1 });
            }
            oops.message.dispatchEvent(NetEvt.req_farm_sow, data);
        } else {
            oops.message.dispatchEvent(NetEvt.req_farm_sow, data);
        }
    }],

    /** 请求农场收获（自己收获或偷取他人） */
    ["req_farm_pick", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            if (data.exp != null && Number(data.exp) > 0) {
                oops.login.setExp(Number(data.exp), false);
            }
            if (data.uid != null && data.uid != oops.login.user_info.uid) {
                FarmModel.inst.updateVisitLandInfo(data.land_info);
            } else if (data.land_info != null) {
                FarmModel.inst.updateLandInfo(data.land_info);
            }
            if (data.rward != null && data.rward.length > 0) {
                oops.bag.addProps(data.rward);
            }
            if (data.add_gold != null && data.add_gold > 0) {
                oops.login.addGold(data.add_gold, false);
            }
            if (data.uid != null && data.uid != oops.login.user_info.uid && data.left_quota != null) {
                FarmModel.inst.setStealLeftQuota(data.left_quota);
            }
            oops.message.dispatchEvent(NetEvt.req_farm_pick, data);
        } else {
            oops.message.dispatchEvent(NetEvt.req_farm_pick, data);
        }
    }],

    /** 请求农场排行榜 */
    ["req_get_farm_rank", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            if (data.index == 1) {
                FarmModel.inst.rank_list = data.datas;
                FarmModel.inst.rank_total_num = data.len;
            } else {
                FarmModel.inst.rank_list = FarmModel.inst.rank_list.concat(data.datas);
            }
            oops.message.dispatchEvent(NetEvt.req_get_farm_rank, data);
        }
    }],

    /** 请求用户关注/取关 */
    ["req_user_follow", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            const rank_list = FarmModel.inst.rank_list || [];
            for (let i = 0; i < rank_list.length; i++) {
                if (rank_list[i].user_bio.account_id == data.follow_id) {
                    rank_list[i].is_follow = data.type == 1;
                    break;
                }
            }
        }
        oops.message.dispatchEvent(NetEvt.req_user_follow, data);
    }],

    /** 请求关注列表（分页） */
    ["req_follow_list", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            FarmModel.inst.cur_page_follow_list = data;
            let follow_list = FarmModel.inst.follow_list;
            if (follow_list == null) {
                follow_list = [];
            }
            if (FarmModel.inst.cur_page_follow_list && FarmModel.inst.cur_page_follow_list.index == 1) {
                follow_list = data.follows || [];
            } else {
                follow_list = follow_list.concat(data.follows || []);
            }
            for (let i = 0; i < follow_list.length; i++) {
                const item = follow_list[i];
                // 分页追加时 item 可能已是 { user_bio, farm_level }，不可再次整项包进 user_bio
                const user_bio = item.user_bio != null ? item.user_bio : item;
                const farm_level = item.farm_level != null ? item.farm_level : user_bio.farm_level;
                follow_list[i] = { user_bio, is_follow: true, farm_level, rank: i + 1 };
            }
            FarmModel.inst.follow_list = follow_list;
            oops.message.dispatchEvent(NetEvt.req_follow_list, data);
        } else {
            FarmModel.inst.cur_page_follow_list = null;
            FarmModel.inst.follow_list = [];
            oops.message.dispatchEvent(NetEvt.req_follow_list, data);
        }
    }],

    /** 请求佣金概览 */
    ["req_commission_overview", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            oops.message.dispatchEvent(NetEvt.req_commission_overview, data);
        }
    }],

    /** 请求佣金每日列表 */
    ["req_commission_daily_list", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            oops.message.dispatchEvent(NetEvt.req_commission_daily_list, data);
        }
    }],

    /** 请求佣金团队成员（分页） */
    ["req_commission_team_members", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            FarmModel.inst.cur_page_farm_members = data;
            if (FarmModel.inst.farm_members_isFirstReq) {
                FarmModel.inst.farm_members_list = data.items;
            } else {
                FarmModel.inst.farm_members_list = FarmModel.inst.farm_members_list.concat(data.items);
            }
        } else {
            FarmModel.inst.cur_page_farm_members = null;
            FarmModel.inst.farm_members_list = [];
        }
        oops.message.dispatchEvent(NetEvt.req_commission_team_members, data);
    }],

    /** 请求佣金配置 */
    ["req_commission_config", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            oops.message.dispatchEvent(NetEvt.req_commission_config, data);
        }
    }],

    /** 请求农场一键收获（自己土地） */
    ["req_farm_pick_all", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            if (data.exp != null && Number(data.exp) > 0) {
                oops.login.setExp(Number(data.exp), false);
            }
            if (data.land_list != null && data.land_list.length > 0) {
                for (let i = 0; i < data.land_list.length; i++) {
                    FarmModel.inst.updateLandInfo(data.land_list[i]);
                }
            }
            if (data.add_gold != null && Number(data.add_gold) > 0) {
                oops.login.addGold(data.add_gold, false);
            }
        }
        oops.message.dispatchEvent(NetEvt.req_farm_pick_all, data);
    }],

    /** 请求农场一键偷取（他人土地） */
    ["req_farm_steal_all", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            if (data.exp != null && Number(data.exp) > 0) {
                oops.login.setExp(Number(data.exp), false);
            }
            if (data.land_list != null && data.land_list.length > 0) {
                for (let i = 0; i < data.land_list.length; i++) {
                    FarmModel.inst.updateVisitLandInfo(data.land_list[i]);
                }
            }
            if (data.add_gold != null && Number(data.add_gold) > 0) {
                oops.login.addGold(data.add_gold, false);
            }
            if (data.left_quota != null) {
                FarmModel.inst.setStealLeftQuota(data.left_quota);
            }
        }
        oops.message.dispatchEvent(NetEvt.req_farm_steal_all, data);
    }],

    /** 请求农场使用化肥 */
    ["req_farm_use_fertilizer", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            if (data.land_list != null && data.land_list.length > 0) {
                for (let i = 0; i < data.land_list.length; i++) {
                    FarmModel.inst.updateLandInfo(data.land_list[i]);
                }
            }
        }
        oops.message.dispatchEvent(NetEvt.req_farm_use_fertilizer, data);
    }],

    /** 请求佣金提现 */
    ["req_commission_withdraw", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            if (data.gold != null && data.gold > 0) {
                oops.login.setGold(data.gold);
            }
            CommonHelper.toast("farm_commission_withdraw_success", true);
        }
        oops.message.dispatchEvent(NetEvt.req_commission_withdraw, data);
    }],

    /** 请求农场团队面板 */
    ["req_farm_team_panel", function (data: any) {
        oops.message.dispatchEvent(NetEvt.req_farm_team_panel, data);
    }],

    /** 请求农场资金页 */
    ["req_farm_fund_page", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            oops.message.dispatchEvent(NetEvt.req_farm_fund_page, data);
        }
    }],

    /** 请求农场资金页点赞 */
    ["req_farm_fund_page_like", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            oops.message.dispatchEvent(NetEvt.req_farm_fund_page_like, data);
        }
    }],

    /** 请求批量关注/取关用户 */
    ["req_user_follow_batch", function (data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            oops.message.dispatchEvent(NetEvt.req_user_follow_batch, data);
        }
    }],
]);

// ── 协议回调（S2C 推送）──────────────────────────────────────

let s2c = new Map<string, (data: any) => void>([
    /**
     * 推送农场全量信息（自己或他人）。
     * 进入/切换农场、重连恢复时由服务端下发；本地会校正生长中→成熟状态。
     */
    ["push_farm_info", function (data: any) {
        data.land.sort(land_sort_fun);
        const is_my = data.uid == oops.login.user_info.uid;
        const is_reconnect_visit = FarmModel.inst.isReconnectingVisit();
        if (!is_my || !is_reconnect_visit) {
            FarmModel.inst.cur_uid = data.uid;
            FarmModel.inst.is_my_farm = is_my;
        }
        const cur_sever_t = oops.timer.getServerTime();
        for (let i = 0; i < data.land.length; i++) {
            if (data.land[i].enabled == 1) {
                const land_info = data.land[i];
                if (land_info.state == Constant.land_state.gowup) {
                    const left_time = land_info.end_time - cur_sever_t;
                    if (left_time <= 0) {
                        land_info.state = Constant.land_state.mature;
                    }
                }
            }
        }
        if (is_my) {
            if (!is_reconnect_visit) {
                FarmModel.inst.visit_bio = null;
                FarmModel.inst.visit_lands = [];
                FarmModel.inst.setStealLeftQuota(null);
            }
            const my_lands = [];
            for (let i = 0; i < data.land.length; i++) {
                if (data.land[i].enabled == 1) {
                    my_lands.push(data.land[i]);
                }
            }
            FarmModel.inst.my_lands = my_lands;
        } else {
            FarmModel.inst.visit_lands = data.land;
            if (is_reconnect_visit) {
                FarmModel.inst.clearReconnectVisitRestore();
            }
        }
        oops.message.dispatchEvent(NetEvt.push_farm_info, data);
    }],

    /** 推送膨胀种子显示状态、可否卖地等 user_info 扩展字段 */
    ["push_farm_seed_visibility", function (data: any) {
        const user_info = oops.login.user_info;
        if (user_info != null && user_info.uid == data.uid) {
            user_info.show_inflate_seed = data.show_inflate_seed;
            user_info.can_sell_land = data.can_sell_land;
            oops.message.dispatchEvent(NetEvt.push_farm_seed_visibility, data);
        }
    }],
]);

class FarmModel {
    private static _inst: FarmModel;
    public static get inst(): FarmModel {
        if (this._inst == null) {
            this._inst = new FarmModel();
        }
        return this._inst;
    }

    public static registProto(network: NetMgr) {
        network.addProtoFun(c2s, s2c);
    }

    // ── 重置 ──────────────────────────────────────────────

    /** 登出/切场景时清空农场相关缓存 */
    public onClear() {
        this.seed_pos = null;
        this.gold_pos = null;
        this.cur_uid = "";
        this.is_my_farm = true;
        this.my_lands = null;
        this.visit_bio = null;
        this.visit_lands = [];
        this.steal_left_quota = null;
        this.follow_list = null;
        this.cur_page_follow_list = null;
        this.rank_list = null;
        this.rank_total_num = null;
        this.farm_members_list = [];
        this.cur_page_farm_members = null;
        this.farm_members_isFirstReq = true;
        this.is_reconnect_visit_pending = false;
    }

    // ── 农场场景状态 ──────────────────────────────────────

    /** 收获动画种子落点（UI 节点引用） */
    public seed_pos: Node;
    /** 收获动画金币落点（UI 节点引用） */
    public gold_pos: Node;

    /** 当前所在农场的 uid */
    public cur_uid: string = "";
    /** 当前是否在自己的农场 */
    public is_my_farm: boolean = true;
    /** 自己已开放的土地列表 */
    public my_lands: any[];

    /** 拜访他人农场时的用户摘要信息 */
    public visit_bio: any;
    /** 拜访他人农场时的土地列表 */
    public visit_lands: any[] = [];
    /** 拜访他人农场时的剩余偷取次数 */
    public steal_left_quota: number | null = null;
    /** 断线重连期间正在恢复拜访他人农场（此期间忽略 push 自己农场） */
    public is_reconnect_visit_pending = false;

    // ── 社交 / 排行榜 / 佣金列表 ──────────────────────────

    public follow_list: any[];
    /** 关注列表当前分页元信息 */
    public cur_page_follow_list: any;

    public rank_list: any[];
    /** 排行榜总条数（服务端字段 len） */
    public rank_total_num: any;

    /** 佣金团队成员列表 */
    public farm_members_list = [];
    /** 佣金成员当前分页元信息 */
    public cur_page_farm_members: any;
    public farm_members_page_size: number = 30;
    public farm_members_isFirstReq: boolean = true;

    // ── 土地本地同步 ──────────────────────────────────────

    /** 按服务端数据更新自己某块土地 */
    public updateLandInfo(change_land: any) {
        const my_lands = this.my_lands;
        let is_find = false;
        for (let i = 0; i < my_lands.length; i++) {
            const land = my_lands[i];
            if (land.id == change_land.id) {
                is_find = true;
                land.pre_food_id = land.food_id;
                land.level = change_land.level;
                land.food_id = change_land.food_id;
                land.begin_time = change_land.begin_time;
                land.end_time = change_land.end_time;
                land.output_score = change_land.output_score;
                land.valid_score = change_land.valid_score;
                land.can_steal = change_land.can_steal;
                land.state = change_land.state;
                break;
            }
        }
        if (!is_find) {
            oops.log.logModel(`updateLandInfo not find ${JSON.stringify(change_land)}`);
        }
    }

    /** 按服务端数据更新拜访农场某块土地 */
    public updateVisitLandInfo(change_land: any) {
        if (change_land == null) {
            oops.log.logModel(`updateVisitLandInfo change_land is null`);
            return;
        }
        const visit_lands = this.visit_lands;
        if (!Array.isArray(visit_lands)) {
            oops.log.logModel(`updateVisitLandInfo visit_lands is invalid: ${JSON.stringify(visit_lands)}`);
            return;
        }
        let is_find = false;
        for (let i = 0; i < visit_lands.length; i++) {
            const land = visit_lands[i];
            if (land.id == change_land.id) {
                is_find = true;
                land.pre_food_id = land.food_id;
                land.level = change_land.level;
                land.food_id = change_land.food_id;
                land.begin_time = change_land.begin_time;
                land.end_time = change_land.end_time;
                land.output_score = change_land.output_score;
                land.valid_score = change_land.valid_score;
                land.can_steal = change_land.can_steal;
                land.state = change_land.state;
                break;
            }
        }
        if (!is_find) {
            oops.log.logModel(`updateVisitLandInfo not find ${JSON.stringify(change_land)}`);
        }
    }

    /** 本地对齐「已开垦空地」状态（与 FarmLand.onOpenLand 一致） */
    public applyOpenedLandState(land: any) {
        if (land == null) {
            return;
        }
        land.state = Constant.land_state.empty;
        land.level = 1;
        land.food_id = 0;
    }

    /** 获取第一块未开垦土地的 id，无则返回 0 */
    public getOpenLandId(land_infos: any[]): number {
        for (let i = 0; i < land_infos.length; i++) {
            const info = land_infos[i];
            if (info.state == Constant.land_state.unopen) {
                return info.id;
            }
        }
        return 0;
    }

    /**
     * 获取建议升级的土地：level 最小；同 level 时取 id 最小。
     * 已达最高等级配置时返回 undefined。
     */
    public getUpgradeLandInfo(land_infos: any[]) {
        const farm_land_config = oops.config.farm_land_config.config;
        let pre_level = land_infos[0].level;
        let pre_land_info = land_infos[0];
        for (let i = 1; i < land_infos.length; i++) {
            const info = land_infos[i];
            if (pre_level > info.level || (pre_level == info.level && pre_land_info.id > info.id)) {
                pre_land_info = info;
                pre_level = info.level;
            }
        }
        if (pre_level < farm_land_config.length) {
            return pre_land_info;
        }
        return;
    }

    // ── UI 动画锚点 ───────────────────────────────────────

    public setSeedPos(seed_pos: Node) {
        this.seed_pos = seed_pos;
    }

    public setGoldPos(gold_pos: Node) {
        this.gold_pos = gold_pos;
    }

    // ── 关注分页 / 批量操作 ─────────────────────────────────

    /** 关注列表下一页页码；无更多数据时回到 1 */
    public getFollowNextPageIdx(): number {
        if (this.cur_page_follow_list == null) {
            return 1;
        }
        if (this.cur_page_follow_list.index * this.cur_page_follow_list.page_size >= this.cur_page_follow_list.total) {
            return 1;
        }
        return this.cur_page_follow_list.index + 1;
    }

    /** type=1 已关注 id 列表，type=其他 未关注 id 列表 */
    public getUserFollowBatchIds(type: number): string[] {
        const follow_list = this.follow_list;
        if (follow_list == null) {
            return [];
        }
        if (type == 1) {
            return follow_list.filter(item => item.is_follow).map(item => item.user_bio.account_id);
        }
        return follow_list.filter(item => !item.is_follow).map(item => item.user_bio.account_id);
    }

    // ── 断线重连拜访恢复 ───────────────────────────────────

    public beginReconnectVisitRestore() {
        this.is_reconnect_visit_pending = true;
    }

    public clearReconnectVisitRestore() {
        this.is_reconnect_visit_pending = false;
    }

    public isReconnectingVisit(): boolean {
        return this.is_reconnect_visit_pending;
    }

    // ── 偷取次数 ───────────────────────────────────────────

    public setStealLeftQuota(quota: number | null) {
        this.steal_left_quota = quota == null ? null : Number(quota);
    }

    // ── 网络请求：农场基础 ─────────────────────────────────

    public reqFarmUserInfo(account_id: string) {
        oops.net.sendData("req_farm_user_info", { account_id });
    }

    public reqFarmOpenUp(land_id: number) {
        oops.net.sendData("req_farm_open_up", { land_id });
    }

    /** 批量使用土地卷开垦（空请求，由服务端按卷数量连续开垦） */
    public reqFarmOpenUpBatch() {
        oops.net.sendData("req_farm_open_up_batch", null);
    }

    public reqFarmUpgradeLand(land_id: number) {
        oops.net.sendData("req_farm_upgrade_land", { land_id });
    }

    public reqFarmSellAllLand() {
        oops.net.sendData("req_farm_sell_all_land", null);
    }

    public reqFarmSellAllLandInfo() {
        oops.net.sendData("req_farm_sell_all_land_info", null);
    }

    // ── 网络请求：种植收获 ─────────────────────────────────

    public reqFarmSow(land_id: number, food_id: number) {
        oops.net.sendData("req_farm_sow", { land_id, food_id });
    }

    public reqFarmPick(uid: string, land_id: number) {
        oops.net.sendData("req_farm_pick", { uid, land_id });
    }

    public reqFarmPickAll() {
        oops.net.sendData("req_farm_pick_all", null);
    }

    public reqFarmStealAll(uid: string) {
        oops.net.sendData("req_farm_steal_all", { uid });
    }

    public reqFarmUseFertilizer(prop_id: number = 3001) {
        oops.net.sendData("req_farm_use_fertilizer", { prop_id });
    }

    // ── 网络请求：社交 ─────────────────────────────────────

    public reqFarmRank(page: number, refresh: boolean = false) {
        oops.net.sendData("req_get_farm_rank", { index: page, refresh });
    }

    public reqUserFollow(account_id: string, type: number) {
        oops.net.sendData("req_user_follow", { follow_id: account_id, type });
    }

    public reqFollowList() {
        oops.net.sendData("req_follow_list", { index: this.getFollowNextPageIdx() });
    }

    public reqUserFollowBatch(type: number) {
        const follow_ids = this.getUserFollowBatchIds(type);
        if (follow_ids.length == 0) {
            return;
        }
        oops.net.sendData("req_user_follow_batch", { follow_ids, type });
    }

    // ── 网络请求：佣金 / 团队 / 资金页 ─────────────────────

    public reqCommissionOverview() {
        oops.net.sendData("req_commission_overview", null);
    }

    public reqCommissionDailyList(month: string) {
        oops.net.sendData("req_commission_daily_list", { month });
    }

    public reqCommissionTeamMembers(
        idx: number,
        page_size: number = FarmModel.inst.farm_members_page_size,
        member_uid: number = null,
        query_date: string = null,
        sort_field: number = 0,
        sort_order: number = 0
    ) {
        this.farm_members_isFirstReq = idx == 0;
        oops.net.sendData("req_commission_team_members", {
            idx, page_size, member_uid, query_date, sort_field, sort_order,
        });
    }

    public reqCommissionConfig() {
        oops.net.sendData("req_commission_config", null);
    }

    public reqCommissionWithdraw() {
        oops.net.sendData("req_commission_withdraw", null);
    }

    public reqFarmTeamPanel() {
        oops.net.sendData("req_farm_team_panel", null);
    }

    public reqFarmFundPage() {
        oops.net.sendData("req_farm_fund_page", null);
    }

    public reqFarmFundPageLike() {
        oops.net.sendData("req_farm_fund_page_like", null);
    }
}

export { FarmModel };
