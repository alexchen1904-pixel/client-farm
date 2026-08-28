class LandType {
    // 地id
    id: number;
    // 升级所需积分
    upgrade_score: number;
    // 经验值（暂时没有用到，保留字段）
    exp: number;
}

export class LandTypeConfig {

    public config: Array<LandType> = [];

    constructor(config: any) {
        config.forEach(item => {
            const value = new LandType();
            value.id = item.id;
            value.upgrade_score = item.upgrade_score;
            value.exp = item.experience;
            this.config.push(value);
        });
    }
}
