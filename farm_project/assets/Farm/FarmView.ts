import { _decorator, Label, Mask, Node, Sprite, Toggle, v3, Vec2 } from 'cc';
import { DEBUG } from 'cc/env';
import { TopCurrency } from "db://assets/Farm/TopCurrency";
import { BasePanel, CommonHelper, Constant, FarmModel, FormatUtil, oops, UIDef } from "db://assets/GameFrame";
import { FarmFertilizer } from './FarmFertilizer';
import { FarmLand } from './FarmLand';
import { applyFarmlandPositions, collectFarmlandsFromParent, FARM_LAND_SLOT_COUNT } from './FarmLandLayout';
import { canPickupMatureLand } from './FarmPickupUtil';
import { FarmMapScroll } from './FarmMapScroll';
import { FarmViewActions } from './FarmViewActions';
import { FarmViewDrag } from './FarmViewDrag';
import { FarmViewNetwork } from './FarmViewNetwork';
import { FarmViewSideUI } from './FarmViewSideUI';
import { IFarmViewActionsHost } from './IFarmViewActionsHost';
import { IFarmViewDragHost } from './IFarmViewDragHost';
import { IFarmViewNetworkHost } from './IFarmViewNetworkHost';
import { IFarmViewSideUIHost } from './IFarmViewSideUIHost';
import { PlantCDTips } from './PlantCDTips';
import { PlantTipsComp } from './PlantTipsComp';
import { SeedNode } from './SeedNode';
const { ccclass, property } = _decorator;

/**
 * 农场主面板（prefab 唯一 @ccclass）。
 *
 * 职责分区：
 * - 本文件：土地点击、农场切换、一键收割、Bridge 宿主
 * - FarmViewNetwork：网络/生命周期回调
 * - FarmViewSideUI：延迟侧栏（广播/邀请/排行榜）
 * - FarmViewActions：按钮/Toggle（prefab 仍绑定本类 onClick*）
 * - FarmViewDrag：种子+镰刀拖拽、resetDragState
 *
 * 生命周期：onCreated 构造 Bridge → onInitEvent 注册事件 → onShow 初始化表现
 */
@ccclass('FarmView')
export class FarmView extends BasePanel implements IFarmViewNetworkHost, IFarmViewSideUIHost, IFarmViewActionsHost, IFarmViewDragHost {

    /* ================================================================
     * prefab 绑定（@property）
     * ================================================================ */
    /** 农场地图根节点（缩放/拖拽的容器） */
    @property(Node)
    landRoot: Node
    /** 土地节点父容器 */
    @property(Node)
    landParent: Node
    /** 当前场景中所有土地组件列表 */
    @property({ type: [FarmLand] })
    lands: FarmLand[] = []
    /** 开垦/升级提示节点（未开垦土地入口区域） */
    @property({ type: Node })
    openNode: Node
    /** 开垦/升级消耗显示文本 */
    @property({ type: Label })
    openCostLbl: Label
    /** 选中高亮（点击土地时的选中框） */
    @property(Node)
    selectNode: Node
    /** 全地图特效层（GetShell、SeedlingAnimItem 等） */
    @property(Node)
    aniNode: Node
    /** 土地提示（倒计时/成熟提示） */
    @property({ type: PlantTipsComp, })
    plantTips: PlantTipsComp
    /** 收割镰刀图标（跟随手指移动） */
    @property(Node)
    pickUpIcon: Node
    /** 收割操作 UI（显示镰刀/可收割状态） */
    @property(Node)
    pickUpUI: Node
    /** 收割镰刀 Sprite（用于拖拽收割交互） */
    @property(Sprite)
    pickUpSpr: Sprite
    /** 成熟倒计时提示组件 */
    @property(PlantCDTips)
    plantCDTips: PlantCDTips
    /** 金币飞动结束位置 */
    @property(Node)
    goldPos: Node
    /** 拖拽种子时的起始位置/挂点 */
    @property(Node)
    seedPos: Node
    /** 拖拽中的种子图标 Sprite */
    @property(Sprite)
    seedIcon: Sprite
    /** 一键获取按钮（自己农场=收割；他人农场=偷取） */
    @property(Node)
    oneKeyGetBtn: Node
    /** 一键偷取剩余次数（steal_count 节点上的 Label） */
    @property(Label)
    stealCountLbl: Label
    /** 底部种子栏 */
    @property(SeedNode)
    seedNode: SeedNode
    /** 土地商店/卖地入口按钮 */
    @property(Node)
    landShopBtn: Node
    /** 施肥按钮 */
    @property(Node)
    fertilizerBtn: Node
    /** 回到自己农场按钮（拜访他人时显示） */
    @property(Node)
    homeBtn: Node
    /** 按钮组 1（仅自己农场显示） */
    @property(Node)
    btnList1: Node
    /** 按钮组 2（仅自己农场显示） */
    @property(Node)
    btnList2: Node
    /** 按钮组 3（仅自己农场显示） */
    @property(Node)
    btnList3: Node
    /** 被拜访玩家信息面板（仅他人农场显示） */
    @property(Node)
    playerInfo: Node
    /** 顶部货币/等级信息栏 */
    @property(TopCurrency)
    topCurrency: TopCurrency
    /** 地图滚动遮罩（限制显示区域） */
    @property(Mask)
    scrollMask: Mask
    /** 声音开关 Toggle */
    @property(Toggle)
    soundToggle: Toggle = null!;
    /** 语言开关 Toggle */
    @property(Toggle)
    languageToggle: Toggle = null!;

