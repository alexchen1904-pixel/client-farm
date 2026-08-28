import { _decorator, Component, Node, RichText, tween, Tween, UITransform, v3 } from 'cc';
import { oops, BasePanel, UIDef, NetEvt, FormatUtil } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

@ccclass('BroadCastView')
export class BroadCastView extends BasePanel {
    @property(RichText)
    content: RichText
    @property(Node)
    bg: Node

    private msg_queue: Array<any>
    private is_showing = false
    protected onShow(args?: any): void {
        this.msg_queue = new Array<any>()
    }

    protected onInitEvent() {
        this.on(NetEvt.sync_broadcast_info, this.S2CBroadCastInfo, this)
    }

    private S2CBroadCastInfo(evt, args) {
        this.msg_queue.push(args)
        if (!this.is_showing) {
            this.showNextInfo()
        }
    }

    private showNextInfo() {
        if (this.msg_queue.length <= 0) {
            //隐藏
            this.bg.active = false
            this.is_showing = false
            return
        }
        if (!this.is_showing) {
            this.is_showing = true
            this.bg.active = true
        }
        let data = this.msg_queue[0]
        this.msg_queue.splice(0, 1)
        let id = data["id"]
        let amount = data["quantity"]
        if (id != 1) {
            amount = FormatUtil.convertGold(amount)
        }
        this.content.string = oops.language.getFormat("broadcast_info_" + data["id"], data["nickname"], amount)
        //onEnable 里调用_updateRichText
        if (this.content["_updateRichText"] != null) {
            this.content["_updateRichText"]()
        }
        let content_width = this.content.getComponent(UITransform).contentSize.width
        oops.log.logView("content_width: " + content_width)
        //从头开始移动
        let start_x = 360
        let end_x = -start_x - content_width
        Tween.stopAllByTarget(this.content.node)
        let tweenNode = tween(this.content.node)
        this.content.node.position = v3(start_x, 0, 0)
        tweenNode.to(14, { position: v3(end_x, 0, 0) }, {
            onComplete: () => {
                this.showNextInfo()
            }
        }).start()

    }

    protected onDispose(): void {
        if (this.content?.node) {
            Tween.stopAllByTarget(this.content.node)
        }
        this.msg_queue = []
        this.is_showing = false
    }
}


