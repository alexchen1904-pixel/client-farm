import { EventTouch, Label, NodeEventType, Sprite, Vec2, Vec3, v3 } from 'cc';
import { CommonHelper, Constant, FarmModel, FormatUtil, oops } from 'db://assets/GameFrame';
import { canPickupMatureLand } from './FarmPickupUtil';
import { FarmLand } from './FarmLand';
import { IFarmViewDragHost } from './IFarmViewDragHost';
import { SeedItem } from './SeedItem';

/** 种子/镰刀拖拽与播种请求（prefab 仍挂 FarmView）。 */
export class FarmViewDrag {
    private readonly host: IFarmViewDragHost;

    private cur_seed_hit_land: FarmLand | null = null;
    private cur_pick_hit_land: FarmLand | null = null;
    private _seedDragInterrupted = false;
    private _pickUpTouchId = -1;
    private _seedDragTouchId = -1;

    constructor(host: IFarmViewDragHost) {
        this.host = host;
    }

    /**
     * onShow 入口：须在宿主 initLandConfig() 之后调用（initSeedConfig 依赖 landTypeToSeedList）。
     */
    initOnShow() {
        this.initSeedConfig();
        this.initPickUpConfig();
        this.initDragInterrupt();
    }

    /** 初始化种子栏拖拽回调与 Model 挂点 */
    initSeedConfig() {
        FarmModel.inst.setSeedPos(this.host.seedPos);
        FarmModel.inst.setGoldPos(this.host.resolveGoldFlyTarget());
        if (this.host.seedNode == null) {
            return;
        }
        this.host.seedNode.init(this.host.getLandTypeToSeedList(), {
            onStart: this.onSeedTouchStart.bind(this),
            onMove: this.onSeedTouchMove.bind(this),
            onEnd: this.onSeedTouchEnd.bind(this),
        });
    }

    initPickUpConfig() {
        const pickNode = this.host.pickUpSpr?.node;
        if (pickNode == null) {
            return;
        }
        pickNode.off(NodeEventType.TOUCH_START, this._onPickUpTouchBegan, this);
        pickNode.off(NodeEventType.TOUCH_MOVE, this._onPickUpTouchMove, this);
        pickNode.off(NodeEventType.TOUCH_END, this._onPickUpTouchEnded, this);
        pickNode.off(NodeEventType.TOUCH_CANCEL, this._onPickUpTouchCancel, this);
        pickNode.on(NodeEventType.TOUCH_START, this._onPickUpTouchBegan, this);
        pickNode.on(NodeEventType.TOUCH_MOVE, this._onPickUpTouchMove, this);
        pickNode.on(NodeEventType.TOUCH_END, this._onPickUpTouchEnded, this);
        pickNode.on(NodeEventType.TOUCH_CANCEL, this._onPickUpTouchCancel, this);
    }

    initDragInterrupt() {
        this.host.node.off(NodeEventType.TOUCH_START, this._onInterruptDragOnExtraTouch, this, true);
        this.host.node.on(NodeEventType.TOUCH_START, this._onInterruptDragOnExtraTouch, this, true);
    }

    dispose() {
        this.resetDragState();
        const pickNode = this.host.pickUpSpr?.node;
        if (pickNode != null) {
            pickNode.off(NodeEventType.TOUCH_START, this._onPickUpTouchBegan, this);
            pickNode.off(NodeEventType.TOUCH_MOVE, this._onPickUpTouchMove, this);
            pickNode.off(NodeEventType.TOUCH_END, this._onPickUpTouchEnded, this);
            pickNode.off(NodeEventType.TOUCH_CANCEL, this._onPickUpTouchCancel, this);
        }
        this.host.node.off(NodeEventType.TOUCH_START, this._onInterruptDragOnExtraTouch, this, true);
    }