    /* ================================================================
     * 运行时状态（部分字段由 Bridge 读写，勿随意改可见性）
     * ================================================================ */
    private landTypeToSeedList: Map<number, number[]> = new Map()
    /** 土地等级 -> (seedId -> true)，播种拖拽校验用 */
    private landTypeToSeedDic: Map<number, Map<number, boolean>> | null = null
    /** 收割/偷取请求去重（Network / Drag / 点击收割共用） */
    req_pick_up_map = new Map<number, number>
    /** 播种请求去重（Network / Drag 共用） */
    req_seed_map = new Map<number, number>
    /** 一键收割/偷取请求进行中，期间禁止播种避免回包乱序 */
    private is_pick_all_pending = false
    /** 土地升级请求锁（Network / Actions 读写） */
    is_req_upgrad_land = false
    /** 弹出种子栏时选中的土地（Network / Drag 读写） */
    last_selected_land: FarmLand | null = null

    /* ================================================================
     * Bridge 模块（onCreated 构造，见下方生命周期）
     * ================================================================ */
    private _sideUI: FarmViewSideUI;
    private _actions: FarmViewActions;
    private _drag: FarmViewDrag;
    private _network: FarmViewNetwork;

    /** initLandConfig 注册 30 块地共用，避免 forEach 内 bind(this) 重复创建 60 个函数 */
    private readonly _boundOnClickLand = (land: FarmLand) => this.onClickLand(land);
    private readonly _boundOnPickUpCallBack = (land: FarmLand) => this.onPickUpCallBack(land);

    /* ================================================================
     * 生命周期
     * ================================================================ */

    /** 构造 Bridge；须在 onInitEvent / onShow 之前完成 */
    protected onCreated(_args?: any): void {
        this._sideUI = new FarmViewSideUI(this);
        this._actions = new FarmViewActions(this);
        this._drag = new FarmViewDrag(this);
        this._network = new FarmViewNetwork(this);
    }

    /** 注册 BasePanel 语言事件 + Network 监听 */
    protected onInitEvent(): void {
        super.onInitEvent();
        this._network.register();
    }

    protected onShow(args?: any): void {
        this.initSoundAndLanguage()
        this.initLandConfig()
        //须在宿主 initLandConfig() 之后调用 
        this._drag.initOnShow()
        this.initOneKeyGetBtnConfig()
        // 进入先隐藏操作按钮，避免引导 Panel 异步加载前误点（老号在 checkGuide 中恢复）
        this.hideActionButtonsImmediately()
        this.checkGuide()
    }

    protected onDispose(): void {
        this._drag?.dispose()
        this._sideUI?.dispose()
        super.onDispose()
        oops.res.releaseSpriteFrameCache(Constant.bundle_type.Farm)
    }

    /* ================================================================
     * Bridge 宿主方法（供 Network / SideUI / Actions / Drag 调用）
     * ================================================================ */

    isOneKeyGetBlocked(): boolean {
        return this.req_pick_up_map.size > 0 || this.is_pick_all_pending;
    }

    beginOneKeyGetPending(): void {
        this.is_pick_all_pending = true;
    }

    isPickAllPending(): boolean {
        return this.is_pick_all_pending;
    }

    onRecharge(): void {
        this._actions.onClickRecharge();
    }

