import {
    _decorator, Animation, Component, EventTouch, Intersection2D, isValid, Node,
    NodeEventType, PolygonCollider2D, Sprite, tween, Tween, UIOpacity, UITransform,
    v2, v3, Vec2, Vec3,
} from 'cc';
import { Constant } from '../GameFrame/Constant';
import { FarmModel, InterEvt, oops } from 'db://assets/GameFrame';
import { SoundNamePref } from '../GameFrame/SoundNamePref';
import { FertilizerAnimItem } from 'db://assets/Farm/FertilizerAnimItem';
import { SeedAnimation } from 'db://assets/Farm/SeedAnimation';
import { SeedlingAnimation } from 'db://assets/Farm/SeedlingAnimation';
import { ShellAnimation } from 'db://assets/Farm/ShellAnimation';

const { ccclass, property } = _decorator;

type LandClickHandler = (land: FarmLand) => void;

/**
 * 单块农场土地的表现层。
 *
 * - 数据：`land_info` 由 FarmView / FarmModel 同步写入
 * - 回调：`initLand` 注入点击与成熟收割入口（FarmView.onClickLand / onPickUpCallBack）
 * - 特效：`effectRoot` 为 FarmView.aniNode，收割/飘字等全地图层动画挂其上
 *
 * 土地状态见 `Constant.land_state`：unopen(0) / empty(1) / gowup(2) / mature(3)
 */
@ccclass('FarmLand')
export class FarmLand extends Component {

    // ── Prefab 绑定 ──────────────────────────────────────────────

    @property(PolygonCollider2D)
    landCollider: PolygonCollider2D;

    @property(Sprite)
    landSprite: Sprite;

    @property(Node)
    plant: Node;

    @property(Sprite)
    plantSprite: Sprite;

    /** 成熟提示（星星/Pluck），自己与他人农场贴图不同 */
    @property(Node)
    matureNode: Node;

    // ── 宿主注入 ─────────────────────────────────────────────────

    /** 点地回调，FarmView.initLandConfig → onClickLand */
    private onClickCallBack: LandClickHandler | null = null;

    /** 成熟收割回调，FarmView.initLandConfig → onPickUpCallBack */
    private onPickUpCallBack: LandClickHandler | null = null;

    /** 全地图特效挂点（GetShell / SeedlingAnimItem），由 FarmView.aniNode 注入 */
    public effectRoot: Node | null = null;

    /** 当前土地服务端数据（state / food_id / end_time / can_steal 等） */
    public land_info: any;

    // ── 缓存引用 ─────────────────────────────────────────────────

    private plantOpacity: UIOpacity;
    private plantTween: Tween<UIOpacity>;
    private _matureAnim: Animation | null = null;
    private seedAnim: Node;
    private seedAnimComp: SeedAnimation;
    private _landUiTransform: UITransform | null = null;

    /** 作物成长阶段切换的 scheduleOnce 句柄 */
    private plant_timer: (() => void) | null = null;

    /** 防止异步贴图加载乱序覆盖：仅最后一次请求生效 */
    private _plantSpriteReqToken = 0;

    /** 收割淡出进行中的 SeedlingAnim 加载 Promise，播种可 cancel */
    private _harvestFadePending: Promise<Node> | null = null;

    // ── 生命周期 ─────────────────────────────────────────────────

    protected onLoad(): void {
        this._landUiTransform = this.node.getComponent(UITransform);
        this.node.on(NodeEventType.TOUCH_START, this._onTouchBegan, this);
        this.node.on(NodeEventType.TOUCH_MOVE, this._onTouchMove, this);
        this.node.on(NodeEventType.TOUCH_END, this._onTouchEnded, this);
        this.node.on(NodeEventType.TOUCH_CANCEL, this._onTouchCancel, this);
    }

    protected onDisable(): void {
        this.cleanupAsyncAndTimers();
    }

    protected onDestroy(): void {
        this.cleanupAsyncAndTimers();
    }

    // ── 初始化 ───────────────────────────────────────────────────

    public initLand(on_click: LandClickHandler | null, on_mature: LandClickHandler | null, effectRoot?: Node) {
        this.onClickCallBack = on_click;
        this.onPickUpCallBack = on_mature;
        if (effectRoot != null && effectRoot.isValid) {
            this.effectRoot = effectRoot;
        }
    }

    // ── 清理 ─────────────────────────────────────────────────────

