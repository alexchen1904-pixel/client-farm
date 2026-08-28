import { _decorator, Component, Node, Sprite, tween, Tween, UIOpacity, UITransform, Vec3, v3 } from 'cc';
import { oops } from 'db://assets/GameFrame';
import { FertilizerDustEffect } from './FertilizerDustEffect';

const { ccclass, property } = _decorator;

/** 化肥图标相对初始位置，落在种子旁（偏高、偏右） */
const OFFSET_BESIDE_SEED_X = 150;
const OFFSET_BESIDE_SEED_Y = 150;
const APPROACH_DURATION = 0.22;

/** 左右摇摆两下：绕 Z 轴摆动幅度与每半摆时长 */
const SWAY_ANGLE = 14;
const SWAY_HALF_DURATION = 0.11;

/** 向左倾倒一下（朝种子方向） */
const POUR_DOWN_DURATION = 0.32;
const POUR_ANGLE = 50;
const POUR_DIP_X = -12;
const POUR_DIP_Y = -10;
const FADE_DURATION = 0.28;
/** icon 局部：倾倒口（桶身左上方，勿贴顶） */
const MOUTH_LOCAL = v3(-50, 32, 0);

@ccclass('FertilizerAnimItem')
export class FertilizerAnimItem extends Component {
    @property(Sprite)
    icon: Sprite = null!;

    private _originPos: Vec3 = null;
    private _originScale: Vec3 = null;
    private _originAngle = 0;
    private _besidePos: Vec3 = null;
    private _dustRoot: Node | null = null;

    onLoad() {
        this.cacheOriginTransform();
    }

    private cacheOriginTransform() {
        if (!this.icon?.node) {
            return;
        }
        this._originPos = this.icon.node.position.clone();
        this._originScale = this.icon.node.scale.clone();
        this._originAngle = this.icon.node.angle;
    }

    private resetIconTransform() {
        if (!this.icon?.node || !this._originPos || !this._originScale) {
            return;
        }
        Tween.stopAllByTarget(this.icon.node);
        const opacity = this.icon.node.getComponent(UIOpacity);
        if (opacity != null) {
            Tween.stopAllByTarget(opacity);
            opacity.opacity = 255;
        }
        this.icon.node.setPosition(this._originPos);
        this.icon.node.setScale(this._originScale);
        this.icon.node.angle = this._originAngle;
    }

    public playAnimation() {
        if (!this._originPos) {
            this.cacheOriginTransform();
        }
        this.unscheduleAllCallbacks();
        this.clearDustEffect();
        this.resetIconTransform();

        const node = this.icon.node;
        const fromPos = this._originPos;
        this._besidePos = v3(
            fromPos.x + OFFSET_BESIDE_SEED_X,
            fromPos.y + OFFSET_BESIDE_SEED_Y,
            fromPos.z,
        );

        const baseAngle = this._originAngle;
        tween(node)
            .to(APPROACH_DURATION, { position: this._besidePos }, { easing: 'sineOut' })
            .to(SWAY_HALF_DURATION, { angle: baseAngle + SWAY_ANGLE }, { easing: 'sineInOut' })
            .to(SWAY_HALF_DURATION, { angle: baseAngle - SWAY_ANGLE }, { easing: 'sineInOut' })
            .to(SWAY_HALF_DURATION, { angle: baseAngle + SWAY_ANGLE }, { easing: 'sineInOut' })
            .to(SWAY_HALF_DURATION, { angle: baseAngle - SWAY_ANGLE }, { easing: 'sineInOut' })
            .to(SWAY_HALF_DURATION, { angle: baseAngle }, { easing: 'sineInOut' })
            .call(() => this.playPour())
            .start();
    }

    /** 向左倾倒一下，随后淡出回收 */
    private playPour() {
        const node = this.icon.node;
        const beside = this._besidePos;
        const baseAngle = this._originAngle;
        const pourPos = v3(beside.x + POUR_DIP_X, beside.y + POUR_DIP_Y, beside.z);
        const uiOpacity = node.getComponent(UIOpacity) ?? node.addComponent(UIOpacity);
        uiOpacity.opacity = 255;

        this.clearDustEffect();
        // 种子/作物在动画根节点原点附近；颗粒从袋口上方洒落到该位置
        const seedTarget = v3(0, -12, 0);
        this._dustRoot = FertilizerDustEffect.play(
            this.node, node, MOUTH_LOCAL, seedTarget,
        );

        tween(node)
            .parallel(
                tween().to(POUR_DOWN_DURATION, { angle: baseAngle + POUR_ANGLE }, { easing: 'quadIn' }),
                tween().to(POUR_DOWN_DURATION, { position: pourPos }, { easing: 'quadIn' }),
            )
            .delay(0.08)
            .call(() => {
                tween(uiOpacity)
                    .to(FADE_DURATION, { opacity: 0 }, { easing: 'quadIn' })
                    .call(() => this.release())
                    .start();
            })
            .start();
    }

    private clearDustEffect() {
        FertilizerDustEffect.stop(this._dustRoot);
        this._dustRoot = null;
    }

    private release() {
        this.detachDustToPlant();
        this.resetIconTransform();
        oops.pool.put(this.node);
    }

    /** 化肥节点回池前把粉尘挂到 plant，避免落地 puff 尚未播放就被销毁 */
    private detachDustToPlant() {
        const dust = this._dustRoot;
        this._dustRoot = null;
        if (!dust?.isValid) {
            return;
        }
        const plant = this.node.parent;
        if (!plant?.isValid) {
            FertilizerDustEffect.stop(dust);
            return;
        }
        const dustUi = dust.getComponent(UITransform);
        const plantUi = plant.getComponent(UITransform);
        if (dustUi != null && plantUi != null) {
            const world = dustUi.convertToWorldSpaceAR(v3(0, 0, 0));
            dust.removeFromParent();
            plant.addChild(dust);
            dust.setSiblingIndex(plant.children.length - 1);
            dust.setPosition(plantUi.convertToNodeSpaceAR(world));
        } else {
            dust.removeFromParent();
            plant.addChild(dust);
        }
    }

    protected onDisable(): void {
        if (this._dustRoot?.isValid && this._dustRoot.parent === this.node) {
            this.clearDustEffect();
        } else {
            this._dustRoot = null;
        }
        this.unscheduleAllCallbacks();
        if (this.icon?.node) {
            Tween.stopAllByTarget(this.icon.node);
            const opacity = this.icon.node.getComponent(UIOpacity);
            if (opacity != null) {
                Tween.stopAllByTarget(opacity);
            }
        }
    }
}
