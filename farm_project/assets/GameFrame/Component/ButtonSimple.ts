import {Component, EventTouch, game, Node, _decorator, Button, EventHandler} from "cc";
import { oops } from "../Oops";

const { ccclass, property, menu } = _decorator;

@ccclass("ButtonSimple")
@menu('ui/button/ButtonSimple')
export default class ButtonSimple extends Component {
    @property({
        tooltip: "是否只能触发一次"
    })
    private once: boolean = false;

    @property({
        tooltip: "每次触发间隔"
    })
    private interval: number = 500;

    private touchCount = 0;
    private touchEndTime = 0;

    onLoad() {
        this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.on(Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
        this.node.on(Button.EventType.CLICK, this.OnButtonClick, this)
    }

    /** 触摸开始 */
    protected onTouchStart(event: EventTouch) { }

    /** 触摸结束 */
    protected onTouchEnd(event: EventTouch) {
        if (this.once) {
            if (this.touchCount > 0) {
                event.propagationStopped = true;
                return;
            }
            this.touchCount++;
        }

        // 防连点500毫秒出发一次事件
        if (this.touchEndTime && game.totalTime - this.touchEndTime < this.interval) {
            event.propagationStopped = true;
        }
        else {
            this.touchEndTime = game.totalTime;
        }
    }

    protected OnButtonClick(event: EventTouch) { }

    onDestroy() {
        if (this.node && this.node.isValid) {
            this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
            this.node.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
            this.node.off(Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
            this.node.off(Button.EventType.CLICK, this.OnButtonClick, this);
        }
    }
}
