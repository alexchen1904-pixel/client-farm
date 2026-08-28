import { _decorator, Component, Sprite, Animation, instantiate, tween, Tween, UIOpacity, Vec3, v3 } from 'cc';
import { FarmModel } from 'db://assets/GameFrame/Models/FarmModel';
import { InterEvt, oops, Constant } from 'db://assets/GameFrame';

const { ccclass, property } = _decorator;

/** 主弹跳总时长：水平匀速走完 OFFSET_LAND_X */
const MAIN_DURATION = 1.08;

/** 相对初始 localPosition 的水平终点 */
const OFFSET_LAND_X = 172;

/** 各段抛物线顶点高度（逐次衰减，对应示意图 A → B → 小弹） */
const BOUNCE_H1 = 265;
const BOUNCE_H2 = 88;
const BOUNCE_H3 = 22;

/** 归一化时间轴上的落地点（段尾 y=0） */
const BOUNCE1_END = 0.40;
const BOUNCE2_END = 0.66;
const BOUNCE3_END = 0.86;

/** 飞向种子栏：先飞到中途比例、停顿、再快速吸入 */
const FLY_PAUSE_PROGRESS = 0.15;
const FLY_APPROACH_DURATION = 0.5;
const FLY_PAUSE_DURATION = 0.15;
const FLY_DASH_DURATION = 0.37;
/** 快冲吸入结束时相对悬停点的缩放（越小越像钻进头像） */
const FLY_DASH_END_SCALE = 0.28;
/** 快冲路径上从该比例之后才开始缩小、淡出（0~1，越大消失越晚） */
const FLY_FADE_START = 0.75;

@ccclass('SeedlingAnimation')
export class SeedlingAnimation extends Component {
    @property(Sprite)
    icon: Sprite = null!;

    private _originPos: Vec3 = null;
    private _originScale: Vec3 = null;
    private _motionState: { progress: number } = null;

    onLoad() {
        this.cacheOriginTransform();
    }

    private cacheOriginTransform() {
        if (!this.icon?.node) {
            return;
        }
        this._originPos = this.icon.node.position.clone();
        this._originScale = this.icon.node.scale.clone();
    }

    private resetIconTransform() {
        if (!this.icon?.node || !this._originPos || !this._originScale) {
            return;
        }
        if (this._motionState) {
            Tween.stopAllByTarget(this._motionState);
        }
        Tween.stopAllByTarget(this.icon.node);
        this.icon.node.setPosition(this._originPos);
        this.icon.node.setScale(this._originScale);
    }

    /** 单段抛物线：u∈[0,1]，顶点在 u=0.5，两端为 0 */
    private static parabola(u: number, height: number): number {
        const t = Math.max(0, Math.min(1, u));
        return height * 4 * t * (1 - t);
    }

    /** 多段弹跳高度（顶慢底快，由抛物线自然形成） */
    private static bounceHeight(progress: number): number {
        const t = Math.max(0, Math.min(1, progress));
        if (t < BOUNCE1_END) {
            return SeedlingAnimation.parabola(t / BOUNCE1_END, BOUNCE_H1);
        }
        if (t < BOUNCE2_END) {
            return SeedlingAnimation.parabola((t - BOUNCE1_END) / (BOUNCE2_END - BOUNCE1_END), BOUNCE_H2);
        }
        if (t < BOUNCE3_END) {
            return SeedlingAnimation.parabola((t - BOUNCE2_END) / (BOUNCE3_END - BOUNCE2_END), BOUNCE_H3);
        }
        return 0;
    }

    /** 触地瞬间轻微 squash；顶点略拉伸 */
    private static squashScaleY(baseY: number, bounceY: number, progress: number): number {
        if (bounceY > BOUNCE_H2 * 0.85) {
            return baseY * 1.04;
        }
        if (bounceY > 18) {
            return baseY;
        }
        const contacts = [BOUNCE1_END, BOUNCE2_END, BOUNCE3_END];
        for (let i = 0; i < contacts.length; i++) {
            if (Math.abs(progress - contacts[i]) < 0.04) {
                return baseY * 0.9;
            }
        }
        return baseY * 0.94;
    }

