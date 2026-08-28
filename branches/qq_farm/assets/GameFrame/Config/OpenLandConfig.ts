class OpenLand {
    // 地id
    id: number;
    // 开垦土地所需积分（金币）
    reclamation_score: number;
}

export class OpenLandConfig {

    public config: Array<OpenLand> = [];

    constructor(config: any) {
        config.forEach(item => {
            const value = new OpenLand();
            value.id = item.id;
            value.reclamation_score = item.reclamation_score;
            this.config.push(value);
        });
    }
}
