import { _decorator, Component, Label, Color, tween, UIOpacity, v3, isValid, Tween, Node, UITransform, Overflow, Sprite } from 'cc';
import { FormatUtil } from '../GameFrame/Utils/FormatUtil';
import { FarmModel } from '../GameFrame/Models/FarmModel';
import { oops } from '../GameFrame';
import { EffectFinishedRelease } from '../GameFrame/Animator/Effect/EffectFinishedRelease';
import { InterEvt } from '../GameFrame/Event/EventMessage';
const { ccclass, property } = _decorator;

const FLOAT_DURATION = 2;
const FLOAT_RISE_WORLD = 180;
const FLOAT_RISE_MAX = 320;
/** 飞向金币：上飘 / 顶点停顿 / 飞行 三段占比（总和为 1） */
const GOLD_RISE_END = 0.34;
const GOLD_HOLD_END = 0.60;
const GOLD_ANIM_DURATION = 1.15;
const FLY_FADE_START = 0.75;
const FLY_ARC_HEIGHT = 40;
/** GetShell 根节点原始尺寸（与 prefab 一致，金币 + 数字布局基准） */
const COIN_ROOT_WIDTH = 82;
const COIN_ROOT_HEIGHT = 87;
/** Label 相对根节点水平位置（在金币右侧） */
const LABEL_OFFSET_X = 48.85;
/** 金币子节点位置：略向下，与右侧数字视觉居中 */
const COIN_ICON_X = -4;
const COIN_ICON_Y = -10;
const COIN_ICON_SIZE = 72;

@ccclass('ShellAnimation')
export class ShellAnimation extends Component {
    @property(Label)
    shellLabel: Label = null!;

    private _tweenTarget: { t: number } | null = null;
    private _coinIconReady = false;

    public playAnimation(shell: number, claim: boolean = false, rate?: number) {
        this.applyLabelStyle(shell, claim, rate)
        this.stopMotion()
        this.resetNodeTransform()
        this.disableAutoRelease()

        if (shell > 0 && FarmModel.inst.gold_pos != null) {
            this.playFloatAndFlyToGold()
        } else {
            this.playFloatOnly()
        }
    }

    private applyLabelStyle(shell: number, claim: boolean, rate?: number) {
        let fontSize = 70
        let color = new Color(255, 204, 95, 255)
        let outlineColor = new Color(88, 26, 0, 255)
        let outlineWidth = 4

        if (shell > 0) {
            if (claim) {
                fontSize = 106
                color = new Color(255, 251, 148, 255)
                outlineColor = new Color(255, 75, 0, 255)
                outlineWidth = 5
            } else if (rate != null && rate >= 20) {
                fontSize = 106
                color = new Color(255, 251, 148, 255)
                outlineColor = new Color(255, 75, 0, 255)
                outlineWidth = 5
            } else if (rate != null && rate >= 5) {
                fontSize = 86
                color = new Color(255, 229, 36, 255)
                outlineColor = new Color(54, 28, 0, 255)
                outlineWidth = 4
            }
            this.shellLabel.string = FormatUtil.convertGold(shell, false, true)
        } else {
            this.shellLabel.string = FormatUtil.convertGold(shell)
        }

        this.shellLabel.fontSize = fontSize
        this.shellLabel.lineHeight = fontSize + outlineWidth * 2
        this.shellLabel.color = color
        this.shellLabel.enableOutline = true
        this.shellLabel.outlineColor = outlineColor
        this.shellLabel.outlineWidth = outlineWidth
        this.shellLabel.overflow = Overflow.NONE
        this.shellLabel.updateRenderData(true)
        this.ensureCoinIconNode()
        this.lockCoinSpriteSize()
        this.fitLabelSize(fontSize)
        this.alignLabelWithCoin(fontSize)
    }