    getLandTypeToSeedList(): Map<number, number[]> {
        return this.landTypeToSeedList;
    }

    getLandTypeToSeedDic(): Map<number, Map<number, boolean>> | null {
        return this.landTypeToSeedDic;
    }

    /** Network / 前后台 / 重连时清理拖拽 UI */
    resetDragState() {
        this._drag.resetDragState();
    }

    /* ================================================================
     * 首屏初始化
     * ================================================================ */

    private initSoundAndLanguage() {
        if (this.languageToggle) {
            if (DEBUG) {
                this.languageToggle.isChecked = oops.language.current == "en"
            }
            this.languageToggle.node.active = DEBUG
        }
        if (this.soundToggle) {
            this.soundToggle.isChecked = oops.audio.switchMusic
        }

        //农场背景音乐
        oops.audio.playerMusicLoop("audios/BGM1", Constant.bundle_type.Farm)
    }

    private checkGuide() {
        if (oops.login.isGuideStep(1)) {
            if (!oops.ui.isShowing(UIDef.FarmGuide)) {
                oops.ui.showUI(UIDef.FarmGuide)
            }
        } else {
            this.enterMyFarm()
            this.scheduleFarmExtraUI()
        }
    }

    /* ================================================================
     * 侧栏 UI 委托（→ FarmViewSideUI）
     * ================================================================ */

    /** 任务跳转等：农场团队邀请面板未展开时自动打开 */
    public tryOpenInvitePanel() {
        this._sideUI.tryOpenInvitePanel();
    }

    /** 任务跳转等：排行榜侧栏未展开时自动打开 */
    public tryOpenRankPanel() {
        this._sideUI.tryOpenRankPanel();
    }

    /** 首帧渲染完成后延迟加载广播/排行榜，避免阻塞农场首屏 */
    scheduleFarmExtraUI() {
        this._sideUI.scheduleFarmExtraUI();
    }

    /** 任务跳转等需立即展示侧栏/广播时调用 */
    public ensureFarmExtraUI(onReady?: () => void) {
        this._sideUI.ensureFarmExtraUI(onReady);
    }

    /* ================================================================
     * 农场切换与 UI 显隐（is_my_farm 分支核心）
     * ================================================================ */
    hideActionButtonsImmediately() {
        this.btnList1.active = false
        this.btnList2.active = false
        this.btnList3.active = false
        this.selectNode.active = false
        this.pickUpUI.active = false
        this.pickUpIcon.active = false
        this.seedIcon.node.active = false
        this.oneKeyGetBtn.active = false
        this.openNode.active = false
        this.homeBtn.active = false
        this.playerInfo.active = false
        this.seedNode?.hide()
        this.plantTips.hideTips()
        this.plantCDTips.hideTips()
    }

    enterMyFarm() {
        // 本地先同步当前农场归属，避免等待 push_farm_info 回包期间读到旧值
        FarmModel.inst.cur_uid = oops.login.user_info.uid
        FarmModel.inst.is_my_farm = true
        FarmModel.inst.setStealLeftQuota(null)
        this.plantTips.hideTips()
        this.topCurrency?.refreshMyInfo()
        this._sideUI.retryInviteSelfHead()
        this.updateOpenNode(FarmModel.inst.my_lands)
        this.updateLandInfo(FarmModel.inst.my_lands)
        this.updatePlantCountDown()
        this.updateFarmUI()
        this.updateOneKeyGetBtn()
    }

    //进入其他人的农场（Network push_farm_info 触发）
    enterOtherFarm(data: any) {
        // 本地先同步当前农场归属，避免等待 push_farm_info 回包期间读到旧值
        FarmModel.inst.cur_uid = data.uid
        FarmModel.inst.is_my_farm = false
        this.plantTips.hideTips()
        this.openNode.active = false
        this.topCurrency?.showPlayerInfo(FarmModel.inst.visit_bio)
        this.updateLandInfo(data.land)
        this.updatePlantCountDown()
        this.updateFarmUI()
        this.updateOneKeyGetBtn()
    }