    public playAnimation(plant_id: number) {
        oops.res.loadSpriteFrame(this.icon, 'texture/farmSeed', 'farm_seed_' + plant_id, Constant.bundle_type.Farm);

        if (!this._originPos) {
            this.cacheOriginTransform();
        }
        this.unscheduleAllCallbacks();
        this.resetIconTransform();

        const node = this.icon.node;
        const fromPos = this._originPos;
        const fromScale = this._originScale;

        this._motionState = { progress: 0 };
        tween(this._motionState)
            .to(MAIN_DURATION, { progress: 1 }, {
                easing: 'linear',
                onUpdate: () => {
                    const p = this._motionState.progress;
                    const h = SeedlingAnimation.bounceHeight(p);
                    node.setPosition(v3(
                        fromPos.x + OFFSET_LAND_X * p,
                        fromPos.y + h,
                        fromPos.z,
                    ));
                    const sy = SeedlingAnimation.squashScaleY(fromScale.y, h, p);
                    node.setScale(v3(fromScale.x, sy, fromScale.z));
                },
            })
            .call(() => {
                node.setPosition(v3(fromPos.x + OFFSET_LAND_X, fromPos.y, fromPos.z));
                node.setScale(fromScale);
            })
            .start();

        this.scheduleOnce(() => this.playFlyToSeedBar(), MAIN_DURATION);
    }

    private playFlyToSeedBar() {
        oops.log.logView('seedling animation complete');
        const seedling = instantiate(this.icon.node);
        seedling.setParent(FarmModel.inst.seed_pos);
        seedling.worldPosition = this.icon.node.worldPosition;

        const target = FarmModel.inst.seed_pos.worldPosition;
        const start = seedling.worldPosition.clone();
        const flyState = { t: 0 };
        const uiOpacity = seedling.getComponent(UIOpacity) ?? seedling.addComponent(UIOpacity);
        uiOpacity.opacity = 255;

        const pauseScale = 1.05 + 0.14;

        const applyFly = () => {
            const p = flyState.t;
            const x = start.x + (target.x - start.x) * p;
            const z = start.z + (target.z - start.z) * p;
            const arc = 4 * 40 * p * (1 - p);
            const y = start.y + (target.y - start.y) * p + arc;
            seedling.worldPosition = v3(x, y, z);

            if (p <= FLY_PAUSE_PROGRESS) {
                const approachP = p / FLY_PAUSE_PROGRESS;
                const s = 1.05 + 0.14 * approachP;
                seedling.setScale(v3(s, s, s));
                uiOpacity.opacity = 255;
                return;
            }

            const dashP = (p - FLY_PAUSE_PROGRESS) / (1 - FLY_PAUSE_PROGRESS);
            if (dashP < FLY_FADE_START) {
                seedling.setScale(v3(pauseScale, pauseScale, pauseScale));
                uiOpacity.opacity = 255;
                return;
            }
            const fadeP = (dashP - FLY_FADE_START) / (1 - FLY_FADE_START);
            const s = pauseScale + (FLY_DASH_END_SCALE - pauseScale) * fadeP;
            seedling.setScale(v3(s, s, s));
            uiOpacity.opacity = Math.round(255 * (1 - fadeP));
        };

        tween(flyState)
            .to(FLY_APPROACH_DURATION, { t: FLY_PAUSE_PROGRESS }, {
                easing: 'sineOut',
                onUpdate: applyFly,
            })
            .delay(FLY_PAUSE_DURATION)
            .to(FLY_DASH_DURATION, { t: 1 }, {
                easing: 'sineOut',
                onUpdate: applyFly,
            })
            .call(() => {
                oops.log.logView(`call update_exp`)
                oops.message.dispatchEvent(InterEvt.update_exp)
                seedling.destroy();
            })
            .start();

        this.resetIconTransform();
        oops.pool.put(this.node);
    }
}