    /**
     * 金币与数字分节点布局：根节点 Sprite 仅作 prefab 占位，运行时拆到 CoinIcon 子节点，
     * 可单独下移金币而不影响文字位置。
     */
    private ensureCoinIconNode() {
        const rootSprite = this.node.getComponent(Sprite)
        if (rootSprite == null || rootSprite.spriteFrame == null) {
            return
        }

        let coinNode = this.node.getChildByName("CoinIcon")
        if (coinNode == null) {
            coinNode = new Node("CoinIcon")
            coinNode.layer = this.node.layer
            coinNode.setParent(this.node)
            const ui = coinNode.addComponent(UITransform)
            ui.setAnchorPoint(0.5, 0.5)
            ui.setContentSize(COIN_ICON_SIZE, COIN_ICON_SIZE)
            const spr = coinNode.addComponent(Sprite)
            spr.spriteFrame = rootSprite.spriteFrame
            spr.sizeMode = Sprite.SizeMode.TRIMMED
        } else {
            const spr = coinNode.getComponent(Sprite)
            if (spr != null && spr.spriteFrame == null) {
                spr.spriteFrame = rootSprite.spriteFrame
            }
        }

        coinNode.setPosition(COIN_ICON_X, COIN_ICON_Y, 0)
        rootSprite.enabled = false
        this._coinIconReady = true
    }

    /** 文字与金币垂直居中对齐（字号越大微调越多） */
    private alignLabelWithCoin(fontSize: number) {
        const y = (fontSize - 70) * 0.04
        this.shellLabel.node.setPosition(LABEL_OFFSET_X, y, 0)
    }

    /** 仅扩展 Label 高度，根节点保持固定尺寸以免金币图标变形 */
    private fitLabelSize(fontSize: number) {
        const labelTransform = this.shellLabel.getComponent(UITransform)
        if (labelTransform == null) {
            return
        }
        const textHeight = Math.max(labelTransform.contentSize.height, fontSize + this.shellLabel.outlineWidth * 2)
        labelTransform.setContentSize(labelTransform.contentSize.width, textHeight)
    }

    /** 根节点与金币 Sprite 保持 prefab 固定尺寸（CUSTOM 填满 82×87，与数字配套） */
    private lockCoinSpriteSize() {
        const rootTransform = this.node.getComponent(UITransform)
        if (rootTransform != null) {
            rootTransform.setContentSize(COIN_ROOT_WIDTH, COIN_ROOT_HEIGHT)
        }
        const sprite = this.node.getComponent(Sprite)
        if (sprite != null) {
            sprite.sizeMode = Sprite.SizeMode.CUSTOM
        }
    }

    /** 仅上飘淡出（扣费、或无 goldPos 时） */
    private playFloatOnly() {
        const startWorld = this.node.worldPosition.clone()
        const nodeOpacity = this.getNodeOpacity()
        this._tweenTarget = { t: 0 }

        tween(this._tweenTarget)
            .to(FLOAT_DURATION, { t: 1 }, {
                easing: 'quadOut',
                onUpdate: () => {
                    const p = this._tweenTarget.t
                    const eased = 1 - (1 - p) * (1 - p)
                    this.node.worldPosition = v3(
                        startWorld.x,
                        startWorld.y + FLOAT_RISE_WORLD * eased,
                        startWorld.z,
                    )
                    nodeOpacity.opacity = p < 0.85 ? 255 : Math.round(255 * (1 - (p - 0.85) / 0.15))
                },
            })
            .call(() => this.releaseNode())
            .start()
    }

    /** 挂到金币栏同级 UI，避免被地图/土地遮挡 */
    private reparentToGoldLayer(goldPos: Node) {
        const layer = goldPos.parent
        if (layer == null || !isValid(layer, true)) {
            return
        }
        const world = this.node.worldPosition.clone()
        this.node.setParent(layer)
        this.node.worldPosition = world
        this.node.setSiblingIndex(layer.children.length - 1)
    }

