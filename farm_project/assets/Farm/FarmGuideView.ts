import { _decorator, EventTouch, Label, Mask, Node, NodeEventType, Sprite, UITransform, v3, Vec3 } from 'cc';
import { FarmLand } from "db://assets/Farm/FarmLand";
import { PlantCDTips } from "db://assets/Farm/PlantCDTips";
import { SeedItem } from "db://assets/Farm/SeedItem";
import { BasePanel, FarmModel, oops, UIDef } from "db://assets/GameFrame";
import { Constant } from "db://assets/GameFrame/Constant";
import { InterEvt } from "db://assets/GameFrame/Event/EventMessage";
import { FormatUtil } from '../GameFrame/Utils/FormatUtil';
import { FarmRankView } from './FarmRankView';
import { TopCurrency } from './TopCurrency';
const { ccclass, property } = _decorator;

/** 引导流程使用的演示种子（小麦） */
const GUIDE_SEED_ID = 1048
/** 引导收割收益（原始值，显示 1.1） */
const GUIDE_HARVEST_GOLD = 110
/** 引导一键偷取收益（原始值，显示 0.1） */
const GUIDE_STEAL_GOLD = 10

/**
 * 农场新手引导专用场景面板。
 * 复用 FarmView 的土地/种子/镰刀等节点，用本地假数据驱动 UI，不请求真实种植/收割协议。
 * 流程大致：开垦 → 播种 → 等待成熟 → 收割 → 排行榜 → 访问他人农场偷取 → 回家。
 */
@ccclass('FarmGuideView')
export class FarmGuideView extends BasePanel {
    /** 地图根节点（播种/收割拖拽需按 scale 换算位移） */
    @property(Node)
    landRoot: Node
    /** 第二块未开垦土地的「开垦」提示节点 */
    @property(Node)
    openNode: Node
    /** 开垦消耗金币文案 */
    @property({ type: Label })
    openCostLbl: Label
    /** 引导用地块列表（最后一块多为占位，交互时遍历 length - 1） */
    @property(FarmLand)
    lands: FarmLand[] = []
    /** 种子选择区根节点 */
    @property(Node)
    seedNode: Node
    /** 收割（镰刀）操作区根节点 */
    @property(Node)
    pickNode: Node
    /** 可拖拽的种子条目 */
    @property(SeedItem)
    seedItem: SeedItem
    /** 拖拽播种时跟随手指的种子图标 */
    @property(Sprite)
    seedIcon: Sprite
    /** 选中土地高亮框 */
    @property(Node)
    selectNode: Node
    /** 种植倒计时提示 */
    @property(PlantCDTips)
    plantCDTips: PlantCDTips
    /** 拖拽收割时跟随手指的镰刀图标 */
    @property(Node)
    pickUpIcon: Node
    /** 镰刀 Sprite（挂触摸事件） */
    @property(Sprite)
    pickUpSpr: Sprite
    /** 地图滚动遮罩（部分平台引导期可启用） */
    @property(Mask)
    scrollMask: Mask
    /** 一键偷取/收割按钮（prefab 节点名 OneClickClaim） */
    @property(Node)
    oneKeyGetBtn: Node
    /** 访问他人农场后的「回家」按钮（偷取完成后由引导高亮） */
    @property(Node)
    homeBtn: Node
    /** 金币飞动结束位置（右上角金币图标） */
    @property(Node)
    goldPos: Node
    /** 被拜访玩家信息面板（仅他人农场显示） */
    @property(Node)
    playerInfo: Node
    /** 顶部货币栏（goldPos 未绑定时回退到 goldLabel 节点） */
    @property(TopCurrency)
    topCurrency: TopCurrency
    /** 全地图特效挂点（GetShell / 收割动画），与 FarmView.aniNode 一致 */
    @property(Node)
    aniNode: Node

