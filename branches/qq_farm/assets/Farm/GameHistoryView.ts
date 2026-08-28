import { _decorator, Node, Label, instantiate, Prefab, Animation } from 'cc';
import { FormatUtil } from 'db://assets/GameFrame/Utils/FormatUtil';
import { SelectType } from "db://assets/Farm/SelectType";
import { HistoryItem } from "db://assets/Farm/HistoryItem";
import { BasePanel, oops } from 'db://assets/GameFrame';
import { ListView } from 'db://assets/GameFrame/Component/ListView';
import { CommonHelper } from 'db://assets/GameFrame/Managers/CommonHelper';
import { NetEvt } from 'db://assets/GameFrame/Event/EventMessage';
import { Constant } from 'db://assets/GameFrame/Constant';
import { FlowModel } from 'db://assets/GameFrame/Models/FlowModel';
import { SelectDateView } from './SelectDateView';
import { EarnMoneySelectDateViewType, getCurrentDateFormatted } from './DateDefines';
const { ccclass, property } = _decorator;

@ccclass('GameHistoryView')
export class GameHistoryView extends BasePanel {
    @property(Label)
    selectDateLabel: Label
    @property(ListView)
    listView: ListView;
    @property(SelectType)
    selectType: SelectType;
    @property(Node)
    emptyTIps: Node;
    @property(Label)
    selectTypeLabel: Label;

    private is_req_data: boolean = false;
    private to: string;
    private curSelectDate: string;
    private curSelectType: number = 0; //0 所有 1 收入 2 支出
    private onClosePanel: Function
    /** 首屏打开动画未结束前，暂缓刷新列表 */
    private _deferListRefreshUntilShowAnimEnd = false;
    /** 数据已回包，待动画结束后刷新 */
    private _pendingListRefresh = false;
    /** 请求失败，待动画结束后展示空态 */
    private _pendingListRefreshFailed = false;
    /** panel_show_1 时长，用于动画未触发 FINISHED 时的兜底 */
    private static readonly SHOW_ANIM_DURATION_SEC = 0.26;

    protected onCreated(args?: any) {
        this.curSelectDate = getCurrentDateFormatted()
        this.curSelectType = 0;
        let date = new Date(this.curSelectDate.replace(/-/g, "/"))
        this.to = FormatUtil.getDayEndTimestamp(date).toString()
    }

    protected onShow(args?: any) {
        this.listView.setUpdateDataFun(this.onHistoryUpdateData.bind(this));

        // 进入即请求；列表刷新延后到打开动画结束，避免与动画抢帧
        this._deferListRefreshUntilShowAnimEnd = true;
        this._pendingListRefresh = false;
        this._pendingListRefreshFailed = false;
        this.scheduleShowAnimEnd();
        this.reqMoneyFlow();

        this.selectType.onSelectType = this.onSelectType.bind(this);
        this.selectTypeLabel.string = oops.language.getLangByID("farm_history_all");
        this.selectDateLabel.string = this.curSelectDate

        this.listView.pullUp(this.onHistoryPullUp, this)
    }

    protected onInitEvent() {
        super.onInitEvent()
        this.on(NetEvt.req_money_flow, this.onReqMoneyFlow, this)
        this.on(NetEvt.req_money_flow_failed, this.onFailed, this)
    }

    public onClickClose() {
        this.close()
    }

    private onHistoryUpdateData(idx: number, data: any, item: Node) {
        let itemComponent = item.getComponent(HistoryItem)
        itemComponent.onUpdateData(idx, data)
    }

    onClickDate() {
        oops.res.load(Constant.bundle_type.Farm, "ui/SelectDateView", (err, prefab: Prefab) => {
            if (prefab) {
                let node = instantiate(prefab)
                node.parent = this.node;
                node.getComponent(SelectDateView).setScrollType(EarnMoneySelectDateViewType.YMD, this.curSelectDate);
                node.getComponent(SelectDateView).setConfirmFun((selectDate: string) => {
                    oops.log.logView("回传选中的时间========" + selectDate)
                    this.curSelectDate = selectDate
                    //帮我把selectDate 转化成秒
                    let date = new Date(this.curSelectDate.replace(/-/g, "/"))
                    this.to = FormatUtil.getDayEndTimestamp(date).toString()
                    this.selectDateLabel.string = this.curSelectDate
                    this.reqMoneyFlow()
                })
            }
        })
    }