    /**
     * 强制结束种子/镰刀拖拽 UI。
     * 断线、切后台、重连时往往收不到 TOUCH_END/TOUCH_CANCEL，需主动清理。
     */
    resetDragState() {
        if (this.host.seedIcon?.node) {
            this.host.seedIcon.node.active = false;
        }
        if (this.host.pickUpIcon) {
            this.host.pickUpIcon.active = false;
        }
        this.cur_seed_hit_land = null;
        this.cur_pick_hit_land = null;
        this._seedDragInterrupted = false;
        this._pickUpTouchId = -1;
        this._seedDragTouchId = -1;
        this.host.seedNode?.setScrollEnabled(true);
    }

    private _onInterruptDragOnExtraTouch(event: EventTouch) {
        const touchId = event.getID();
        const pickUpDragging = this.host.pickUpIcon?.active && this._pickUpTouchId >= 0;
        const seedDragging = this.host.seedIcon?.node?.active && this._seedDragTouchId >= 0;
        if (pickUpDragging && touchId !== this._pickUpTouchId) {
            this.resetDragState();
            return;
        }
        if (seedDragging && touchId !== this._seedDragTouchId) {
            this.resetDragState();
        }
    }

    private findLandAtTouch(touchUiPos: Vec2): FarmLand | null {
        for (let i = this.host.lands.length - 1; i >= 0; i--) {
            if (this.host.lands[i].isHitLand(touchUiPos)) {
                return this.host.lands[i];
            }
        }
        return null;
    }

    private tryReqFarmSow(item: SeedItem, land_info: any, e: EventTouch): boolean {
        const seed_dic = this.host.getLandTypeToSeedDic()?.get(land_info.level);
        if (land_info.state != Constant.land_state.empty || seed_dic == null) {
            return false;
        }
        if (seed_dic.get(item.seed_id) == null) {
            CommonHelper.toast('sow_land_level_limit', true);
            return false;
        }
        const land_id = land_info.id;
        const prop_num = oops.bag.getPropNum(item.seed_id);
        if (prop_num <= 0) {
            const seed_cfg = oops.config.getSeedCfg(item.seed_id);
            if (seed_cfg != null && oops.login.getGold() < seed_cfg.price) {
                CommonHelper.toast('gold_insufficient_tips', true);
                CommonHelper.showRechargeView(oops.language.getLangByID('farm_buy_seed_gold_insufficient_recharge'), () => {
                    oops.log.logView('onSeedTouchMove recharge');
                    this.host.onRecharge();
                }, oops.language.getLangByID('recharge_title'), true);
                return false;
            }
        }
        if (this.host.req_seed_map.get(land_id) != null) {
            return false;
        }
        const seed_cfg = oops.config.getSeedCfg(item.seed_id);
        if (seed_cfg != null && seed_cfg.prop_type == 1 && land_info.level > seed_cfg.need_land
            && oops.storage.getBoolean('low_seed_on_high_land_tips_new') != true) {
            this._seedDragInterrupted = true;
            this.onSeedTouchEnd(item, e);
            CommonHelper.showMessageBoxBtn2(oops.language.getLangByID('farm_sow_low_seed_on_high_land_confirm'), (isChecked: boolean) => {
                FarmModel.inst.reqFarmSow(land_id, item.seed_id);
                this.host.req_seed_map.set(land_id, land_id);
                if (isChecked) {
                    oops.storage.set('low_seed_on_high_land_tips_new', true);
                }
            }, null, () => { }, null, null, null, true);
            return true;
        }
        FarmModel.inst.reqFarmSow(land_id, item.seed_id);
        this.host.req_seed_map.set(land_id, land_id);
        return true;
    }

    private onSeedTouchStart(item: SeedItem, e: EventTouch) {
        this._seedDragInterrupted = false;
        this._seedDragTouchId = e.getID();
        this.host.seedIcon.node.active = true;
        const start_pos = e.getUIStartLocation();
        this.host.seedIcon.node.worldPosition = v3(start_pos.x, start_pos.y, 0);
        this.refreshDragSeedIcon(item.seed_id);
        this.cur_seed_hit_land = null;
    }