    /** 引导用第一块土地假数据（state/food_id 等随步骤改写） */
    private land_info: any = {
        "land_id": 1, "level": 1, "food_id": 1048, "pre_food_id": 1048, "begin_time": 0, "end_time": 0, "state": 2,
        "output_score": 0, "valid_score": 0, "can_steal": 0
    }
    /** 收割/偷取成功时的本地假回报（add_gold 用于贝壳飞入动画） */
    private pick_info: any = {
        "win_score": 0, "bite_or_no": 0, "land_info": this.land_info, "add_gold": 0
    }
    /** 是否已在第一块地完成播种（避免重复触发播种逻辑） */
    private isSow: boolean = false;
    /** 是否已完成收割相关步骤（预留，与 isSow 对称） */
    private isCollect: boolean = false;
    /** 引导「访问他人农场」阶段：用于成熟 UI 显示可偷图标 */
    private guideVisitOtherFarm = false;
    /** 引导内展示用的金币（登录初始值 + 收割/偷取假收益，显示时 /100） */
    private guideGold = 0
    /** 进入引导前缓存的真实金币，退出时还原 */
    private savedUserGold: number | null = null

    protected onCreated(args?: any) {
        // if(!sys.isMobile) {
        //     this.scrollMask.enabled = true
        // }
        oops.ui.showUI(UIDef.Guide, 1)
    }

    protected onShow(args?: any) {
        this.initGuideFlyConfig()
        this.updateGuideVisitUI()
        this.seedItem.setCallBacks(this.onSeedTouchStart.bind(this), this.onSeedTouchMove.bind(this), this.onSeedTouchEnd.bind(this))
        this.seedItem.onUpdateData(0, GUIDE_SEED_ID)
        // 第 4 步（type=4）允许底层交互后，拖拽是从 SeedItem.node 开始命中；
        // 引导面板里把该节点触控范围放大，避免只能点到图片本身。
        const trans = this.seedItem?.node?.getComponent(UITransform)
        if (trans) {
            // 让高度至少覆盖 SeedItem 的完整信息区；宽度适度放宽，和引导框更一致
            trans.setContentSize(Math.max(trans.width, 280), Math.max(trans.height, 280))
        }
    }

    protected onInitEvent() {
        // 收割镰刀拖拽
        this.pickUpSpr.node.on(NodeEventType.TOUCH_START, this._onPickUpTouchBegan, this)
        this.pickUpSpr.node.on(NodeEventType.TOUCH_MOVE, this._onPickUpTouchMove, this)
        this.pickUpSpr.node.on(NodeEventType.TOUCH_END, this._onPickUpTouchEnded, this)
        this.pickUpSpr.node.on(NodeEventType.TOUCH_CANCEL, this._onPickUpTouchCancel, this)

        this.on(InterEvt.open_land, this.onOpenLand, this)
        this.on(InterEvt.click_land_1, this.onClickLand1, this)
        this.on(InterEvt.click_land_2, this.onClickLand2, this)
        this.on(InterEvt.click_land_3, this.onOpenRankPanel, this)
        this.on(InterEvt.click_rank_player, this.onClickRankPlayerInGuide, this)
        this.on(InterEvt.click_land_steal, this.onClickLandSteal, this)
        this.on(InterEvt.guide_steal_success, this.onAfterStealShowHomeBtn, this)
        this.on(InterEvt.sow_seed_success, this.resetSeedDrag, this)
        this.on(InterEvt.update_gold, this.onGuideGoldUpdated, this)
    }

    protected onDestroy(): void {
        if (this.savedUserGold != null && oops.login?.user_info != null) {
            oops.login.user_info.gold = this.savedUserGold
        }
        // gold_pos 由 FarmView.handleFarmGuideClosed 重新绑定，此处不置 null
        if (this.guideVisitOtherFarm) {
            FarmModel.inst.is_my_farm = true
        }
        super.onDestroy?.()
    }

