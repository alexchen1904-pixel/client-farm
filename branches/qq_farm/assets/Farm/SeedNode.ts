import { _decorator, Component, EventTouch, find, Label, Layout, Node, NodeEventType, ScrollView, Sprite, Toggle, UITransform, v3, Vec3 } from 'cc';
import { Constant, FormatUtil, oops, SimpleListView } from 'db://assets/GameFrame';
import { SeedItem } from './SeedItem';

const { ccclass, property } = _decorator;

/** 列表项拖拽回调（播种逻辑仍由 FarmView 处理） */
export type SeedItemDragHandlers = {
    onStart: (item: SeedItem, e: EventTouch) => void
    onMove: (item: SeedItem, worldPos: Vec3, e: EventTouch) => void
    onEnd: (item: SeedItem, e: EventTouch) => void
}

@ccclass('SeedNode')
export class SeedNode extends Component {
    @property(Node)
    seedContent: Node
    @property(Node)
    seedItem: Node
    @property(ScrollView)
    seedScrollView: ScrollView
    @property(Node)
    selectNode: Node
    @property(Sprite)
    selectIcon: Sprite
    @property(Label)
    selectCostLabel: Label
    /** 与 OneClickClaim 同节点，用于 selectNode 垂直对齐 */
    @property(Node)
    oneClickClaimNode: Node

    private seed_type = 1
    private currentLandLevel = 0
    private seedListView: SimpleListView | null = null
    private landTypeToSeedList: Map<number, number[]> | null = null
    private dragHandlers: SeedItemDragHandlers | null = null
    private _suppressSeedTypeNotify = false
    private selectedSeedItem: SeedItem | null = null
    private _seedUi: UITransform | null = null
    private _claimUi: UITransform | null = null
    private _contentLayout: Layout | null = null
    /** 延迟布局期间暂不显示 selectNode，避免长屏 Widget 对齐前后位置跳动 */
    private _pendingLayoutReveal = false

    protected onLoad(): void {
        this._seedUi = this.node.getComponent(UITransform)
        this._claimUi = this.oneClickClaimNode.getComponent(UITransform)
        this._contentLayout = this.seedContent.getComponent(Layout)
        this.selectNode.active = false
        this.syncSelectNodeLayout()
        this.bindSelectNodeDrag()
    }

    protected onDestroy(): void {
        this.unbindSelectNodeDrag()
    }

    init(landTypeToSeedList: Map<number, number[]>, dragHandlers: SeedItemDragHandlers) {
        this.landTypeToSeedList = landTypeToSeedList
        this.dragHandlers = dragHandlers
        if (this.seedListView == null) {
            this.seedListView = new SimpleListView()
            this.seedListView.init(this.seedContent, this.seedItem, this.onSeedUpdateData.bind(this))
        }
        this.switchSeedNodeTab()
    }

    get isShowing(): boolean {
        return this.node.active
    }

    show(landLevel: number) {
        this.currentLandLevel = landLevel
        this.node.active = true
        this.switchSeedNodeTab()
        // 勿因「同等级且已显示」跳过重建：重连后 landTypeToSeedList / tab 可能已变
        this.updateListByLandLevel(landLevel, true)
    }

    hide() {
        this.clearSeedItemSelection()
        this.node.active = false
    }

    reloadDatas() {
        const prevSeedId = this.selectedSeedItem?.seed_id
        this.seedListView?.reloadDatas()
        if (prevSeedId != null && this.selectItemBySeedId(prevSeedId)) {
            return
        }
        this.selectFirstItem()
    }

    setScrollEnabled(enabled: boolean) {
        this.seedScrollView.enabled = enabled
    }

    onVisibilityConfigChanged(landTypeToSeedList: Map<number, number[]>) {
        this.landTypeToSeedList = landTypeToSeedList
        this.switchSeedNodeTab()
        if (this.node.active && this.currentLandLevel > 0) {
            this.updateListByLandLevel(this.currentLandLevel, true)
        }
    }

    onClickSeedLeft() {
        this.seedScrollView.scrollToLeft(0.1)
    }

