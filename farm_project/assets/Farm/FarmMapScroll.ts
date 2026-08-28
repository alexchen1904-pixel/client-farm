import { _decorator, Component, Node, NodeEventType, EventTouch, v3, sys, Vec2 } from 'cc';
import { UIMgr } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

@ccclass('FarmMapScroll')
export class FarmMapScroll extends Component {
    @property(Node)
    content: Node
    /** 是否允许拖拽移动地图（默认关闭） */
    @property
    enableMapMove: boolean = false
    //x: 386 -> -386
    //y: -200 -> 30
    private max_x = 386
    private min_x = -900//-386
    private max_y = 30
    private min_y = -200
    /** 点击地图空白区域回调（UI坐标） */
    public onTapBlank?: (uiPos: Vec2) => void
    private _tapMoved: boolean = false
    protected onLoad(): void {
        //if(sys.isMobile) {
        let height = UIMgr.inst.getCanvasHeight()
        if (height > 1920) {
            let delta_h = height - 1920
            //oops.log.logView(`delta_h = ${delta_h}`)
            this.min_y = this.min_y + delta_h / 2
            if (this.min_y > 0) {
                this.min_y = 0
            }
        }
        //}
    }
    public onEnable(): void {
        this._registerEvent();
    }
    public onDisable(): void {
        this._unregisterEvent()
    }
    protected _registerEvent(): void {
        this.node.on(NodeEventType.TOUCH_START, this._onTouchBegan, this);
        this.node.on(NodeEventType.TOUCH_MOVE, this._onTouchMove, this);
        this.node.on(NodeEventType.TOUCH_END, this._onTouchEnded, this);
        this.node.on(NodeEventType.TOUCH_CANCEL, this._onTouchCancel, this);
    }

    protected _unregisterEvent(): void {
        this.node.off(NodeEventType.TOUCH_START, this._onTouchBegan, this);
        this.node.off(NodeEventType.TOUCH_MOVE, this._onTouchMove, this);
        this.node.off(NodeEventType.TOUCH_END, this._onTouchEnded, this);
        this.node.off(NodeEventType.TOUCH_CANCEL, this._onTouchCancel, this);
    }

    protected _onTouchBegan(event?: EventTouch): void {
        this._tapMoved = false
        event.preventSwallow = true
    }

    protected _onTouchMove(e?: EventTouch): void {
        const delta = e.getUIDelta()
        if (Math.abs(delta.x) + Math.abs(delta.y) > 2) {
            this._tapMoved = true
        }
        if (this.enableMapMove) {
            let pos = this.content.position
            let to_pos = v3(pos.x + delta.x, pos.y + delta.y, 0)
            if (to_pos.x < this.min_x) {
                to_pos.x = this.min_x
            }
            else if (to_pos.x > this.max_x) {
                to_pos.x = this.max_x
            }
            if (to_pos.y < this.min_y) {
                to_pos.y = this.min_y
            }
            else if (to_pos.y > this.max_y) {
                to_pos.y = this.max_y
            }
            this.content.position = to_pos
        }
        e.preventSwallow = true
    }

    protected _onTouchEnded(event?: EventTouch): void {
        event.preventSwallow = true
        if (!this._tapMoved && this.onTapBlank) {
            this.onTapBlank(event.getUILocation())
        }
    }

    protected _onTouchCancel(event?: EventTouch): void {
        event.preventSwallow = true
    }
}


