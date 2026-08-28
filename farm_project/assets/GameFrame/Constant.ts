enum kick_user_reason {
    load_data_failed = 1, // 加载数据失败
    login_other_place = 2, // 在其它地方登陆
    inactive = 3, // 太久不活跃
    server_being_close = 4, // 服务器即将关闭
    banned_account = 5, // 被封号了
    unknown_error = 6, // 未知异常
    gm_maintain = 7,  // GM维护
    request_too_fast = 8, // 请求数量过多
    kick_silent = 9, // 静默踢人
    not_health_time = 10, // 不在健康游戏时间
    servers_optimize = 11, // 服务器优化中,暂时不能进入游戏,非常抱歉!
    reg_nums_limit = 12, // 注册数量限制
    password_err = 13, //密码错误
}

enum account_type {
    live = "live",
    club = "club",
}

/** 货币类型（与服务端/协议枚举值保持一致） */
enum money_type {
    gold = 1,//金币
    gem = 2,//钻石/宝石
    shell = 3,//贝壳
}

enum virtual_item {
    gold = 1, // 金币
}

enum bundle_type {
    loading = "Loading",
    Farm = "Farm",
}

enum land_state {
    unopen = 0,
    empty = 1,
    gowup = 2,
    mature = 3,
}

export class Constant {
    public static kick_user_reason = kick_user_reason;
    public static account_type = account_type;
    public static money_type = money_type;
    public static virtual_item = virtual_item;
    public static bundle_type = bundle_type;
    public static land_state = land_state;
}

