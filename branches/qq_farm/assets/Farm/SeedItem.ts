import { _decorator, Component, Label, Node, Sprite, NodeEventType, EventTouch, UITransform, v3 } from 'cc';
import { oops, Constant } from 'db://assets/GameFrame';
import { FormatUtil } from '../GameFrame/Utils/FormatUtil';
import { StringUtil } from '../GameFrame/Utils/StringUtil';
const { ccclass, property } = _decorator;

@ccclass('SeedItem')
export class SeedItem extends Component {
    @property(Sprite)
    icon: Sprite
    @property(Label)
    num: Label
    @property(Node)
    dragEvent: Node
    @property(Node)
    luck: Node
    @property(Label)
    timeLabel: Label
    @property(Label)
    costLabel: Label
    @property(Label)
    earnLabel: Label
    @property(Node)
    selectNode: Node

    public seed_id
    private on_touch_move
    private on_touch_start
    private on_touch_end
    protected onLoad(): void {
        this.node.on(NodeEventType.TOUCH_START, this._onTouchBegan, this)
        this.node.on(NodeEventType.TOUCH_MOVE, this._onTouchMove, this)
        this.node.on(NodeEventType.TOUCH_END, this._onTouchEnded, this)
        this.node.on(NodeEventType.TOUCH_CANCEL, this._onTouchCancel, this)
        this.selectNode.active = false
    }

    public setSelected(selected: boolean) {
        if (this.selectNode != null) {
            this.selectNode.active = selected
        }
    }

    protected _onTouchBegan(event?: EventTouch): void {
        if (this.on_touch_start != null) {
            this.on_touch_start(this, event)
        }
    }

    protected _onTouchMove(event?: EventTouch): void {
        //let touch_point = event.getUILocation()
        //转化为本地坐标
        //let local = this.dragEvent.getComponent(UITransform).convertToNodeSpaceAR(v3(touch_point.x, touch_point.y, 0))
        const delta = event.getUIDelta()
        let pos = this.dragEvent.position
        let to_pos = v3(pos.x + delta.x, pos.y + delta.y, 0)
        this.dragEvent.position = to_pos
        if (this.on_touch_move != null) {
            this.on_touch_move(this, this.dragEvent.worldPosition, event)
        }
    }

    protected _onTouchEnded(event?: EventTouch): void {
        oops.log.logView("seed touch end")
        this.dragEvent.position = v3(0, 0, 0)
        if (this.on_touch_end != null) {
            this.on_touch_end(this, event)
        }
    }

    protected _onTouchCancel(event?: EventTouch): void {
        oops.log.logView("seed touch cancel")
        this.dragEvent.position = v3(0, 0, 0)
        if (this.on_touch_end != null) {
            this.on_touch_end(this, event)
        }
    }

    public setCallBacks(touch_start, touch_move, touch_end) {
        this.on_touch_start = touch_start
        this.on_touch_move = touch_move
        this.on_touch_end = touch_end
    }

    public onUpdateData(index, seed_id) {
        this.seed_id = seed_id
        oops.res.loadSpriteFrame(this.icon, "texture/farmSeed", "farm_seed_" + seed_id, Constant.bundle_type.Farm)
        this.num.string = "" + oops.bag.getPropNum(seed_id)

        let seed_cfg_item = oops.config.getSeedCfg(seed_id)
        this.timeLabel.string = FormatUtil.formatTime(seed_cfg_item.maturation_cycle)
        this.costLabel.string = FormatUtil.convertGold(seed_cfg_item.price)
        this.luck.active = seed_cfg_item.prop_type == 2
        if (seed_cfg_item.prop_type == 1) {
            this.earnLabel.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(seed_cfg_item.fruit_count * seed_cfg_item.fruit_value))
        } else if (seed_cfg_item.prop_type == 2) {
            this.earnLabel.string = oops.config.game.currency + "0-" + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(seed_cfg_item.price * 200))
        }
    }
}