    onClickSeedRight() {
        this.seedScrollView.scrollToRight(0.1)
    }

    onClickSeedType(toggle: Toggle | null, customData: any) {
        if (this._suppressSeedTypeNotify || (toggle != null && !toggle.isChecked)) {
            return
        }
        const index = Number(customData)
        if (index == this.seed_type) {
            return
        }
        this.seed_type = index
        this.updateListByLandLevel(this.currentLandLevel)
    }

    private switchSeedNodeTab() {
        const show_inflate_seed = oops.login.user_info.show_inflate_seed
        const Toggle1 = find('tab/Toggle1', this.node)
        const Toggle2 = find('tab/Toggle2', this.node)
        this._suppressSeedTypeNotify = true
        try {
            if (show_inflate_seed == 0) {
                Toggle1 && (Toggle1.active = false)
                this.seed_type = 2
                const toggle2 = Toggle2?.getComponent(Toggle)
                if (toggle2 != null && !toggle2.isChecked) {
                    toggle2.isChecked = true
                }
            } else {
                Toggle1 && (Toggle1.active = true)
                Toggle2 && (Toggle2.active = true)
            }
        } finally {
            this._suppressSeedTypeNotify = false
        }
    }

    private updateListByLandLevel(landLevel: number, deferLayout = false) {
        if (this.landTypeToSeedList == null || this.seedListView == null) {
            return
        }
        const raw = this.landTypeToSeedList.get(landLevel)
        if (raw == null) {
            this.seedListView.updateListData([])
            this.clearSeedItemSelection()
            return
        }
        const prop_type = this.seed_type == 1 ? 1 : 2
        const seed_list = raw.filter(id => oops.config.getSeedCfg(id)?.prop_type == prop_type)
        if (deferLayout) {
            this._pendingLayoutReveal = true
        }
        this.clearSeedItemSelection()
        this.seedListView.updateListData(seed_list)
        this.selectFirstItem()
        this.refreshListLayout(deferLayout)
    }

    /** 列表滚到最左 + selectNode 与 OneClickClaim 对齐（deferNextFrame：等 Layout / Widget 算完再显示） */
    private refreshListLayout(deferNextFrame: boolean) {
        this._contentLayout?.updateLayout()
        this.seedScrollView.scrollToLeft(0)
        if (!deferNextFrame) {
            this.syncSelectNodeLayout()
            this.revealSelectNodeIfNeeded()
            return
        }
        this._pendingLayoutReveal = true
        this.selectNode.active = false
        this.unschedule(this._deferredRefreshListLayout)
        this.scheduleOnce(this._deferredRefreshListLayout, 0)
    }

    private _deferredRefreshListLayout = () => {
        if (!this.isValid) {
            return
        }
        this._contentLayout?.updateLayout()
        this.seedScrollView.scrollToLeft(0)
        this.syncSelectNodeLayout()
        this._pendingLayoutReveal = false
        this.revealSelectNodeIfNeeded()
    }

    private onSeedUpdateData(index: number, data: any, item: Node) {
        const itemComp = item.getComponent(SeedItem)
        if (itemComp == null || this.dragHandlers == null) {
            return
        }
        this.bindItemDragCallbacks(itemComp)
        itemComp.onUpdateData(index, data)
        itemComp.setSelected(false)
    }

    private bindItemDragCallbacks(itemComp: SeedItem) {
        const handlers = this.dragHandlers
        itemComp.setCallBacks(
            (seedItem, e) => {
                this.selectSeedItem(seedItem)
                handlers.onStart(seedItem, e)
            },
            handlers.onMove,
            handlers.onEnd,
        )
    }

    private selectSeedItem(item: SeedItem) {
        if (item == null) {
            return
        }
        if (this.selectedSeedItem !== item) {
            this.selectedSeedItem?.setSelected(false)
            this.selectedSeedItem = item
        }
        item.setSelected(true)
        this.updateSelectPreview(item.seed_id)
    }