    private onSeedTouchMove(item: SeedItem, _worldPos: Vec3, e: EventTouch) {
        if (!this.host.seedIcon?.node?.active) {
            return;
        }
        if (this._seedDragInterrupted || this.host.isPickAllPending()) {
            return;
        }
        const delta = e.getUIDelta();
        const scale = this.host.landRoot.scale;
        delta.x /= scale.x;
        delta.y /= scale.y;
        const pos = this.host.seedIcon.node.position;
        const to_pos = v3(pos.x + delta.x, pos.y + delta.y, 0);
        if (to_pos.y >= -1160) {
            this.host.seedNode?.setScrollEnabled(false);
        }
        this.host.seedIcon.node.position = to_pos;
        const event_ui_pos = e.getUILocation();
        const hitLand = this.findLandAtTouch(event_ui_pos);
        if (hitLand == null) {
            this.cur_seed_hit_land = null;
            return;
        }
        if (this.cur_seed_hit_land !== hitLand) {
            this.cur_seed_hit_land = hitLand;
            this.host.showSelectOnLand(hitLand);
            this.host.last_selected_land = hitLand;
            const land_info = this.host.getSyncLandInfo(hitLand);
            if (land_info != null && this.tryReqFarmSow(item, land_info, e)) {
                return;
            }
        }
    }

    private onSeedTouchEnd(_item: SeedItem, _e: EventTouch) {
        this.resetDragState();
    }

    private tryReqFarmPick(land: FarmLand): void {
        if (!canPickupMatureLand(land)) {
            return;
        }
        const land_id = land.land_info.id;
        if (this.host.req_pick_up_map.get(land_id) == null) {
            // 与点击收割一致：请求前停成熟框动画，避免 Animation 停帧残留
            land.hideMatureUI();
            FarmModel.inst.reqFarmPick(FarmModel.inst.cur_uid, land_id);
            this.host.req_pick_up_map.set(land_id, land_id);
        }
    }

    private refreshDragSeedIcon(seedId: number) {
        if (this.host.seedIcon == null || seedId == null) {
            return;
        }
        oops.res.loadSpriteFrame(this.host.seedIcon, 'texture/farmSeed', 'farm_seed_' + seedId, Constant.bundle_type.Farm);
        const costLbl = this.host.seedIcon.node.getChildByName('cost')?.getComponent(Label);
        const seed_cfg = oops.config.getSeedCfg(seedId);
        if (costLbl != null && seed_cfg != null) {
            costLbl.node.active = true;
            costLbl.string = FormatUtil.convertGold(seed_cfg.price);
        }
    }

    private _onPickUpTouchBegan(event?: EventTouch): void {
        this._pickUpTouchId = event.getID();
        this.host.pickUpIcon.active = true;
        const start_pos = event.getUIStartLocation();
        this.host.pickUpIcon.worldPosition = v3(start_pos.x, start_pos.y, 0);
        this.cur_pick_hit_land = null;
    }

    private _onPickUpTouchMove(event?: EventTouch): void {
        if (!this.host.pickUpIcon?.active) {
            return;
        }
        const delta = event.getUIDelta();
        const scale = this.host.landRoot.scale;
        delta.x /= scale.x;
        delta.y /= scale.y;
        const pos = this.host.pickUpIcon.position;
        const to_pos = v3(pos.x + delta.x, pos.y + delta.y, 0);
        this.host.pickUpIcon.position = to_pos;
        const event_ui_pos = event.getUILocation();
        const hitLand = this.findLandAtTouch(event_ui_pos);
        if (hitLand == null) {
            this.cur_pick_hit_land = null;
            return;
        }
        if (this.cur_pick_hit_land !== hitLand) {
            this.cur_pick_hit_land = hitLand;
            this.host.showSelectOnLand(hitLand);
            this.tryReqFarmPick(hitLand);
        }
    }

    private _onPickUpTouchEnded(_event?: EventTouch): void {
        this.resetDragState();
    }

    private _onPickUpTouchCancel(_event?: EventTouch): void {
        this.resetDragState();
    }
}
