/**
 * 全局事件定义。
 * NetEvt / InterEvt / EventMessage 的字符串值禁止修改（全项目 listen/dispatch 依赖）。
 */

/** 全局事件监听方法 */
export type ListenerFunc = (event: string, args: any) => void;

/** 框架生命周期 */
export enum EventMessage {
    /** 游戏从后台进入 */
    GAME_ENTER = "EventMessage.GAME_ENTER",
    /** 游戏切到后台 */
    GAME_EXIT = "EventMessage.GAME_EXIT",
}

/** 网络回包 → UI（由 Model dispatch） */
export enum NetEvt {
    // ── 连接 / 登录 ──
    net_connect = "net_connect",
    c2s_login = "c2s_login",

    // ── 流水 ──
    req_money_flow = "req_money_flow",
    req_money_flow_failed = "req_money_flow_failed",

    // ── 推广 / 客服 ──
    push_task_promotion = "push_task_promotion",
    req_get_promotion_task_reward = "req_get_promotion_task_reward",
    req_customer_service_config = "req_customer_service_config",

    // ── 背包 ──
    req_backpack_data = "req_backpack_data",

    // ── 农场：土地 ──
    req_farm_user_info = "req_farm_user_info",
    req_farm_open_up = "req_farm_open_up",
    req_farm_open_up_batch = "req_farm_open_up_batch",
    req_farm_upgrade_land = "req_farm_upgrade_land",
    req_farm_sell_all_land = "req_farm_sell_all_land",
    req_farm_sell_all_land_info = "req_farm_sell_all_land_info",
    req_farm_sow = "req_farm_sow",
    req_farm_pick = "req_farm_pick",
    req_farm_pick_all = "req_farm_pick_all",
    req_farm_steal_all = "req_farm_steal_all",
    req_farm_use_fertilizer = "req_farm_use_fertilizer",
    push_farm_info = "push_farm_info",
    push_farm_seed_visibility = "push_farm_seed_visibility",

    // ── 农场：排行 / 关注 ──
    req_get_farm_rank = "req_get_farm_rank",
    req_user_follow = "req_user_follow",
    req_user_follow_batch = "req_user_follow_batch",
    req_follow_list = "req_follow_list",

    // ── 农场：广播 ──
    sync_broadcast_info = "sync_broadcast_info",

    // ── 农场：佣金 ──
    req_commission_overview = "req_commission_overview",
    req_commission_daily_list = "req_commission_daily_list",
    req_commission_team_members = "req_commission_team_members",
    req_commission_config = "req_commission_config",
    req_commission_withdraw = "req_commission_withdraw",

    // ── 农场：邀请 / 资金页 ──
    req_farm_team_panel = "req_farm_team_panel",
    req_farm_fund_page = "req_farm_fund_page",
    req_farm_fund_page_like = "req_farm_fund_page_like",
}

/** 客户端内部事件（非网络协议名） */
export enum InterEvt {
    // ── 货币 / 经验 ──
    update_gold = "update_gold",
    update_exp = "update_exp",

    // ── 登录 ──
    login_failed = "login_failed",

    // ── 农场导航 ──
    go_to_my_farm = "go_to_my_farm",

    // ── 新手引导 ──
    open_land = "open_land",
    click_land_1 = "click_land_1",
    click_land_2 = "click_land_2",
    click_land_3 = "click_land_3",
    click_rank_player = "click_rank_player",
    click_land_steal = "click_land_steal",
    guide_steal_success = "guide_steal_success",
    sow_seed_success = "sow_seed_success",
    plant_mature = "plant_mature",
    pick_up_success = "pick_up_success",
    farm_guide_closed = "farm_guide_closed",
}