    private selectFirstItem() {
        this.findActiveSeedItem(item => {
            this.selectSeedItem(item)
            return true
        }) ?? this.clearSeedItemSelection()
    }

    private selectItemBySeedId(seedId: number): boolean {
        return this.findActiveSeedItem(item => {
            if (item.seed_id !== seedId) {
                return false
            }
            this.selectSeedItem(item)
            return true
        }) ?? false
    }

    /** 遍历可见列表项，fn 返回 true 时停止 */
    private findActiveSeedItem(fn: (item: SeedItem) => boolean): boolean | null {
        for (let i = 0; i < this.seedContent.children.length; i++) {
            const child = this.seedContent.children[i]
            if (!child.active) {
                continue
            }
            const itemComp = child.getComponent(SeedItem)
            if (itemComp != null && fn(itemComp)) {
                return true
            }
        }
        return null
    }

    private clearSeedItemSelection() {
        this.selectedSeedItem?.setSelected(false)
        this.selectedSeedItem = null
        this.updateSelectPreview(null)
    }

    private updateSelectPreview(seedId: number | null) {
        const visible = seedId != null
        if (!visible) {
            this.selectNode.active = false
            this.selectIcon.node.active = false
            this.selectCostLabel.string = ''
            return
        }
        oops.res.loadSpriteFrame(this.selectIcon, 'texture/farmSeed', 'farm_seed_' + seedId, Constant.bundle_type.Farm)
        const seed_cfg = oops.config.getSeedCfg(seedId)
        this.selectCostLabel.string = seed_cfg != null ? FormatUtil.convertGold(seed_cfg.price) : ''
        if (!this._pendingLayoutReveal) {
            this.revealSelectNodeIfNeeded()
        }
    }

    private revealSelectNodeIfNeeded() {
        if (this.selectedSeedItem == null) {
            return
        }
        this.selectNode.active = true
        this.selectIcon.node.active = true
    }

    private syncSelectNodeLayout() {
        if (this._seedUi == null || this._claimUi == null) {
            return
        }
        const localY = this._seedUi.convertToNodeSpaceAR(
            this._claimUi.convertToWorldSpaceAR(v3(0, 22, 0)),
        ).y
        const pos = this.selectNode.position
        this.selectNode.setPosition(pos.x, localY, pos.z)
    }

    private bindSelectNodeDrag() {
        this.selectNode.on(NodeEventType.TOUCH_START, this._onSelectDragStart, this)
        this.selectNode.on(NodeEventType.TOUCH_MOVE, this._onSelectDragMove, this)
        this.selectNode.on(NodeEventType.TOUCH_END, this._onSelectDragEnd, this)
        this.selectNode.on(NodeEventType.TOUCH_CANCEL, this._onSelectDragEnd, this)
    }

    private unbindSelectNodeDrag() {
        if (!this.selectNode.isValid) {
            return
        }
        this.selectNode.off(NodeEventType.TOUCH_START, this._onSelectDragStart, this)
        this.selectNode.off(NodeEventType.TOUCH_MOVE, this._onSelectDragMove, this)
        this.selectNode.off(NodeEventType.TOUCH_END, this._onSelectDragEnd, this)
        this.selectNode.off(NodeEventType.TOUCH_CANCEL, this._onSelectDragEnd, this)
    }

    private _onSelectDragStart(e: EventTouch) {
        this.dispatchSelectDrag(e, 'start')
    }

    private _onSelectDragMove(e: EventTouch) {
        this.dispatchSelectDrag(e, 'move')
    }

    private _onSelectDragEnd(e: EventTouch) {
        this.dispatchSelectDrag(e, 'end')
    }

    private dispatchSelectDrag(e: EventTouch, phase: 'start' | 'move' | 'end') {
        const item = this.selectedSeedItem
        const handlers = this.dragHandlers
        if (item == null || handlers == null) {
            return
        }
        if (phase === 'start') {
            handlers.onStart(item, e)
        } else if (phase === 'move') {
            handlers.onMove(item, this.selectNode.worldPosition, e)
        } else {
            handlers.onEnd(item, e)
        }
    }
}