    private cleanupAsyncAndTimers() {
        // 让所有未完成的异步贴图回调失效（last-write-wins）
        this._plantSpriteReqToken++;

        if (this.plant_timer != null) {
            this.unschedule(this.plant_timer);
            this.plant_timer = null;
        }
        if (this.plantTween != null) {
            this.plantTween.stop();
            this.plantTween = null;
        }
        this.cancelHarvestFade();
    }

    /** 播种等操作打断作物淡出；不回收 SeedlingAnim / GetShell（叠画可接受，飞完才刷新经验/金币） */
    private cancelHarvestFade() {
        this._harvestFadePending = null;
        if (this.plantTween != null) {
            this.plantTween.stop();
            this.plantTween = null;
        }
    }

    private stopPlantSchedule() {
        if (this.plant_timer != null) {
            this.unschedule(this.plant_timer);
            this.plant_timer = null;
        }
    }

    // ── 外部驱动（FarmView / Network 回调） ───────────────────────

    /** 根据 land_info 全量刷新土地与作物表现 */
    public updateLandInfo(land_info: any) {
        ++this._plantSpriteReqToken;
        if (this.plant_timer != null) {
            this.unschedule(this.plant_timer);
            this.plant_timer = null;
        }
        if (this.plantTween != null) {
            this.plantTween.stop();
            this.plantTween = null;
        }
        this.cancelHarvestFade();
        if (this.plantOpacity != null) {
            this.plantOpacity.opacity = 255;
        }
        this.land_info = land_info;
        this.hideMatureUI();
        if (land_info.state == Constant.land_state.unopen) {
            this.plant.active = false;
            oops.res.loadSpriteFrame(this.landSprite, 'texture/farmLand', 'landtype0', Constant.bundle_type.Farm);
        } else {
            oops.res.loadSpriteFrame(this.landSprite, 'texture/farmLand', 'landtype' + this.land_info.level, Constant.bundle_type.Farm);
            if (land_info.food_id > 0) {
                this.plant.active = true;
                this.plantSprite.node.active = true;
                if (land_info.state == Constant.land_state.mature) {
                    oops.res.loadSpriteFrame(this.plantSprite, 'texture/farmFood', 'food_2_' + this.land_info.food_id, Constant.bundle_type.Farm);
                    this.refreshMatureUI();
                } else {
                    this.updatePlantState();
                }
            } else {
                this.plant.active = false;
            }
        }
    }

    /** 卖地后 Network 回调刷新 */
    public onSellLand() {
        this.updateLandInfo(this.land_info);
    }

    /** 开垦成功：本地对齐 empty + level 1 */
    public onOpenLand() {
        this.land_info.state = Constant.land_state.empty;
        this.land_info.level = 1;
        oops.res.loadSpriteFrame(this.landSprite, 'texture/farmLand', 'landtype1', Constant.bundle_type.Farm);
    }

    /** 土地升级：换底图，暂停成长计时 */
    public onUpgradeLand() {
        if (this.plant_timer != null) {
            this.unschedule(this.plant_timer);
            this.plant_timer = null;
        }
        oops.res.loadSpriteFrame(this.landSprite, 'texture/farmLand', 'landtype' + this.land_info.level, Constant.bundle_type.Farm);
        this.plant.active = false;
    }

    /** 播种回包：播种子动画 + 重置成长阶段 */
    public onFarmSow(data: any) {
        this.plant.active = true;
        this.plantSprite.node.active = true;

        // 仅打断作物贴图 2s 淡出；SeedlingAnim / GetShell 在 effectRoot 上继续播完
        this.cancelHarvestFade();
        if (this.plantOpacity != null) {
            this.plantOpacity.opacity = 255;
        }
        this.updatePlantState();
        this.playPlantAnim(data.cost_gold);
        oops.audio.playEffect(SoundNamePref.farm_seedzhong, Constant.bundle_type.Farm);
    }

    /** 收割/偷取回包：播镰刀音效与收割动画链 */
    public onPickUp(args: any) {
        this.stopPlantSchedule();
        if (this.plantTween != null) {
            this.plantTween.stop();
            this.plantTween = null;
        }
        this.hideMatureUI();
        oops.res.loadSpriteFrame(this.plantSprite, 'texture/farmFood', 'food_end', Constant.bundle_type.Farm);
        oops.audio.playEffect(SoundNamePref.farm_liaodao, Constant.bundle_type.Farm);
        this.playHarvestAnim(args.add_gold);
    }