    /** 自己/他人农场 UI 显隐；拜访他人时同步侧栏邀请入口 */
    private updateFarmUI() {
        // 切换农场时收起跟随手指的拖拽图标（侧栏/排行在 FarmView 外，多指打断可能收不到）
        this.resetDragState()
        this.homeBtn.active = !FarmModel.inst.is_my_farm
        this.btnList1.active = FarmModel.inst.is_my_farm
        this.btnList2.active = FarmModel.inst.is_my_farm
        this.btnList3.active = FarmModel.inst.is_my_farm
        this.landShopBtn.active = FarmModel.inst.is_my_farm && oops.login.user_info.can_sell_land
        this.playerInfo.active = !FarmModel.inst.is_my_farm
        this.seedNode?.hide()
        this.selectNode.active = false
        this.pickUpUI.active = false
        this._sideUI.updateExtraSidePanels();
    }

    //当前土地开坑的信息
    updateOpenNode(land_infos) {
        let cur_open_id = FarmModel.inst.getOpenLandId(land_infos)
        if (cur_open_id <= 0) {
            this.openNode.active = false
        } else {
            this.openNode.active = true
            let land = this.lands[cur_open_id - 1]
            let landPos = land.node.position
            let pos = v3(landPos.x, landPos.y, landPos.z)
            pos.y += 120
            this.openNode.position = pos
            let land_open_cfg = oops.config.getLandOpenCfg(cur_open_id)
            if (land_open_cfg != null) {
                //加上货币符号
                this.openCostLbl.string = `${oops.config.game.currency}${FormatUtil.convertGold(land_open_cfg.reclamation_score)} Open`
            } else {
                oops.log.logView(`land open id not exist ${cur_open_id}`)
            }
        }
    }

    //未成熟作物时间少于1小时的需要显示闹钟
    updatePlantCountDown() {
        if (FarmModel.inst.is_my_farm) {
            let min_land
            let min_left_t
            let server_time = oops.timer.getServerTime()
            for (let i = 0; i < this.lands.length; i++) {
                let land = this.lands[i]
                let land_info = land.land_info
                if (land_info == null) {
                    console.error(`land_info is null`)
                }
                if (land_info.state == Constant.land_state.gowup) {
                    let left_t = land_info.end_time - server_time
                    if (left_t > 0) {
                        if (min_left_t == null) {
                            min_left_t = left_t
                            min_land = land
                        } else if (min_left_t > left_t) {
                            min_left_t = left_t
                            min_land = land
                        }
                    }
                }
            }
            if (min_land != null && min_left_t <= 3600) {
                this.plantCDTips.updateLandInfo(min_land)
            } else {
                this.plantCDTips.hideTips()
            }
        } else {
            this.plantCDTips.hideTips()
        }
    }

    /* ================================================================
     * 土地逻辑（点击、同步、选中框；拖拽在 FarmViewDrag）
     * ================================================================ */

    private initLandConfig() {
        //生成土地类型到种子列表的映射
        this.generateLandTypeToSeedList()
        //应用土地位置
        if (this.landParent != null && this.landParent.isValid) {
            applyFarmlandPositions(this.landParent)
            const collected = collectFarmlandsFromParent(this.landParent)
            if (collected.length > 0) {
                this.lands = collected
            }
        }
        if (this.lands.length !== FARM_LAND_SLOT_COUNT) {
            console.warn(`FarmView: lands count ${this.lands.length}, expected ${FARM_LAND_SLOT_COUNT}`)
        }
        this.lands.forEach(land => {
            land.initLand(this._boundOnClickLand, this._boundOnPickUpCallBack, this.aniNode)
        })
        let land_map = new Map()
        for (let i = 0; i < this.lands.length; i++) {
            if (land_map.get(this.lands[i])) {
                console.error(`sanme land ${i}, ${land_map.get(this.lands[i])}`)
                break
            } else {
                land_map.set(this.lands[i], i)
            }
        }
    }

    /** push_farm_seed_visibility 后刷新种子可见性与卖地按钮 */
    refreshSeedVisibilityAfterPush() {
        this.generateLandTypeToSeedList();
        this.seedNode?.onVisibilityConfigChanged(this.landTypeToSeedList);
        this.landShopBtn.active = FarmModel.inst.is_my_farm && oops.login.user_info.can_sell_land;
    }

    /**
     * WS 重连：清理断线期间可能残留的请求锁（回包丢失时不会自动 unlock）。
     */
    clearReconnectLocks() {
        this.req_seed_map.clear();
        this.req_pick_up_map.clear();
        this.clearPickAllPending();
    }

