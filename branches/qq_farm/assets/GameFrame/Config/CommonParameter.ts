class Parameter {
    // 键名
    key: string;
    // 描述
    des: string;
    // 值
    value: any;
}

export class CommonParameter {

    public config: Array<Parameter> = [];

    constructor(config: any) {
        config.forEach(item => {
            const value = new Parameter();
            value.key = item.key;
            value.des = item.des;
            value.value = item.value;
            this.config.push(value);
        });
    }
}
