import { _decorator, Node, Component, EventTouch } from "cc";
//import { VirtualScrollViewClickCallback } from './VirtualList';

const trace = function (...args) {
    console.log("scrollViewItem", ...args);
}
const traceError = function (...args) {
    console.error("scrollViewItem", ...args);
}

const { ccclass, property } = _decorator;

@ccclass('GridScrollViewItem')
export class GridScrollViewItem extends Component {
    @property(Node)
    childItems: Node[] = [];

    /**索引 */
    //private index: number = 0;
    /**自己的索引 */
    //private selfIndex: number = 0;
    /**点击回调 */
    //private clickCallback: VirtualScrollViewClickCallback = null;

    /**
     * @description: 当附加到一个激活的节点上或者其节点第一次激活时候调用
     * @return {*}
     */
    protected onLoad(): void {
        this.node.on(Node.EventType.TOUCH_END, this.onHander, this);
    }

    /**
     * @description: 点击事件
     * @param {cc} event
     * @return {*}
     */
    private onHander(event: EventTouch): void {
        //const name: string = event.target.name;
    }

    // /**
    //  * @description: 生命周期方法
    //  * @param {number} index
    //  * @param {*} data
    //  * @param {VirtualScrollViewClickCallback} clickCallback
    //  * @return {*}
    //  */
    // public virtualScrollViewData(index: number, data: {}, clickCallback: VirtualScrollViewClickCallback) {
    //     this.index = index;
    //     this.clickCallback = clickCallback;
    //     this.node.getChildByName('itemLabel').getComponent(cc.Label).string = String(this.index);
    // }

    public onUpdateData(index: number, data: {}) {
        //this.index = index;
        //this.data = data;
    }
}

