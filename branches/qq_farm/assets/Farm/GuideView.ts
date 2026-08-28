import { _decorator, Button, Component, Label, Mask, Node, tween, BlockInputEvents, UITransform, Vec3 } from 'cc';
import { oops, BasePanel, UIDef } from "db://assets/GameFrame";
import { InterEvt } from "db://assets/GameFrame/Event/EventMessage";
import { ViewUtil } from "db://assets/GameFrame/Utils/ViewUtil";
import { FarmRankView } from './FarmRankView';
const { ccclass, property } = _decorator;

let guideList: Map<number, any> = new Map([
    [2, function () {
        oops.message.dispatchEvent(InterEvt.open_land)
    }],
    [3, function () {
        oops.message.dispatchEvent(InterEvt.click_land_1)
    }],
    [6, function () {
        oops.message.dispatchEvent(InterEvt.click_land_2)
    }],
    [8, function () {
        oops.message.dispatchEvent(InterEvt.click_land_3)
    }],
    [9, function () {
        oops.message.dispatchEvent(InterEvt.click_rank_player)
    }],
    [10, function () {
        oops.message.dispatchEvent(InterEvt.click_land_steal)
    }],
    [11, function () {
        oops.message.dispatchEvent(InterEvt.go_to_my_farm)
        oops.ui.hideUI(UIDef.Guide)
        oops.ui.hideUI(UIDef.FarmGuide)
        oops.message.dispatchEvent(InterEvt.farm_guide_closed)
        oops.login.reqSetGuide(1)
    }]
])

@ccclass('GuideView')
export class GuideView extends BasePanel {
    @property(Mask)
    mask: Mask = null!
    @property(UITransform)
    maskTrans: UITransform = null!
    @property(Node)
    arrow: Node = null!
    @property(Label)
    content: Label = null!
    @property(UITransform)
    contentTrans: UITransform = null!
    @property(Node)
    nextLabel: Node = null!
    @property(Node)
    mainNode: Node = null!
    @property(Node)
    rootNode: Node = null!
    @property(Node)
    hand: Node = null!
    @property(UITransform)
    btnNext: UITransform = null!
    @property(Node)
    btnNext2: Node = null!
    @property(Label)
    mainContent1: Label = null!
    @property(Label)
    mainContent2: Label = null!
    @property(Node)
    specialNode: Node = null!

    private click_type: number = 0
    private guide_config: any = null!
    private guide_pos: UITransform = null!
    /** 高亮框目标尺寸（已计入世界缩放） */
    private guide_mask_w = 0
    private guide_mask_h = 0
    private blockInput: BlockInputEvents = null!
    private blockInputs: BlockInputEvents[] = []

    protected onCreated(args?: any) {
        let start_id = args || 1
        this.guide_config = oops.config.getGuideConfig(start_id)
        // BlockInputEvents 实际挂在 GuidePanel 的子节点上
        this.blockInput = this.node.getComponentInChildren(BlockInputEvents)
        // 可能不止一层拦截（prefab 内多个节点挂了 BlockInputEvents）
        this.blockInputs = this.node.getComponentsInChildren(BlockInputEvents)
    }

    protected onShow(args?: any) {
        let delay = this.guide_config.delay
        delay = delay > 0 ? delay : 0.2
        this.scheduleOnce(() => {
            this.setRectPosition()
            this.setArrowPosition()
            this.setHandPosition()
            this.setGuideContent()
            this.rootNode.active = true
            this.playCircle()
        }, delay)
        // if (delay > 0) {
        // }
        // else {
        //     this.playCircle()
        // }
    }

    protected onInitEvent() {
        this.on(InterEvt.sow_seed_success, this.onSowSeedSuccess, this)
        this.on(InterEvt.plant_mature, this.onPlantMature, this)
        this.on(InterEvt.pick_up_success, this.onPickUpSuccess, this)
        this.on(InterEvt.guide_steal_success, this.onGuideStealSuccess, this)
    }

    onRefresh() {
        this.unscheduleAllCallbacks()
        tween(this.hand).stop()
        tween(this.maskTrans).stop()
        tween(this.mainNode).stop()
        this.onShow()
    }

