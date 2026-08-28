import { _decorator, Component, Node, NodeEventType, EventTouch, UITransform, Widget, screen, view, v3, Vec2 } from 'cc';
import { UIMgr } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

/** 拖到尽头时仍多留一圈背景，避免四边贴边露底 */
const EDGE_PAD = 80
/** 相对盖屏底值的玩家捏合倍率 */
const USER_ZOOM_MIN = 1
const USER_ZOOM_MAX = 2

@ccclass('FarmMapScroll')
export class FarmMapScroll extends Component {
    @property(Node)
    content: Node
    /** 是否允许拖拽移动地图（默认关闭） */
    @property
    enableMapMove: boolean = false
    /** content 绝对坐标可拖范围（由 bg 相对视口溢出量推算） */
    private max_x = 386
    private min_x = -386
    private max_y = 30
    private min_y = -200
    /** 点击地图空白区域回调（UI坐标） */
    public onTapBlank?: (uiPos: Vec2) => void
    private _tapMoved: boolean = false
    /** 盖屏所需最小 scale（宽屏可能 >1） */
    private _coverScale = 1
    /** 玩家捏合倍率，最终 scale = coverScale * userZoom */
    private _userZoom = 1
    /** 上一帧两指距离；0 表示尚未采样 */
    private _pinchPrevDist = 0

    protected onLoad(): void {
        this.refreshCover()
    }

    protected start(): void {
        this.refreshCover()
    }

    public onEnable(): void {
        this._registerEvent()
        screen.on('window-resize', this._onWindowResize, this)
    }

    public onDisable(): void {
        this._unregisterEvent()
        screen.off('window-resize', this._onWindowResize, this)
    }

    private _onWindowResize(): void {
        this.refreshCover()
    }

    private refreshCover(): void {
        this.fitScrollViewToParent()
        this.ensureContentCoversView()
        this.recalcMoveBounds()
        this.clampContentPos()
    }

    /**
     * Widget 四边贴父节点，避免宽屏下滚动区仍 1080、两侧露底。
     * 不用 setContentSize，避免和预制体布局打架。
     */
    private fitScrollViewToParent(): void {
        let widget = this.node.getComponent(Widget)
        if (!widget) {
            widget = this.node.addComponent(Widget)
        }
        widget.isAlignLeft = true
        widget.isAlignRight = true
        widget.isAlignTop = true
        widget.isAlignBottom = true
        widget.left = 0
        widget.right = 0
        widget.top = 0
        widget.bottom = 0
        widget.alignMode = Widget.AlignMode.ON_WINDOW_RESIZE
        widget.updateAlignment()
    }

    /**
     * 视口取「滚动区 / Canvas / 可见区」最大值，偏保守，
     * 避免实测可视比节点宽高更大时边界偏松仍露边。
     */
    private getViewSize(): { w: number, h: number } {
        const viewUt = this.node.getComponent(UITransform)
        const canvasUt = UIMgr.inst.getCanvasNode()?.getComponent(UITransform)
        const visible = view.getVisibleSize()
        const w = Math.max(viewUt?.width || 0, canvasUt?.width || 0, visible.width || 0, 1080)
        const h = Math.max(viewUt?.height || 0, canvasUt?.height || 0, visible.height || 0, 1920)
        return { w, h }
    }

    /**
     * 背景相对视口余量不足（含 EDGE_PAD）时，放大整块 content（土地跟着走，不单独拧 bg）。
     */
    private ensureContentCoversView(): void {
        if (!this.content) {
            return
        }
        const bg = this.content.getChildByName('bg')
        const bgUt = bg?.getComponent(UITransform)
        if (!bg || !bgUt || bgUt.width <= 0 || bgUt.height <= 0) {
            return
        }
        const { w: viewW, h: viewH } = this.getViewSize()
        const bgW = bgUt.width * Math.abs(bg.scale.x)
        const bgH = bgUt.height * Math.abs(bg.scale.y)
        this._coverScale = Math.max(
            (viewW + EDGE_PAD * 2) / bgW,
            (viewH + EDGE_PAD * 2) / bgH,
            1
        )
        this.applyContentScale()
    }

    private applyContentScale(): void {
        if (!this.content) {
            return
        }
        const s = this._coverScale * this._userZoom
        this.content.setScale(s, s, 1)
    }

    /** 当前按下的全部触摸（捏合必须用 all，不能只用本次变动的 getTouches） */
    private getActiveTouches(e: EventTouch) {
        const all = e.getAllTouches?.()
        if (all != null && all.length > 0) {
            return all
        }
        return e.getTouches?.() ?? []
    }

    private pinchDistance(e: EventTouch): number {
        const touches = this.getActiveTouches(e)
        if (touches.length < 2) {
            return 0
        }
        const a = touches[0].getUILocation()
        const b = touches[1].getUILocation()
        return Vec2.distance(a, b)
    }