    /** 一键偷取：按回包 land_info 刷新 */
    public onStealAll(args: any) {
        this.hideMatureUI();
        this.updateLandInfo(args?.land_info ?? this.land_info);
    }

    /** 施肥回包：刷新成长计时并播化肥动画 */
    public onUseFertilizer(_args: any) {
        this.updateLandInfo(this.land_info);
        this.playFertilizerAnim();
    }

    // ── 作物成长计时 ─────────────────────────────────────────────

    private setPlantSpriteFrame(name: string) {
        if (this.plantSprite == null || !isValid(this.plantSprite, true)) {
            return;
        }
        const token = ++this._plantSpriteReqToken;
        oops.res.loadSpriteFrame(
            this.plantSprite,
            'texture/farmFood',
            name,
            Constant.bundle_type.Farm,
            () => token === this._plantSpriteReqToken,
        );
    }

    /**
     * 按 end_time 驱动 seed → growup → mature 贴图切换。
     * 服务端已 mature 时以服务端为准，避免本地计时覆盖。
     */
    private updatePlantState() {
        this.stopPlantSchedule();
        if (this.land_info != null && this.land_info.state == Constant.land_state.mature) {
            if (this.plant != null) this.plant.active = true;
            if (this.plantSprite != null) this.plantSprite.node.active = true;
            this.setPlantSpriteFrame('food_2_' + this.land_info.food_id);
            this.refreshMatureUI();
            return;
        }
        const left_time = this.land_info.end_time - oops.timer.getServerTime();
        if (left_time <= 0) {
            // 数据可能已被回包改成 mature，但贴图仍停留在 seed/growup
            if (this.land_info.state == Constant.land_state.mature) {
                if (this.plant != null) this.plant.active = true;
                if (this.plantSprite != null) this.plantSprite.node.active = true;
                this.setPlantSpriteFrame('food_2_' + this.land_info.food_id);
                this.refreshMatureUI();
            } else {
                this.hideMatureUI();
                this.onPlantMature();
            }
        } else {
            const food_mature_time = this.land_info.end_time - this.land_info.begin_time;
            const plant_growup_t = food_mature_time / 2;
            if (left_time <= plant_growup_t) {
                // 发芽阶段
                this.setPlantSpriteFrame('food_1_' + this.land_info.food_id);
                this.plant_timer = this.onPlantMatureTimer.bind(this);
                this.scheduleOnce(this.plant_timer, left_time);
            } else {
                // 种子阶段
                this.setPlantSpriteFrame('food_start');
                const left_growup_t = left_time - plant_growup_t + 1;
                this.plant_timer = this.onPlantGrowUpTimer.bind(this);
                this.scheduleOnce(this.plant_timer, left_growup_t);
            }
        }
    }

    private onPlantGrowUpTimer() {
        this.plant_timer = null;
        this.updatePlantState();
    }

    private onPlantMatureTimer() {
        this.plant_timer = null;
        this.onPlantMature();
    }

    /** 本地计时到达成熟：更新 state、音效、can_steal，并 dispatch plant_mature */
    private onPlantMature() {
        // 已收割为空地时，忽略过期的本地成熟定时器
        if (this.land_info == null || this.land_info.state == Constant.land_state.empty) {
            return;
        }
        if (this.land_info.state != Constant.land_state.mature) {
            this.land_info.state = Constant.land_state.mature;
            this.setPlantSpriteFrame('food_2_' + this.land_info.food_id);
            oops.audio.playEffect(SoundNamePref.farm_seedlv, Constant.bundle_type.Farm);

            const seed_cfg = oops.config.getSeedCfg(this.land_info.food_id);
            oops.log.logView('onPlantMature seed_cfg: ' + seed_cfg + ' food_id: ' + this.land_info.food_id);
            if (seed_cfg != null && seed_cfg.max_loss_count > 0) {
                // 访客模式且非膨胀(博弈)种子：本地成熟时可标为可偷
                if (!FarmModel.inst.is_my_farm && seed_cfg.prop_type !== 2) {
                    this.land_info.can_steal = 1;
                }
                oops.log.logView('onPlantMature can_steal: ' + this.land_info.can_steal);
            }

            oops.message.dispatchEvent(InterEvt.plant_mature, this);
        }

        this.refreshMatureUI();
    }

    // ── 成熟 UI ──────────────────────────────────────────────────