    playCircle() {
        // this.maskTrans.setContentSize
        if (this.guide_config.type != 0) {
            const w = this.guide_mask_w || this.guide_pos?.width || 0
            const h = this.guide_mask_h || this.guide_pos?.height || 0
            this.maskTrans.setContentSize(w + 300, h + 300)
            tween(this.maskTrans).to(0.3, { height: h, width: w }).start()
        }
        else {
            this.mainNode.scale = new Vec3(0.2, 0.2, 0.2)
            tween(this.mainNode).to(0.2, { scale: new Vec3(1, 1, 1) }).start()
        }
    }

    setRectPosition() {
        if (this.guide_config.type == 4)
            return
        if (this.guide_config.type != 0) {
            this.mask.node.active = true
            this.arrow.active = true
            this.content.node.active = true
            this.mainNode.active = false
            this.specialNode.active = false
            let panel = oops.ui.getUI(UIDef[this.guide_config.name])
            if (panel != null) {
                let pos = this.resolveGuideTargetNode(panel.node)
                if (pos != null) {
                    let posTrans = pos.getComponent(UITransform)
                    this.guide_pos = posTrans
                    this.mask.node.worldPosition = pos.worldPosition
                    // 父节点放大（如引导 bg scale）后，本地 contentSize 需乘世界缩放才对齐高亮框
                    const ws = pos.worldScale
                    this.guide_mask_w = posTrans.width * Math.abs(ws.x || 1)
                    this.guide_mask_h = posTrans.height * Math.abs(ws.y || 1)
                    this.maskTrans.setContentSize(this.guide_mask_w, this.guide_mask_h)
                }
            }
        }
        else {
            this.mask.node.active = false
            this.arrow.active = false
            this.content.node.active = false
            this.mainNode.active = true
            this.specialNode.active = false
        }
    }

    /** guide7：优先对齐排行榜真实首行（放大背景后静态锚点易偏） */
    private resolveGuideTargetNode(panelNode: Node): Node | null {
        if (this.guide_config.guideName === 'guide7') {
            const rank = oops.ui.getUI<FarmRankView>(UIDef.FarmRank)
            const live = rank?.getGuideTargetNode?.()
            if (live) {
                return live
            }
        }
        return ViewUtil.findNodeByName(this.guide_config.guideName, panelNode)
    }

    setGuideContent() {
        if (this.guide_config.type == 0) {
            this.mainContent1.string = oops.language.getLangByID(this.guide_config.word1)
            this.mainContent2.string = oops.language.getLangByID(this.guide_config.word2)
        }
        else {
            if (this.guide_config.word2 != "")
                this.content.string = oops.language.getLangByID(this.guide_config.word2)
            else
                this.content.string = ""
        }
    }

    setHandPosition() {
        oops.log.logView(this.guide_config.type)
        if (this.guide_config.type == 2 || this.guide_config.type == 3) {
            if (this.blockInputs.length > 0) {
                for (let i = 0; i < this.blockInputs.length; i++) this.blockInputs[i].enabled = true
            } else if (this.blockInput) {
                this.blockInput.enabled = true
            }
            this.hand.active = true
            this.nextLabel.active = false
            this.hand.position = new Vec3(this.mask.node.position.x, this.mask.node.position.y + 50, 0)
            this.click_type = 1
            // id 5 只等 plant_mature，不可点遮罩推进
            const waitForEvent = this.guide_config.next === 0 && !guideList.has(this.guide_config.id)
            this.btnNext.node.active = !waitForEvent
            this.btnNext2.active = false
            if (!waitForEvent) {
                this.btnNext.node.position = this.mask.node.position
                this.btnNext.setContentSize(this.maskTrans.contentSize)
            }
        }
        else if (this.guide_config.type == 4) {
            oops.log.logView(this.guide_config.type)
            let fromPos, toPos
            let panel = oops.ui.getUI(UIDef[this.guide_config.name])
            if (panel != null) {
                let pos1 = ViewUtil.findNodeByName(this.guide_config.guideName, panel.node)
                let pos2 = ViewUtil.findNodeByName("guide2", panel.node)
                if (pos1 != null) {
                    fromPos = pos1.worldPosition
                    toPos = pos2.worldPosition
                    this.hand.worldPosition = fromPos
                }
            }
            this.content.node.active = false
            if (this.blockInputs.length > 0) {
                for (let i = 0; i < this.blockInputs.length; i++) this.blockInputs[i].enabled = false
            } else if (this.blockInput) {
                this.blockInput.enabled = false
            }
            this.mask.node.active = false
            this.nextLabel.active = false
            this.btnNext.node.active = false
            this.btnNext2.active = false
            this.hand.active = true
            this.specialNode.active = true
            tween(this.hand).to(0.5, { worldPosition: toPos }).start()
            this.schedule(() => {
                this.hand.worldPosition = fromPos
                tween(this.hand).to(0.5, { worldPosition: toPos }).start()
            }, 2, 100)
        }
        else {
            if (this.blockInput) this.blockInput.enabled = true
            this.click_type = 0
            this.nextLabel.active = true
            this.hand.active = false
            this.btnNext.node.active = false
            this.btnNext2.active = true
        }

    }