    /** 自己农场重连后刷新种子列表（login 已更新 user_info，需重建可见种子配置） */
    refreshSeedPanelAfterReconnect() {
        this.refreshSeedVisibilityAfterPush();
        if (this.last_selected_land == null) {
            return;
        }
        const land_info = this.getSyncLandInfo(this.last_selected_land);
        if (land_info?.state !== Constant.land_state.empty) {
            return;
        }
        // 重连时 seedNode 可能仍显示（enterMyFarm 尚未执行），须强制重建列表
        this.seedNode?.show(land_info.level);
    }

    getFertilizerComponent(): FarmFertilizer {
        return this.fertilizerBtn.getComponent(FarmFertilizer);
    }

    /*
    生成土地类型到种子列表的映射
    参数:
    show_inflate_seed: 膨胀种子显示状态
    1.根据farm_land_config.json里面的id字段，生成land_type_to_seed_list的key值
    2.帮我根据farm_seed_config.json里面的need_land字段，生成land_type_to_seed_list的value值
    3.要满足 can_buy 和 enabled 为1的种子 并且 (need_land 小于等于 id )的值才加进value的数组
    4.user_info里的show_inflate_seed字段为0时prop_type为1的种子不能加进value的数组
    */
    private generateLandTypeToSeedList() {
        let farm_land_config = oops.config.farm_land_config.config
        let farm_seed_config = oops.config.seed_config.config
        let show_inflate_seed = oops.login.user_info.show_inflate_seed
        for (let i = 0; i < farm_land_config.length; i++) {
            let land = farm_land_config[i]
            this.landTypeToSeedList.set(land.id, [])
            for (let i = 0; i < farm_seed_config.length; i++) {
                let seed = farm_seed_config[i]
                if (seed.can_buy == 1 && seed.enabled == 1 && seed.need_land <= land.id) {
                    if (show_inflate_seed == 0 && seed.prop_type == 1) {
                        continue
                    }
                    this.landTypeToSeedList.get(land.id).push(seed.id)
                }
            }
        }

        this.landTypeToSeedDic = new Map()
        for (let i = 1; i <= farm_land_config.length; i++) {
            const list = this.landTypeToSeedList.get(i)
            const dic = new Map<number, boolean>()
            if (list != null) {
                for (let j = 0; j < list.length; j++) {
                    dic.set(list[j], true)
                }
            }
            this.landTypeToSeedDic.set(i, dic)
        }
    }

    //单个土地点击回调
    private onClickLand(land: FarmLand) {
        this.resetDragState()
        if (!FarmModel.inst.is_my_farm) {
            this.showSelectOnLand(land)
            if (land.land_info.state == Constant.land_state.gowup) {
                //显示成熟倒计时
                this.plantTips.updateLandInfo(land)
            } else {
                this.plantTips.hideTips()
            }
            this.pickUpUI.active = true
            this.updateOneKeyGetBtn()
            return
        }
        this.selectNode.active = false
        this.pickUpUI.active = false
        this.plantTips.hideTips()
        const land_info = this.getSyncLandInfo(land)
        if (land_info == null || land_info.state == Constant.land_state.unopen) {
            this.seedNode?.hide()
            this.updateOneKeyGetBtn()
            return
        }
        this.last_selected_land = land
        this.showSelectOnLand(land)
        if (land_info.state == Constant.land_state.empty) {
            this.seedNode?.show(land_info.level)
        } else if (land_info.state == Constant.land_state.mature) {
            this.seedNode?.hide()
            //显示收割镰刀
            this.pickUpUI.active = true
        } else {
            this.seedNode?.hide()
            //显示成熟倒计时
            this.plantTips.updateLandInfo(land)
        }
        this.updateOneKeyGetBtn()
    }

    //单个土地收取点击回调
    private onPickUpCallBack(land: FarmLand) {
        if (land == null || land.land_info == null) {
            return
        }
        if (!canPickupMatureLand(land)) {
            return
        }

        const land_id = land.land_info.id
        if (land_id == null) {
            return
        }
        // 防止重复请求（与拖镰刀复用同一把锁）
        if (this.req_pick_up_map.get(land_id) != null) {
            return
        }

        // 点击收割时也同步选中表现，避免“点了没反馈”的感觉
        this.showSelectOnLand(land)
        this.plantTips.hideTips()
        // 立即收起成熟提示并停止飘动动画，避免 Animation 停在中间帧导致下次成熟不重播
        land.hideMatureUI()

        this.req_pick_up_map.set(land_id, land_id)
        FarmModel.inst.reqFarmPick(FarmModel.inst.cur_uid, land_id)
    }