    onClickSelectType() {
        this.selectType.show()
    }

    private onHistoryPullUp() {
        if (this.is_req_data) {
            return;
        }
        if (FlowModel.inst.cur_page_money_flows == null || FlowModel.inst.cur_page_money_flows.HasMore == 0) {
            return
        }
        this.reqMoneyFlow(FlowModel.inst.getNextPageIdx())
    }

    private onReqMoneyFlow(evt, data) {
        CommonHelper.hideWaiting()
        this.is_req_data = false//重置请求状态
        if (this._deferListRefreshUntilShowAnimEnd && FlowModel.inst.isFirstReq) {
            this._pendingListRefresh = true;
            this._pendingListRefreshFailed = false;
            return;
        }
        this.applyListRefresh(FlowModel.inst.isFirstReq);
    }

    private onFailed() {
        this.is_req_data = false//重置请求状态
        CommonHelper.hideWaiting()
        if (this._deferListRefreshUntilShowAnimEnd) {
            this._pendingListRefreshFailed = true;
            this._pendingListRefresh = false;
            return;
        }
        this.applyListRefreshFailed();
    }

    private onSelectType(index: number, start?: Date, end?: Date) {
        if (this.curSelectType == index) {
            return
        }
        this.curSelectType = index
        this.selectType.node.active = false
        this.reqMoneyFlow()
        CommonHelper.showWaiting()

        if (index == 0) {
            this.selectTypeLabel.string = oops.language.getLangByID("farm_history_all");
        } else if (index == 1) {
            this.selectTypeLabel.string = oops.language.getLangByID("farm_history_income");
        } else if (index == 2) {
            this.selectTypeLabel.string = oops.language.getLangByID("farm_history_expense");
        }
    }

    public reqMoneyFlow(idx: number = 0) {
        FlowModel.inst.reqMoneyFlow(Constant.money_type.gold, idx, this.curSelectType, this.to)
        this.is_req_data = true
    }

    /** 监听 panel_show_1 结束后再刷新首屏列表 */
    private scheduleShowAnimEnd() {
        const animation = this.getComponent(Animation);
        if (animation?.defaultClip != null && animation.playOnLoad) {
            animation.once(Animation.EventType.FINISHED, this.onShowAnimEnd, this);
            this.scheduleOnce(this.onShowAnimEnd, GameHistoryView.SHOW_ANIM_DURATION_SEC);
            return;
        }
        this.onShowAnimEnd();
    }

    private onShowAnimEnd() {
        if (!this.isValid || !this._deferListRefreshUntilShowAnimEnd) {
            return;
        }
        this._deferListRefreshUntilShowAnimEnd = false;
        if (this._pendingListRefreshFailed) {
            this._pendingListRefreshFailed = false;
            this.applyListRefreshFailed();
            return;
        }
        if (this._pendingListRefresh) {
            this._pendingListRefresh = false;
            this.applyListRefresh(true);
        }
    }

    private applyListRefresh(isFirstReq: boolean) {
        const flowsData = FlowModel.inst.getMoneyFlows(this.curSelectType);
        if (isFirstReq) {
            this.listView.initDatas(flowsData);
        } else {
            this.listView.appendDatas(flowsData);
        }
        this.emptyTIps.active = flowsData == null || flowsData.length === 0;
    }

    private applyListRefreshFailed() {
        this.emptyTIps.active = FlowModel.inst.cur_page_money_flows == null || FlowModel.inst.cur_page_money_flows.flows.length === 0;
        this.listView.initDatas([]);
    }

    protected onDispose() {
        this.unschedule(this.onShowAnimEnd);
        if (this.onClosePanel) {
            this.onClosePanel()
        }
    }
}