    private applyPinch(e: EventTouch): void {
        const dist = this.pinchDistance(e)
        if (dist <= 0) {
            return
        }
        if (this._pinchPrevDist <= 0) {
            this._pinchPrevDist = dist
            return
        }
        const ratio = dist / this._pinchPrevDist
        this._pinchPrevDist = dist
        const next = Math.min(USER_ZOOM_MAX, Math.max(USER_ZOOM_MIN, this._userZoom * ratio))
        if (Math.abs(next - this._userZoom) < 0.0001) {
            return
        }
        this._userZoom = next
        this.applyContentScale()
        this.recalcMoveBounds()
        this.clampContentPos()
    }

    /** 按 bg 与视口计算可拖范围；EDGE_PAD 内收，拖到尽头也不贴边 */
    private recalcMoveBounds(): void {
        const bg = this.content?.getChildByName('bg')
        const bgUt = bg?.getComponent(UITransform)
        if (!bg || !bgUt || !this.content) {
            return
        }
        const { w: viewW, h: viewH } = this.getViewSize()
        const halfViewW = viewW * 0.5
        const halfViewH = viewH * 0.5
        const cs = Math.abs(this.content.scale.x) || 1
        // content 缩放后，子节点本地坐标在父空间里也要乘 scale
        const halfBgW = bgUt.width * Math.abs(bg.scale.x) * cs * 0.5
        const halfBgH = bgUt.height * Math.abs(bg.scale.y) * cs * 0.5
        const bgX = bg.position.x * cs
        const bgY = bg.position.y * cs

        let maxX = halfBgW - halfViewW - bgX - EDGE_PAD
        let minX = halfViewW - bgX - halfBgW + EDGE_PAD
        let maxY = halfBgH - halfViewH - bgY - EDGE_PAD
        let minY = halfViewH - bgY - halfBgH + EDGE_PAD

        if (minX > maxX) {
            const mid = (minX + maxX) * 0.5
            minX = maxX = mid
        }
        if (minY > maxY) {
            const mid = (minY + maxY) * 0.5
            minY = maxY = mid
        }
        this.max_x = maxX
        this.min_x = minX
        this.max_y = maxY
        this.min_y = minY
    }

    private clampContentPos(): void {
        if (!this.content) {
            return
        }
        const pos = this.content.position
        const x = Math.min(this.max_x, Math.max(this.min_x, pos.x))
        const y = Math.min(this.max_y, Math.max(this.min_y, pos.y))
        if (x !== pos.x || y !== pos.y) {
            this.content.setPosition(x, y, pos.z)
        }
    }

    protected _registerEvent(): void {
        this.node.on(NodeEventType.TOUCH_START, this._onTouchBegan, this)
        this.node.on(NodeEventType.TOUCH_MOVE, this._onTouchMove, this)
        this.node.on(NodeEventType.TOUCH_END, this._onTouchEnded, this)
        this.node.on(NodeEventType.TOUCH_CANCEL, this._onTouchCancel, this)
    }

    protected _unregisterEvent(): void {
        this.node.off(NodeEventType.TOUCH_START, this._onTouchBegan, this)
        this.node.off(NodeEventType.TOUCH_MOVE, this._onTouchMove, this)
        this.node.off(NodeEventType.TOUCH_END, this._onTouchEnded, this)
        this.node.off(NodeEventType.TOUCH_CANCEL, this._onTouchCancel, this)
    }

    protected _onTouchBegan(event?: EventTouch): void {
        const n = this.getActiveTouches(event).length
        if (n >= 2) {
            this._tapMoved = true
            this._pinchPrevDist = 0
        } else {
            this._tapMoved = false
            this._pinchPrevDist = 0
        }
        event.preventSwallow = true
    }

    protected _onTouchMove(e?: EventTouch): void {
        const delta = e.getUIDelta()
        if (Math.abs(delta.x) + Math.abs(delta.y) > 2) {
            this._tapMoved = true
        }
        if (this.enableMapMove) {
            if (this.getActiveTouches(e).length >= 2) {
                this._tapMoved = true
                this.applyPinch(e)
            } else {
                this._pinchPrevDist = 0
                const pos = this.content.position
                const to_pos = v3(pos.x + delta.x, pos.y + delta.y, 0)
                if (to_pos.x < this.min_x) {
                    to_pos.x = this.min_x
                } else if (to_pos.x > this.max_x) {
                    to_pos.x = this.max_x
                }
                if (to_pos.y < this.min_y) {
                    to_pos.y = this.min_y
                } else if (to_pos.y > this.max_y) {
                    to_pos.y = this.max_y
                }
                this.content.position = to_pos
            }
        }
        e.preventSwallow = true
    }

    protected _onTouchEnded(event?: EventTouch): void {
        event.preventSwallow = true
        if (this.getActiveTouches(event).length < 2) {
            this._pinchPrevDist = 0
        }
        if (!this._tapMoved && this.onTapBlank) {
            this.onTapBlank(event.getUILocation())
        }
    }

    protected _onTouchCancel(event?: EventTouch): void {
        this._pinchPrevDist = 0
        event.preventSwallow = true
    }
}
