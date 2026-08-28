class PropConfig {
    //道具id
    prop_id: number;
    // 道具类型 1=seed,2=land_ticket,3=fertilizer,9=other
    prop_kind: number;
    // 冷却时间（秒） 
    cooldown_seconds: number;
}

export class FarmPropConfig {

    public config: Array<PropConfig> = [];

    constructor(config: any) {
        config.forEach(item => {
            const value = new PropConfig();
            value.prop_id = item.prop_id;
            value.prop_kind = item.prop_kind;
            value.cooldown_seconds = item.cooldown_seconds;
            this.config.push(value);
        });
    }
}