    /** 上飘后飞向顶部金币栏 */
    private playFloatAndFlyToGold() {
        const goldPos = FarmModel.inst.gold_pos
        if (goldPos == null || !isValid(goldPos, true)) {
            this.playFloatOnly()
            return
        }

        this.reparentToGoldLayer(goldPos)

        const startWorld = this.node.worldPosition.clone()
        const targetWorld = goldPos.worldPosition.clone()
        const riseY = Math.min(FLOAT_RISE_MAX, Math.max(FLOAT_RISE_WORLD, (targetWorld.y - startWorld.y) * 0.18))
        const floatPeak = v3(startWorld.x, startWorld.y + riseY, startWorld.z)
        const nodeOpacity = this.getNodeOpacity()
        nodeOpacity.opacity = 255
        this._tweenTarget = { t: 0 }

        const applyGoldAnim = () => {
            const p = this._tweenTarget.t
            targetWorld.set(goldPos.worldPosition)
            floatPeak.set(startWorld.x, startWorld.y + riseY, startWorld.z)

            if (p <= GOLD_RISE_END) {
                const riseP = p / GOLD_RISE_END
                const eased = riseP * (2 - riseP)
                this.node.worldPosition = v3(
                    startWorld.x,
                    startWorld.y + riseY * eased,
                    startWorld.z,
                )
                nodeOpacity.opacity = 255
                return
            }

            if (p <= GOLD_HOLD_END) {
                this.node.worldPosition = floatPeak
                nodeOpacity.opacity = 255
                return
            }

            const flyP = (p - GOLD_HOLD_END) / (1 - GOLD_HOLD_END)
            const x = floatPeak.x + (targetWorld.x - floatPeak.x) * flyP
            const z = floatPeak.z + (targetWorld.z - floatPeak.z) * flyP
            const arc = 4 * FLY_ARC_HEIGHT * flyP * (1 - flyP)
            const y = floatPeak.y + (targetWorld.y - floatPeak.y) * flyP + arc
            this.node.worldPosition = v3(x, y, z)

            if (flyP < FLY_FADE_START) {
                nodeOpacity.opacity = 255
                return
            }
            const fadeP = (flyP - FLY_FADE_START) / (1 - FLY_FADE_START)
            nodeOpacity.opacity = Math.round(255 * (1 - fadeP))
        }

        tween(this._tweenTarget)
            .to(GOLD_ANIM_DURATION, { t: 1 }, {
                easing: 'sineInOut',
                onUpdate: applyGoldAnim,
            })
            //金币刷新
            .call(() => {
                oops.log.logView(`call update_gold`)
                oops.message.dispatchEvent(InterEvt.update_gold)
                this.releaseNode()
            })
            .start()
    }

    /** 根节点挂 UIOpacity，同时淡出 Sprite 金币图标与 Label 数字 */
    private getNodeOpacity(): UIOpacity {
        return this.node.getComponent(UIOpacity) ?? this.node.addComponent(UIOpacity)
    }

    private disableAutoRelease() {
        const finishedRelease = this.getComponent(EffectFinishedRelease)
        if (finishedRelease != null) {
            finishedRelease.unscheduleAllCallbacks()
            finishedRelease.enabled = false
        }
    }

    private stopMotion() {
        this.unscheduleAllCallbacks()
        if (this._tweenTarget != null) {
            Tween.stopAllByTarget(this._tweenTarget)
            this._tweenTarget = null
        }
    }

    private resetNodeTransform() {
        // 挂到 aniNode 等地图层时本地 (0,0) 不是地块位置，需保留已对齐的世界坐标
        const keepWorld = this.node.worldPosition.clone()
        this.node.setScale(0.8, 0.8, 1)
        this.node.worldPosition = keepWorld
        this.lockCoinSpriteSize()
        if (this._coinIconReady) {
            const coinNode = this.node.getChildByName("CoinIcon")
            coinNode?.setPosition(COIN_ICON_X, COIN_ICON_Y, 0)
        }
        this.alignLabelWithCoin(this.shellLabel.fontSize)
        const nodeOpacity = this.node.getComponent(UIOpacity)
        if (nodeOpacity != null) {
            nodeOpacity.opacity = 255
        }
        const labelOpacity = this.shellLabel.getComponent(UIOpacity)
        if (labelOpacity != null) {
            labelOpacity.opacity = 255
        }
    }

    private releaseNode() {
        this.stopMotion()
        if (!isValid(this.node, true)) {
            return
        }
        this.resetNodeTransform()
        oops.pool.put(this.node)
    }

    protected onDisable(): void {
        this.stopMotion()
    }
}