    /** 引导收割/偷取：配置金币飞动终点与本地假收益 */
    private initGuideFlyConfig() {
        FarmModel.inst.setGoldPos(this.resolveGoldFlyTarget())
        this.pick_info.add_gold = GUIDE_HARVEST_GOLD
        if (oops.login?.user_info != null) {
            this.savedUserGold = oops.login.user_info.gold
            this.guideGold = Number(this.savedUserGold) || 0
            oops.login.user_info.gold = this.guideGold
        }
        this.refreshGuideGoldDisplay()
        if (this.aniNode != null) {
            for (let i = 0; i < this.lands.length; i++) {
                this.lands[i]?.initLand(null, null, this.aniNode)
            }
        }
    }

    /** 金币飞入顶部后刷新引导内金币显示（如 110 → 1.1） */
    private onGuideGoldUpdated() {
        const addGold = Number(this.pick_info.add_gold) || 0
        if (addGold <= 0) {
            return
        }
        this.guideGold += addGold
        if (oops.login?.user_info != null) {
            oops.login.user_info.gold = this.guideGold
        }
        this.refreshGuideGoldDisplay()
    }

    private refreshGuideGoldDisplay() {
        if (this.topCurrency?.goldLabel != null) {
            this.topCurrency.goldLabel.string = FormatUtil.convertGold(this.guideGold, true)
        }
    }

    /** 金币飘字飞行终点：优先 goldPos，否则顶部金币数字节点 */
    private resolveGoldFlyTarget(): Node | null {
        if (this.goldPos != null) {
            return this.goldPos
        }
        const labelNode = this.topCurrency?.goldLabel?.node
        return labelNode ?? null
    }

    /** 自家农场收割后清空土地，避免收割动画结束后又显示成熟作物 */
    private clearLandAfterOwnHarvest(land: FarmLand) {
        this.unscheduleAllCallbacks()
        this.land_info.state = Constant.land_state.empty
        this.land_info.food_id = 0
        this.land_info.can_steal = 0
        this.land_info.begin_time = 0
        this.land_info.end_time = 0
        land.onPickUp(this.pick_info)
    }

    /** 收割完成：收起镰刀/种子等，等排行榜侧栏加载完毕后再推进引导（避免 TOP 未就绪） */
    private onAfterPickUp() {
        this.selectNode.active = false
        this.seedNode.active = false
        this.pickNode.active = false
        this.pickUpIcon.active = false
        if (this.oneKeyGetBtn) {
            this.oneKeyGetBtn.active = false
        }
        oops.ui.showUI(UIDef.FarmRank, null, () => {
            oops.message.dispatchEvent(InterEvt.pick_up_success)
        })
    }

    /** 引导点击排行榜入口：滑出排行榜面板 */
    private onOpenRankPanel() {
        const openRank = () => {
            oops.ui.getUI<FarmRankView>(UIDef.FarmRank)?.tryOpenPanel(true)
        }
        if (oops.ui.getUI(UIDef.FarmRank) != null) {
            openRank()
            return
        }
        oops.ui.showUI(UIDef.FarmRank, null, openRank)
    }

    /** 引导点击排行榜玩家：收起侧栏，第一块地恢复为成熟麦子可偷 */
    private onClickRankPlayerInGuide() {
        oops.ui.getUI<FarmRankView>(UIDef.FarmRank)?.onClickExit()
        this.restoreFirstLandStealable()
    }

    /** 模拟进入他人农场：第一块地成熟且可偷（仅改本地 land_info，不动 FarmModel） */
    private restoreFirstLandStealable() {
        const land = this.lands[0]
        if (land == null) {
            return
        }
        const now = oops.timer.getServerTime()
        this.land_info.state = Constant.land_state.mature
        this.land_info.food_id = 1048
        this.land_info.pre_food_id = 1048
        this.land_info.can_steal = 1
        this.land_info.begin_time = now - 100
        this.land_info.end_time = now - 1

        this.guideVisitOtherFarm = true
        // 引导模拟访客农场，成熟气泡需显示可偷图标（farm_main3）
        FarmModel.inst.is_my_farm = false

        land.updateLandInfo(this.land_info)
        this.selectNode.active = true
        this.selectNode.position = land.node.position
        this.pickNode.active = false
        this.pickUpIcon.active = false
        this.updateGuideOneKeyStealBtn()
        this.updateGuideVisitUI()
    }