    //更新土地信息
    updateLandInfo(land_infos) {
        for (let i = 0; i < land_infos.length; i++) {
            let info = land_infos[i]
            let land = this.lands[info.id - 1]
            if (land != null) {
                land.updateLandInfo(info)
            } else {
                oops.log.logView(`updateLandInfo land is null ${JSON.stringify(info)}`)
            }
        }
    }

    /** 以 FarmModel.my_lands 为准同步地块数据，避免场景 land_info 与服务器不一致 */
    getSyncLandInfo(land: FarmLand): any {
        const cached = land.land_info
        const landId = cached?.id ?? (this.lands.indexOf(land) + 1)
        if (landId <= 0) {
            return cached
        }
        const myLands = FarmModel.inst.my_lands
        if (myLands == null) {
            return cached
        }
        for (let i = 0; i < myLands.length; i++) {
            if (myLands[i].id === landId) {
                if (cached !== myLands[i]) {
                    land.land_info = myLands[i]
                }
                return myLands[i]
            }
        }
        return cached
    }

    /** 选中框挂在当前地块下：bg 之上、plant 之下 */
    showSelectOnLand(land: FarmLand) {
        if (this.selectNode == null || !this.selectNode.isValid || land == null || !land.node.isValid) {
            return
        }
        const plantNode = land.plant
        if (plantNode == null || !plantNode.isValid) {
            return
        }
        this.selectNode.active = true
        // select 已是地块子节点时，plant 的 siblingIndex 含 select 占位；
        // 直接 setSiblingIndex(plantIndex) 会把 select 插到 plant 上方，需先摘除再插回 plant 原位。
        if (this.selectNode.parent === land.node) {
            this.selectNode.removeFromParent()
        }
        const plantIndex = plantNode.getSiblingIndex()
        this.selectNode.setParent(land.node, false)
        this.selectNode.setPosition(0, 0, 0)
        this.selectNode.setSiblingIndex(plantIndex)
    }

    /** 金币飘字飞行终点：优先 goldPos，否则顶部金币数字节点 */
    resolveGoldFlyTarget(): Node | null {
        if (this.goldPos != null) {
            return this.goldPos
        }
        const labelNode = this.topCurrency?.goldLabel?.node
        return labelNode ?? null
    }

    /* ================================================================
     * 一键收割/偷取（dealFarmPickOrStealAll 由 Network 回调）
     * ================================================================ */

    private initOneKeyGetBtnConfig() {
        this.oneKeyGetBtn.active = false
        this.stealCountLbl.node.active = false
        // 点击土地以外区域：决定是否显示“一键获取”
        const mapScroll = this.node.getComponentInChildren(FarmMapScroll)
        if (mapScroll) {
            mapScroll.onTapBlank = this.onMapTapBlank.bind(this)
        }
    }

    //地图点击回调（UI坐标），用于判断是否点到土地外
    private onMapTapBlank(uiPos: Vec2) {
        // 点到任何土地都不算“空白”
        let is_hit_land = false
        for (let i = 0; i < this.lands.length; i++) {
            const land = this.lands[i]
            if (land && land.isHitLand(uiPos)) {
                is_hit_land = true
                break
            }
        }
        // oops.log.logView("onMapTapBlank is_hit_land: " + is_hit_land)
        if (!is_hit_land) {
            this.resetDragState()
            this.seedNode?.hide()
            this.pickUpUI.active = false
            this.plantTips.hideTips()
            this.selectNode.active = false
        }
        this.updateOneKeyGetBtn()
    }

    //统一管理“一键获取”按钮显示逻辑
    public updateOneKeyGetBtn() {
        if (!this.oneKeyGetBtn) return

        //他人农场
        if (!FarmModel.inst.is_my_farm) {
            this.oneKeyGetBtn.active = this.isCanPickupOtherPlayer() && !this.pickUpUI.active
            this.updateStealCountUI()
            return
        }

        //自己农场
        let hasMature = false
        if (!this.pickUpUI.active && !this.seedNode?.isShowing) {
            for (let i = 0; i < this.lands.length; i++) {
                const info = this.lands[i]?.land_info
                if (info && info.state == Constant.land_state.mature) {
                    hasMature = true
                    break
                }
            }
        }
        this.oneKeyGetBtn.active = hasMature
        this.stealCountLbl.node.active = false
    }

