class Level {
    // 等级
    id: number;
    // 所需经验
    exp: number;
    // 总经验(达到升下一级)
    max: number;
    // No Description
    min: number;
    //每日偷取次数上限
    daily_steal_limit: number;
}

export class LevelConfig {

    public config: Array<Level> = [];

    constructor(config: any) {
        config.forEach(item => {
            const value = new Level();
            value.id = item.level;
            value.exp = item.exp;
            value.max = item.max_exp;
            value.min = item.min_exp;
            value.daily_steal_limit = item.daily_steal_limit;
            this.config.push(value);
        });
    }
}
