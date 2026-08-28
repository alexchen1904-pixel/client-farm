import { EventHandler, EventTouch, _decorator } from "cc";
import ButtonEffect from "./ButtonEffect";

const { ccclass, property, menu } = _decorator;

@ccclass("ButtonTouchLong")
@menu('ui/button/ButtonTouchLong')
export class ButtonTouchLong extends ButtonEffect {
    @property({
        tooltip: "长按时间（秒）"
    })
    time: number = 1;

    @property({
        type: [EventHandler],
        tooltip: "长按时间（秒）"
    })
    clickEvents: EventHandler[] = [];
    @property({
        tooltip: "是否一直触发长按事件"
    })
    isAlways: boolean = false;
    @property({
        tooltip: "短按事件"
    })
    clickEvent: EventHandler = new EventHandler();

    protected _passTime = 0;
    protected _isTouchLong: boolean = true;
    protected _event: EventTouch | null = null;

    onLoad() {
        this._isTouchLong = false;
        super.onLoad();
    }

    /** 触摸开始 */
    onTouchStart(event: EventTouch) {
        this._event = event;
        this._passTime = 0;
        super.onTouchStart(event);
    }

    /** 触摸结束 */
    onTouchEnd(event: EventTouch) {
        if (this._passTime > this.time) {
            event.propagationStopped = true;
        }
        else {
            this.clickEvent.emit(null);
        }
        this._event = null;
        this._passTime = 0;
        this._isTouchLong = false;

        super.onTouchEnd(event);
    }

    removeTouchLong() {
        this._event = null;
        this._isTouchLong = false;
    }

    /** 引擎更新事件 */
    update(dt: number) {
        if (this._event && !this._isTouchLong) {
            this._passTime += dt;

            if (this._passTime >= this.time) {
                if (!this.isAlways)
                    this._isTouchLong = true;
                this.clickEvents.forEach(event => {
                    event.emit([event.customEventData])
                });
                if (!this.isAlways)
                    this.removeTouchLong();
            }
        }
    }
}
