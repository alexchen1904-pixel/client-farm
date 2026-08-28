class Prop {
    // 道具id
    id: number;
    // 类型 1:货币 2:乌龟蛋 3:乌龟仔 4：种子
    type: number;
}

export class PropConfig {

    public config: Array<Prop> = [];

    constructor(config: any) {
        config.forEach(item => {
            const value = new Prop();
            value.id = item.id;
            value.type = item.type;
            this.config.push(value);
        });
    }
}