    /** 成熟星星/Pluck：显示时重播 Animation（playOnLoad 关闭再打开不会自动重播） */
    public refreshMatureUI() {
        if (this.matureNode == null) {
            return;
        }
        const show = this.canShowMatureUI();
        if (!show) {
            this.hideMatureUI();
            return;
        }
        this.matureNode.active = true;
        const sprite = this.matureNode.getChildByName('Sprite')?.getComponent(Sprite);
        if (sprite == null) {
            return;
        }
        if (FarmModel.inst.is_my_farm) {
            oops.res.loadSpriteFrame(sprite, 'texture/farmHall', 'farm_main1', Constant.bundle_type.Farm);
        } else {
            oops.res.loadSpriteFrame(sprite, 'texture/farmHall', 'farm_main3', Constant.bundle_type.Farm);
        }
        this.playMatureAnim();
    }

    public hideMatureUI() {
        if (this.matureNode == null) {
            return;
        }
        this.stopMatureAnim();
        this.matureNode.active = false;
    }

    /** 自己农场：成熟即可；他人农场：成熟且 can_steal */
    canShowMatureUI() {
        if (this.land_info == null) {
            return false;
        }
        if (this.land_info.state != Constant.land_state.mature) {
            return false;
        }
        return FarmModel.inst.is_my_farm || this.land_info.can_steal == 1;
    }

    private getMatureAnim(): Animation | null {
        if (this.matureNode == null || !isValid(this.matureNode, true)) {
            return null;
        }
        if (this._matureAnim == null || !isValid(this._matureAnim, true)) {
            this._matureAnim = this.matureNode.getComponent(Animation);
        }
        return this._matureAnim;
    }

    private playMatureAnim() {
        const anim = this.getMatureAnim();
        if (anim == null || anim.defaultClip == null) {
            return;
        }
        anim.stop();
        anim.play(anim.defaultClip.name);
    }

    private stopMatureAnim() {
        const anim = this.getMatureAnim();
        anim?.stop();
    }

    // ── 触摸（点地；拖拽命中走 isHitLand） ───────────────────────

    protected _onTouchBegan(event?: EventTouch): void {
        if (!this.checkBtnPolygonCollider(this.node, event)) {
            event.preventSwallow = true;
        }
    }

    protected _onTouchMove(_event?: EventTouch): void {
    }

    protected _onTouchEnded(event?: EventTouch): void {
        if (this.checkBtnPolygonCollider(this.node, event)) {
            if (this.onClickCallBack != null) {
                this.onClickCallBack(this);
            }
        } else {
            event.preventSwallow = true;
        }
    }

    protected _onTouchCancel(_event?: EventTouch): void {
    }

    /** 触摸点是否在 landCollider 多边形内 */
    private checkBtnPolygonCollider(btn: Node, e: EventTouch) {
        const touch_point = e.getUILocation();
        const local = btn.getComponent(UITransform).convertToNodeSpaceAR(v3(touch_point.x, touch_point.y, 0));
        const points = this.landCollider.points;
        return Intersection2D.pointInPolygon(v2(local.x, local.y), points);
    }

    /** 种子/镰刀拖拽命中检测（FarmViewDrag.findLandAtTouch） */
    public isHitLand(touch_point: Vec2) {
        if (this._landUiTransform == null) {
            return false;
        }
        const local = this._landUiTransform.convertToNodeSpaceAR(v3(touch_point.x, touch_point.y, 0));
        const points = this.landCollider.points;
        return Intersection2D.pointInPolygon(v2(local.x, local.y), points);
    }

    /** 成熟 UI 上的收割按钮（prefab 绑定） */
    onClickPickUp() {
        oops.log.logView('onClickPickUp: ' + this.land_info.id);
        if (this.onPickUpCallBack != null) {
            this.onPickUpCallBack(this);
        }
    }

    // ── 特效动画 ─────────────────────────────────────────────────

    /** 播种等跟作物节点走的动画 */
    private getPlantAnimParent(): Node {
        return this.plant;
    }

    /** 收割/飘字等全地图层特效 */
    private getOverlayAnimParent(): Node {
        return this.effectRoot != null && this.effectRoot.isValid ? this.effectRoot : this.plant;
    }