    /** 拜访他人农场时显示被访玩家信息面板（与 FarmView.updateFarmUI 一致） */
    private updateGuideVisitUI() {
        if (this.playerInfo != null) {
            this.playerInfo.active = this.guideVisitOtherFarm
        }
    }

    /** 他人农场引导：根据可偷地块显示/隐藏一键偷取按钮 */
    private updateGuideOneKeyStealBtn() {
        if (!this.oneKeyGetBtn) {
            return
        }
        let canSteal = false
        for (let i = 0; i < this.lands.length - 1; i++) {
            const info = this.lands[i]?.land_info
            if (info?.state === Constant.land_state.mature && info.can_steal === 1) {
                canSteal = true
                break
            }
        }
        this.oneKeyGetBtn.active = canSteal
    }

    /** 引导一键偷取（与 FarmView.onClickOneKeyGet 表现一致，本地模拟） */
    onClickOneKeyGet() {
        if (!this.guideVisitOtherFarm) {
            return
        }
        this.performGuideOneKeySteal()
        oops.message.dispatchEvent(InterEvt.guide_steal_success)
    }

    /** 本地遍历可偷土地，执行偷取表现并播贝壳动画 */
    private performGuideOneKeySteal() {
        let firstLand: FarmLand = null
        for (let i = 0; i < this.lands.length - 1; i++) {
            const land = this.lands[i]
            const info = land?.land_info
            if (info?.state === Constant.land_state.mature && info.can_steal === 1) {
                if (firstLand == null) {
                    firstLand = land
                }
                info.can_steal = 0
                land.onStealAll({ land_info: info })
            }
        }
        if (firstLand != null) {
            this.pick_info.add_gold = GUIDE_STEAL_GOLD
            firstLand.playShellAnim(GUIDE_STEAL_GOLD, true)
        }
        this.oneKeyGetBtn.active = false
        this.selectNode.active = false
        this.onAfterStealShowHomeBtn()
    }

    /** 偷取完成后显示回家按钮，供最后一步引导高亮 */
    private onAfterStealShowHomeBtn() {
        if (this.homeBtn) {
            this.homeBtn.active = true
        }
    }

    /** 引导开垦第二块地：换贴图、定位 openNode、显示开垦价格 */
    private onOpenLand(args: any) {
        oops.res.loadSpriteFrame(this.lands[0].landSprite, "texture/farmLand", "landtype1", Constant.bundle_type.Farm)
        let land = this.lands[1]
        let landPos = land.node.position
        let pos = v3(landPos.x, landPos.y, landPos.z)
        pos.y += 120
        this.openNode.position = pos

        let land_open_cfg = oops.config.getLandOpenCfg(2)
        if (land_open_cfg != null) {
            this.openCostLbl.string = `${oops.config.game.currency}${FormatUtil.convertGold(land_open_cfg.reclamation_score)} Open`
        }
    }

    /** 引导点击第一块地：显示选中框与种子区 */
    private onClickLand1(args: any) {
        this.selectNode.active = true
        this.seedNode.active = true
    }

    /** 引导点击第二块地：显示选中框与收割区 */
    private onClickLand2(args: any) {
        this.selectNode.active = true
        this.seedNode.active = false
        this.pickNode.active = true
    }

    /** 引导偷取：收起种子/镰刀，显示一键偷取并执行本地偷取 */
    private onClickLandSteal() {
        this.seedNode.active = false
        this.pickNode.active = false
        this.pickUpIcon.active = false
        this.updateGuideOneKeyStealBtn()
        this.performGuideOneKeySteal()
    }

    /** 当前拖拽种子命中的土地（避免同一帧重复触发播种） */
    private cur_seed_hit_land

    /** 收起拖拽种子图标，避免引导切步或触摸中断后残留 */
    private resetSeedDrag() {
        if (this.seedIcon?.node) {
            this.seedIcon.node.active = false
        }
        this.cur_seed_hit_land = null
    }

