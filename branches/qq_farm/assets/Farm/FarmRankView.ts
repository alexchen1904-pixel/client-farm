import { _decorator, Component, Label, Node, ScrollView, Toggle, ToggleContainer, v3, tween, Tween, UITransform, Vec3 } from 'cc';
import { oops, BasePanel, UIDef, ListView } from "db://assets/GameFrame";
import { SimpleListView } from '../GameFrame/Component/SimpleListView';
import { FarmRankItem } from './FarmRankItem';
import { FarmModel } from '../GameFrame/Models/FarmModel';
import { NetEvt } from '../GameFrame/Event/EventMessage';
import { CommonHelper } from "db://assets/GameFrame/Managers/CommonHelper";
import { FarmFocusItem } from './FarmFocusItem';
import { FarmView } from './FarmView';
const { ccclass, property } = _decorator;

@ccclass('FarmRankView')
export class FarmRankView extends BasePanel {
    @property(Node)
    panelRoot: Node
    @property(ToggleContainer)
    toggleGroup: ToggleContainer
    @property(ScrollView)
    scrollView: ScrollView
    @property(ListView)
    listView: ListView
    @property(Node)
    noData: Node
    @property(Node)
    content: Node
    @property(Node)
    item: Node
    @property(Node)
    outBtn: Node
    @property(Node)
    block: Node
    @property(Node)
    maskNode: Node
    @property(Node)
    CommunityNode: Node
    @property(Node)
    FollowNode: Node

    private rank_list_view: SimpleListView
    private tabIndex = 0
    private is_req: boolean
    private is_req_follow: boolean
    private panelTrans: UITransform
    private isTweening = false
    private panelTransPos: Vec3
    private is_click_refresh: boolean
    protected onShow(args?: any): void {
        this.panelTrans = this.panelRoot.getComponent(UITransform)
        this.panelTransPos = this.panelRoot.position.clone()

        this.rank_list_view = new SimpleListView()
        this.rank_list_view.init(this.content, this.item, this.onItemUpdateData.bind(this))
        this.item.active = false

        this.listView.setUpdateDataFun(this.onFollowItemUpdateData.bind(this));
        this.listView.pullUp(this.onFollowPullUp, this)
        this.resetPanelToClosed()
    }

    private ensurePanelLayout(): boolean {
        if (!this.panelRoot) {
            return false
        }
        if (!this.panelTrans) {
            this.panelTrans = this.panelRoot.getComponent(UITransform)
        }
        if (!this.panelTransPos) {
            this.panelTransPos = this.panelRoot.position.clone()
        }
        return this.panelTrans != null
    }

    private getPanelHiddenPos(): Vec3 {
        return v3(this.panelTransPos.x + this.panelTrans.width, this.panelTransPos.y, this.panelTransPos.z)
    }

    private getPanelShownPos(): Vec3 {
        return v3(this.panelTransPos.x - this.panelTrans.width, this.panelTransPos.y, this.panelTransPos.z)
    }

    /** 重置为收起态：断线/动画中断后面板可能停在半道，导致再次展开位置错乱 */
    private resetPanelToClosed() {
        if (!this.ensurePanelLayout()) {
            return
        }
        Tween.stopAllByTarget(this.panelRoot)
        this.isTweening = false
        this.block.active = false
        this.panelRoot.setPosition(this.getPanelHiddenPos())
        this.panelRoot.active = false
        if (this.outBtn) {
            this.outBtn.active = true
        }
        if (this.maskNode) {
            this.maskNode.active = false
        }
    }

    private handleNetConnect() {
        this.resetPanelToClosed()
    }

    protected onInitEvent() {
        this.on(NetEvt.req_get_farm_rank, this.C2SFarmRank, this)
        this.on(NetEvt.req_user_follow, this.C2SUserFollow, this)
        this.on(NetEvt.req_follow_list, this.C2SFollowList, this)
        this.on(NetEvt.req_farm_user_info, this.C2SVistUserInfo, this)
        this.on(NetEvt.req_user_follow_batch, this.C2SUserFollowBatch, this)
        this.on(NetEvt.net_connect, this.handleNetConnect, this)
    }

    private onItemUpdateData(index: number, data: any, item: Node) {
        var itemComp = item.getComponent(FarmRankItem)
        itemComp.updateItemData(index, data)
    }

    private onFollowItemUpdateData(index: number, data: any, item: Node) {
        var itemComp = item.getComponent(FarmFocusItem)
        itemComp.updateItemData(index, data)
    }

    private onFollowPullUp() {
        let cur_page = FarmModel.inst.cur_page_follow_list
        if (this.is_req_follow || cur_page == null || (cur_page.index * cur_page.page_size >= cur_page.total)) {
            return
        }
        oops.log.logView("onFollowPullUp")
        this.is_req_follow = true
        FarmModel.inst.reqFollowList()
    }

    private C2SFarmRank(evt, args) {
        if (oops.net.checkErrorCodeOK(args.error_code)) {
            if (this.is_click_refresh) {
                CommonHelper.toast("farm_refresh_success", true)
                this.is_click_refresh = false
            }
        }
        this.is_req = false
        this.scrollView.scrollToTop()
        this.rank_list_view.updateListData(FarmModel.inst.rank_list || [])
    }

