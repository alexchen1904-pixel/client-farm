class Seed {
    // 道具id
    id: number;
    // 道具类型 1:普通种子 2:膨胀种子
    prop_type: number;
    // 需要的地等级
    need_land: number;
    // 价格
    price: number;
    // 产出果实数量
    fruit_count: number;
    // 果实价值
    fruit_value: number;
    // 最大被偷偷次数
    max_loss_count: number;
    // 单次损失果实数量
    single_loss_fruit: number;
    // 逮捕百分比
    arrested: number;
    // 罚款
    fine: number;
    // 小偷携带分数
    thief_score: number;
    // 成熟周期（秒）
    maturation_cycle: number;
    // 所需等级
    need_level: number;
    // 经验值
    exp: number;
    // 是否可购买
    can_buy: number;
    // 是否启用
    enabled: number;
}

export class SeedConfig {

    public config: Array<Seed> = [];

    constructor(config: any) {
        config.forEach(item => {
            const value = new Seed();
            value.id = item.seed_id;
            value.prop_type = item.prop_type;
            value.need_land = item.need_land;
            value.price = item.price;
            value.fruit_count = item.fruit_count;
            value.fruit_value = item.fruit_value;
            value.max_loss_count = item.max_steal_count;
            value.single_loss_fruit = item.single_loss_fruit;
            value.arrested = item.arrested;
            value.fine = item.fine;
            value.thief_score = item.steal_value;
            value.maturation_cycle = item.mature_cycle;
            value.need_level = item.need_level;
            value.exp = item.exp;
            value.can_buy = item.can_buy;
            value.enabled = item.enabled;
            this.config.push(value);
        });
    }
}