    setArrowPosition() {
        if (this.guide_config.direction == 1) {
            this.arrow.active = true
            // this.arrowTrans.anchorY = 1
            this.arrow.scale = new Vec3(-1, -1, 1)
            this.arrow.position = new Vec3(this.mask.node.position.x, this.mask.node.position.y - this.maskTrans.height / 2, 0)
            this.contentTrans.anchorY = 1
            this.content.node.position = new Vec3(0, this.mask.node.position.y - this.maskTrans.height - 100, 0)
        }
        else if (this.guide_config.direction == 2) {
            this.arrow.active = true
            // this.arrowTrans.anchorY = 0
            this.arrow.scale = new Vec3(1, 1, 1)
            this.arrow.position = new Vec3(this.mask.node.position.x, this.mask.node.position.y + this.maskTrans.height / 2, 0)
            this.contentTrans.anchorY = 0
            this.content.node.position = new Vec3(0, this.mask.node.position.y + this.maskTrans.height / 2 + 100, 0)
        }
        else {
            this.arrow.active = false
        }
    }

    onClickNext(button: any, customEventData: any) {
        let type = Number(customEventData)
        // oops.log.logView("type == ", type)
        // oops.log.logView("click_type == ", this.click_type)
        if (type != this.click_type)
            return;
        // oops.login.reqSetGuide(this.guide_config.id)
        let info = guideList.get(this.guide_config.id)
        let next_id = this.guide_config.next
        if (next_id > 0) {
            this.guide_config = oops.config.getGuideConfig(this.guide_config.next)
        }
        if (info != null) {
            this.rootNode.active = false
            info()
            if (next_id > 0)
                this.onRefresh()
            else
                this.close()
        }
        else if (next_id > 0) {
            this.rootNode.active = false
            this.onRefresh()
        }
        else {
            // next=0 且不在 guideList：靠 InterEvt 跳步（如 id 5 等成熟），误点不关闭
            return
        }
    }

    onSowSeedSuccess() {
        this.unscheduleAllCallbacks()
        tween(this.hand).stop()
        this.hand.active = false
        if (this.blockInputs.length > 0) {
            for (let i = 0; i < this.blockInputs.length; i++) this.blockInputs[i].enabled = true
        } else if (this.blockInput) {
            this.blockInput.enabled = true
        }
        this.guide_config = oops.config.getGuideConfig(5)
        this.rootNode.active = false
        this.onRefresh()
    }

    onPlantMature() {
        this.guide_config = oops.config.getGuideConfig(6)
        this.onRefresh()
    }

    onPickUpSuccess() {
        this.unscheduleAllCallbacks()
        tween(this.hand).stop()
        this.hand.active = false
        if (this.blockInputs.length > 0) {
            for (let i = 0; i < this.blockInputs.length; i++) this.blockInputs[i].enabled = true
        } else if (this.blockInput) {
            this.blockInput.enabled = true
        }
        this.rootNode.active = false
        this.guide_config = oops.config.getGuideConfig(8)
        this.onRefresh()
    }

    onGuideStealSuccess() {
        this.unscheduleAllCallbacks()
        tween(this.hand).stop()
        this.hand.active = false
        if (this.blockInputs.length > 0) {
            for (let i = 0; i < this.blockInputs.length; i++) this.blockInputs[i].enabled = true
        } else if (this.blockInput) {
            this.blockInput.enabled = true
        }
        this.rootNode.active = false
        this.guide_config = oops.config.getGuideConfig(11)
        this.onRefresh()
    }
}


