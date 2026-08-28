class Guide {
    // ID
    id: number;
    // 引导次数
    count: number;
    // 引导语句1
    word1: string;
    // 引导语句2
    word2: string;
    // 引导类型
    type: number;
    // 下一步引导
    next: number;
    // 箭头朝向（1向上，2向下, 0没有）
    direction: number;
    // 延迟时间
    delay: number;
    // 框对应所在面板
    name: string;
    // 点击区域对应的名字
    guideName: string;
}

export class GuideConfig {

    public config: Array<Guide> = [];

    constructor(config: any) {
        config.forEach(item => {
            const value = new Guide();
            value.id = item.id;
            value.count = item.count;
            value.word1 = item.word1;
            value.word2 = item.word2;
            value.type = item.type;
            value.next = item.next;
            value.direction = item.direction;
            value.delay = item.delay;
            value.name = item.name;
            value.guideName = item.guideName;
            this.config.push(value);
        });
    }
}