    private C2SUserFollow(evt, args) {
        this.rank_list_view.updateListData(FarmModel.inst.rank_list || [])
    }

    private C2SFollowList(evt, args) {
        this.is_req_follow = false
        oops.log.logView("C2SFollowList")
        if (!oops.net.checkErrorCodeOK(args.error_code) || FarmModel.inst.cur_page_follow_list == null) {
            this.listView.initDatas(FarmModel.inst.follow_list || [])
            this.noData.active = FarmModel.inst.follow_list == null || FarmModel.inst.follow_list.length == 0
            return
        }
        if (FarmModel.inst.cur_page_follow_list.index == 1) {
            oops.log.logView("initDatas")
            this.listView.initDatas(FarmModel.inst.follow_list || [])
        } else {
            oops.log.logView("appendDatas")
            this.listView.appendDatas(FarmModel.inst.follow_list || [])
        }
        this.noData.active = FarmModel.inst.follow_list == null || FarmModel.inst.follow_list.length == 0
    }

    private C2SVistUserInfo(evt, args) {
        if (!oops.net.checkErrorCodeOK(args.error_code)) {
            CommonHelper.hideWaiting()
            return
        }
        this.onClickExit()
    }

    private C2SUserFollowBatch(evt, args) {
        if (!this.is_req) {
            FarmModel.inst.reqFarmRank(1)
            this.is_req = true
        }
    }

    onClickRefresh() {
        if (!this.is_req) {
            FarmModel.inst.reqFarmRank(1, true)
            this.is_req = true
            this.is_click_refresh = true
        }
    }

    onClickToggle(toggle: Toggle, customData: any) {
        let index = this.toggleGroup.toggleItems.indexOf(toggle)
        if (index == this.tabIndex) {
            return
        }
        this.tabIndex = index
        this.FollowNode.active = index == 1
        this.CommunityNode.active = index == 0

        if (this.tabIndex == 0) {
            //发送批量取关协议
            FarmModel.inst.reqUserFollowBatch(0)
            if (!this.is_req) {
                FarmModel.inst.reqFarmRank(1)
                this.is_req = true
            }
        } else {
            if (!this.is_req_follow) {
                FarmModel.inst.reqFollowList()
                this.is_req_follow = true
            }
        }
    }

    /** 任务跳转等：侧栏未展开时自动滑出排行榜 */
    public tryOpenPanel(is_guide: boolean = false) {
        if (this.panelRoot?.active || this.isTweening) {
            return
        }
        this.onClickOut(is_guide)
    }

    /** 侧栏展开；prefab 按钮会传入 Event，仅 tryOpenPanel(true) 时为引导模式 */
    onClickOut(arg?: boolean) {
        oops.ui.getUI<FarmView>(UIDef.Farm)?.resetDragState()
        const is_guide = arg === true
        if (this.isTweening || !this.ensurePanelLayout()) {
            return
        }
        Tween.stopAllByTarget(this.panelRoot)
        this.isTweening = false
        if (!this.panelRoot.active) {
            this.panelRoot.setPosition(this.getPanelHiddenPos())
        }
        this.block.active = true
        this.isTweening = true
        this.outBtn.active = false
        this.panelRoot.active = true
        this.maskNode.active = true
        tween(this.panelRoot).to(0.2, { position: this.getPanelShownPos() }, {
            onComplete: () => {
                this.isTweening = false
                this.block.active = false
            }
        }).start()

        if (is_guide) {
            this.item.active = true
            return
        }

        this.FollowNode.active = this.tabIndex == 1
        this.CommunityNode.active = this.tabIndex == 0
        if (this.tabIndex == 0) {
            FarmModel.inst.reqFarmRank(1)
            this.is_req = true
        } else {
            FarmModel.inst.reqFollowList()
            this.is_req_follow = true
        }
    }

    /** 引导高亮目标：引导模式展示的假 item，否则取列表首个可见项 */
    public getGuideTargetNode(): Node | null {
        if (this.item?.active) {
            return this.item
        }
        if (!this.content) {
            return null
        }
        for (let i = 0; i < this.content.children.length; i++) {
            const child = this.content.children[i]
            if (child.active) {
                return child
            }
        }
        return null
    }

    onClickExit() {
        if (this.isTweening || !this.ensurePanelLayout()) {
            return
        }
        //判断如果是在关注列表页，发送批量取关协议
        if (this.tabIndex == 1) {
            FarmModel.inst.reqUserFollowBatch(0)
        }
        Tween.stopAllByTarget(this.panelRoot)
        this.block.active = true
        this.isTweening = true
        tween(this.panelRoot).to(0.2, { position: this.getPanelHiddenPos() }, {
            onComplete: () => {
                this.outBtn.active = true
                this.panelRoot.active = false
                this.isTweening = false
                this.block.active = false
                this.maskNode.active = false
            }
        }).start()
    }
}