    private onSeedTouchStart(item: SeedItem, e: EventTouch) {
        if (this.isSow) {
            return
        }
        this.seedIcon.node.active = true
        let start_pos = e.getUIStartLocation()
        this.seedIcon.node.worldPosition = v3(start_pos.x, start_pos.y, 0)
        oops.res.loadSpriteFrame(this.seedIcon, "texture/farmSeed", "farm_seed_" + item.seed_id, Constant.bundle_type.Farm)
        this.cur_seed_hit_land = null
    }

    private onSeedTouchMove(item: SeedItem, worldPos: Vec3, e: EventTouch) {
        if (this.isSow) {
            return
        }
        const delta = e.getUIDelta()
        const scale = this.landRoot.scale
        delta.x /= scale.x
        delta.y /= scale.y
        let pos = this.seedIcon.node.position
        let to_pos = v3(pos.x + delta.x, pos.y + delta.y, 0)
        this.seedIcon.node.position = to_pos
        let event_ui_pos = e.getUILocation()
        // 引导只操作第一块地，故遍历 lands.length - 1
        for (let i = 0; i < this.lands.length - 1; i++) {
            let land = this.lands[i]
            if (this.cur_seed_hit_land != land && land.isHitLand(event_ui_pos)) {
                this.selectNode.active = true
                this.selectNode.position = land.node.position
                this.cur_seed_hit_land = land
                if (!this.isSow && i == 0) {
                    this.isSow = true
                    this.land_info.begin_time = oops.timer.getServerTime()
                    // 3 秒后本地切成熟，触发 plant_mature 推进引导
                    this.land_info.end_time = this.land_info.begin_time + 3
                    land.updateLandInfo(this.land_info)
                    oops.res.loadSpriteFrame(land.plantSprite, "texture/farmFood", "food_start", Constant.bundle_type.Farm)
                    this.plantCDTips.updateLandInfo(land)
                    this.resetSeedDrag()
                    oops.message.dispatchEvent(InterEvt.sow_seed_success)
                    this.scheduleOnce(() => {
                        this.land_info.state = Constant.land_state.mature
                        oops.message.dispatchEvent(InterEvt.plant_mature)
                    }, 3.3)
                }
                break
            }
        }
    }

    private onSeedTouchEnd(item: SeedItem, e: EventTouch) {
        this.resetSeedDrag()
    }

    /** 当前拖拽镰刀命中的土地 */
    private cur_pick_hit_land

    private _onPickUpTouchBegan(event?: EventTouch): void {
        this.pickUpIcon.active = true
        let start_pos = event.getUIStartLocation()
        this.pickUpIcon.worldPosition = v3(start_pos.x, start_pos.y, 0)
        this.cur_pick_hit_land = null
    }

    private _onPickUpTouchMove(event?: EventTouch): void {
        const delta = event.getUIDelta()
        const scale = this.landRoot.scale
        delta.x /= scale.x
        delta.y /= scale.y
        let pos = this.pickUpIcon.position
        let to_pos = v3(pos.x + delta.x, pos.y + delta.y, 0)
        this.pickUpIcon.position = to_pos
        let event_ui_pos = event.getUILocation()
        for (let i = 0; i < this.lands.length - 1; i++) {
            let land = this.lands[i]
            if (this.cur_pick_hit_land != land && land.isHitLand(event_ui_pos)) {
                this.selectNode.active = true
                this.selectNode.position = land.node.position
                this.cur_pick_hit_land = land
                // 他人农场阶段镰刀只跟手，不触发收割
                if (this.guideVisitOtherFarm) {
                    break
                }
                if (land.land_info != null && land.land_info.state == Constant.land_state.mature) {
                    this.clearLandAfterOwnHarvest(land)
                    this.onAfterPickUp()
                }
                break
            }
        }
    }

    private _onPickUpTouchEnded(event?: EventTouch): void {
        this.pickUpIcon.active = false
        this.cur_pick_hit_land = null
    }

    private _onPickUpTouchCancel(event?: EventTouch): void {
        this.pickUpIcon.active = false
        this.cur_pick_hit_land = null
    }
}

