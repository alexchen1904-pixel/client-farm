import { _decorator, Node, Toggle, Label, Sprite, instantiate, Prefab } from 'cc';
import { oops, BasePanel, UIDef, ListView, FarmModel, NetEvt, Constant, CommonHelper } from "db://assets/GameFrame";
import { FarmCommissionDetailListItem } from './FarmCommissionDetailListItem';
import { SelectDateView } from './SelectDateView';
import { EarnMoneySelectDateViewType } from './DateDefines';
import { StringUtil } from '../GameFrame/Utils/StringUtil';
import { FormatUtil } from '../GameFrame/Utils/FormatUtil';
const { ccclass, property } = _decorator;

@ccclass('FarmCommissionDetailPanel')
export class FarmCommissionDetailPanel extends BasePanel {

    @property(ListView)
    listView: ListView
    @property(Label)
    selectDateLabel: Label
    @property(Label)
    totalAmount: Label
    @property(Node)
    noData: Node

    private today_date: string = null;

    protected onShow(args?: any) {
        // 这里传过来的month是YYYY-MM-DD 改成YYYY-MM
        this.today_date = args.month.split("-")[0] + "-" + args.month.split("-")[1];
        this.selectDateLabel.string = this.today_date;
        FarmModel.inst.reqCommissionDailyList(this.today_date)
        this.listView.setUpdateDataFun(this.onUpdateItemData.bind(this))
    }

    protected onInitEvent() {
        super.onInitEvent()
        this.on(NetEvt.req_commission_daily_list, this.reqCommissionDailyList, this)
    }

    public reqCommissionDailyList(evt, args) {
        oops.log.logView("reqCommissionDailyList " + JSON.stringify(args))
        this.listView.initDatas(args.items)
        this.totalAmount.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(args.month_total))
        this.noData.active = args.items.length == 0
    }

    private onUpdateItemData(idx: number, data: any, item: Node) {
        const itemComp = item.getComponent(FarmCommissionDetailListItem);
        if (itemComp) {
            itemComp.updateItemData(idx, data, this.today_date);
        }
    }

    onClickDetail() {
        CommonHelper.showUIWithWaiting(UIDef.FarmCommissionDetail, { month: this.today_date })
    }

    onClickDate() {
        oops.res.load(Constant.bundle_type.Farm, "ui/SelectDateView", (err, prefab: Prefab) => {
            if (prefab) {
                let node = instantiate(prefab)
                node.parent = this.node;
                node.getComponent(SelectDateView).setScrollType(EarnMoneySelectDateViewType.YM, this.today_date);
                node.getComponent(SelectDateView).setConfirmFun((selectDate: string) => {
                    oops.log.logView("回传选中的时间========" + selectDate)
                    this.today_date = selectDate
                    this.selectDateLabel.string = this.today_date
                    FarmModel.inst.reqCommissionDailyList(this.today_date)
                })
            }
        })
    }

}