    /** 他人农场且一键偷取按钮可见时，显示剩余偷取次数 */
    updateStealCountUI() {
        if (FarmModel.inst.is_my_farm) {
            this.stealCountLbl.node.active = false
            return
        }
        const show = this.oneKeyGetBtn.active
        this.stealCountLbl.node.active = show
        if (!show || !this.stealCountLbl.node) {
            return
        }
        let quota = FarmModel.inst.steal_left_quota
        if (quota == null && FarmModel.inst.visit_bio?.left_quota != null) {
            quota = Number(FarmModel.inst.visit_bio.left_quota)
            FarmModel.inst.setStealLeftQuota(quota)
        }
        if (quota != null) {
            this.stealCountLbl.string = String(quota)
        }
    }

    //是否能收割其他玩家（有成熟作物且等级足够）
    public isCanPickupOtherPlayer() {
        let is_can_pickup = false
        for (let i = 0; i < this.lands.length; i++) {
            const info = this.lands[i]?.land_info
            if (info && info.state == Constant.land_state.mature && info.can_steal == 1) {
                let seed_cfg = oops.config.getSeedCfg(info.food_id)
                if (seed_cfg != null && seed_cfg.need_level <= oops.login.user_info.farm_level) {
                    is_can_pickup = true
                    break
                }
            }
        }
        return is_can_pickup
    }

    //一键收割/偷取全部成熟作物
    dealFarmPickOrStealAll(args: any, isStealAll: boolean) {
        if (!oops.net.checkErrorCodeOK(args?.error_code)) {
            this.clearPickAllPending()
            // 失败：解锁所有 pending，避免“一键获取”按钮被永久锁死
            this.req_pick_up_map.clear()
            this.resetDragState()
            this.updateOneKeyGetBtn()
            return
        }

        const list = args?.land_list || []
        let firstHitLand: FarmLand = null
        for (let j = 0; j < list.length; j++) {
            const land_info = list[j]
            const land_id = land_info?.id
            if (land_id != null) {
                this.req_pick_up_map.delete(land_id)
            }

            // 收割/偷取表现
            for (let i = 0; i < this.lands.length; i++) {
                const land = this.lands[i]
                if (land?.land_info?.id == land_id) {
                    if (firstHitLand == null) {
                        firstHitLand = land
                    }
                    if (isStealAll) {
                        land.onStealAll({ land_info })
                    } else {
                        // 一键收割：播收割动画，动画结束后 updateLandInfo 对齐空地（见 FarmLand.onPickUp）
                        land.onPickUp({ land_info })
                    }
                    break
                }
            }
        }

        // 金币飘字：使用本次回包里第一个命中的地块位置来播一次总金币
        if (firstHitLand != null) {
            firstHitLand.playShellAnim(args.add_gold, true)
        }

        // 兜底：服务端可能返回空列表，但客户端仍有锁；这里确保释放
        if (list.length === 0) {
            this.req_pick_up_map.clear()
        }

        this.updateOneKeyGetBtn()
        // 回包后立即解锁；自己农场允许边播.fade 动画（FarmLand.playHarvestAnim 可被打断对齐空地）
        this.clearPickAllPending()
    }

    private clearPickAllPending() {
        this.is_pick_all_pending = false
    }

    /* ================================================================
     * UI 点击委托（prefab 绑定 FarmView → FarmViewActions）
     * ================================================================ */
    onClickOpen() { this._actions.onClickOpen(); }
    onClickLandUpgrade() { this._actions.onClickLandUpgrade(); }
    onClickLandShop() { this._actions.onClickLandShop(); }
    onClickHome() { this._actions.onClickHome(); }
    onToggleSound(toggle: Toggle) { this._actions.onToggleSound(toggle); }
    onToggleLanguage(toggle: Toggle) { this._actions.onToggleLanguage(toggle); }
    onClickOneKeyGet() { this._actions.onClickOneKeyGet(); }
    onClickFertilizer() { this._actions.onClickFertilizer(); }
    onClickWarehouse() { this._actions.onClickWarehouse(); }
    onClickTask() { this._actions.onClickTask(); }
    onClickUpgrade() { this._actions.onClickUpgrade(); }
    onClickRaiders() { this._actions.onClickRaiders(); }
    onClickCommission() { this._actions.onClickCommission(); }
    onClickHistory() { this._actions.onClickHistory(); }
    onClickReward() { this._actions.onClickReward(); }
    onClickRecharge() { this._actions.onClickRecharge(); }
}