    /** 将 effectRoot 上的动画节点对齐到 plant 世界坐标 */
    private alignAnimNodeToPlant(animNode: Node) {
        if (animNode == null || !animNode.isValid || this.plant == null || !this.plant.isValid) {
            return;
        }
        const plantUi = this.plant.getComponent(UITransform);
        const parentUi = animNode.parent?.getComponent(UITransform);
        if (plantUi != null && parentUi != null) {
            const world = plantUi.convertToWorldSpaceAR(v3(0, 0, 0));
            const local = parentUi.convertToNodeSpaceAR(world);
            animNode.setPosition(local);
            return;
        }
        animNode.setWorldPosition(this.plant.worldPosition);
    }

    private playPlantAnim(gold: number) {
        if (this.seedAnim == null) {
            oops.pool.loadAndShow('ui/SeedAnimItem', this.getPlantAnimParent(), { bundleName: Constant.bundle_type.Farm }).then((node) => {
                this.seedAnim = node;
                const seedAnimComp = (SeedAnimation
                    ? this.seedAnim.getComponent(SeedAnimation)
                    : this.seedAnim.getComponent('SeedAnimation')) as unknown as SeedAnimation | null;
                this.seedAnimComp = seedAnimComp || null;
                this.seedAnimComp?.playAnimation(this.land_info.food_id);
            });
        }
        if (gold != null && gold > 0) {
            this.playShellAnim(-gold);
        }
    }

    /** 金币飘字；claim/rate 用于博弈种子倍率展示 */
    public playShellAnim(num: number, claim: boolean = false, rate?: number) {
        const parent = this.getOverlayAnimParent();
        oops.pool.loadAndShow('ui/GetShell', parent, { bundleName: Constant.bundle_type.Farm, isPlayFinishedRelease: false }).then((node) => {
            if (parent !== this.plant) {
                this.alignAnimNodeToPlant(node);
            }
            const shellAnim = (ShellAnimation
                ? node.getComponent(ShellAnimation)
                : node.getComponent('ShellAnimation')) as unknown as ShellAnimation | null;
            shellAnim?.playAnimation(num, claim, rate);
        });
    }

    private playFertilizerAnim() {
        oops.pool.loadAndShow('ui/FertilizerAnimItem', this.getPlantAnimParent(), { bundleName: Constant.bundle_type.Farm }).then((node) => {
            const anim = (FertilizerAnimItem
                ? node.getComponent(FertilizerAnimItem)
                : node.getComponent('FertilizerAnimItem')) as unknown as FertilizerAnimItem | null;
            anim?.playAnimation();
        });
    }

    /**
     * 收割动画链：SeedlingAnim 飞种子栏 → Shell 飞顶栏 → 作物贴图 2s 淡出 → updateLandInfo。
     * 播种时 cancelHarvestFade 可打断淡出，动画节点可叠画至播完。
     */
    private playHarvestAnim(add_gold: any) {
        const parent = this.getOverlayAnimParent();
        const pending = oops.pool.loadAndShow('ui/SeedlingAnimItem', parent, { bundleName: Constant.bundle_type.Farm });
        this._harvestFadePending = pending;
        pending.then((node) => {
            if (node == null || !node.isValid) {
                return;
            }
            if (parent !== this.plant) {
                this.alignAnimNodeToPlant(node);
            }
            const anim = (SeedlingAnimation
                ? node.getComponent(SeedlingAnimation)
                : node.getComponent('SeedlingAnimation')) as unknown as SeedlingAnimation | null;
            anim?.playAnimation(this.land_info.pre_food_id);
            if (add_gold != null && Number(add_gold) > 0) {
                const seed_cfg = oops.config.getSeedCfg(this.land_info.food_id);
                if (seed_cfg != null && seed_cfg.prop_type == 2) {
                    const rate = add_gold / seed_cfg.price;
                    this.playShellAnim(add_gold, false, rate);
                } else {
                    this.playShellAnim(add_gold);
                }
            }
            if (this._harvestFadePending !== pending) {
                if (this.land_info?.state == Constant.land_state.empty) {
                    this.updateLandInfo(this.land_info);
                }
                return;
            }
            this._harvestFadePending = null;
            const opacity = this.plantSprite.getComponent(UIOpacity) || this.plantSprite.addComponent(UIOpacity);
            this.plantOpacity = opacity;
            this.plantTween = tween(opacity).to(2, { opacity: 0 }, {
                easing: 'cubicInOut',
                onComplete: () => {
                    this.plantTween = null;
                    this.updateLandInfo(this.land_info);
                },
            }).start();
        });
    }
}
