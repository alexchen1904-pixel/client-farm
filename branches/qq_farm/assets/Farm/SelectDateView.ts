const { ccclass, property } = _decorator;
import { _decorator, Component, find, Label, Node, Widget } from "cc";
import { DayListConfig, EarnMoneySelectDateViewType, getCurrentDateFormatted, getDaysInMonth, getSelectableYearConfig, isDateAfterToday, MonthListConfig } from "./DateDefines";
import LoopScroll from "./LoopScroll";
import { oops } from "db://assets/GameFrame/Oops";
import { CommonHelper } from "db://assets/GameFrame/Managers/CommonHelper";

@ccclass('SelectDateView')
export class SelectDateView extends Component {

    bgNode: Node = null;

    YearLoopScroll: Node = null;

    MonthLoopScroll: Node = null;

    DayLoopScroll: Node = null;

    curSelectYear: number = 0;
    curSelectMonth: number = 0;
    curSelectDay: number = 0;

    ConfirmFun: Function = null;

    curYearIdx: number = 0;
    curMonthIdx: number = 0;
    curDayIdx: number = 0;

    showDateType: number = EarnMoneySelectDateViewType.YMD;

    onLoad() {
        oops.log.logView("SelectDateView_onLoad")

        this.bgNode = find('bg', this.node);

        this.YearLoopScroll = find('YearLoopScroll', this.bgNode);
        this.MonthLoopScroll = find('MonthLoopScroll', this.bgNode);
        this.DayLoopScroll = find('DayLoopScroll', this.bgNode);
    }


    setScrollType(type: number, openCurDate: string) {
        this.showDateType = type;
        this.DayLoopScroll.active = this.showDateType == EarnMoneySelectDateViewType.YMD

        if (this.showDateType == EarnMoneySelectDateViewType.YMD) {
            this.YearLoopScroll.getComponent(Widget).left = 160;
            this.MonthLoopScroll.getComponent(Widget).horizontalCenter = 0;
            this.DayLoopScroll.getComponent(Widget).right = 160;
        } else {
            this.YearLoopScroll.getComponent(Widget).left = 210;
            const monthWidget = this.MonthLoopScroll.getComponent(Widget);
            // 只做“右对齐”，不要再设置 horizontalCenter，否则会被居中逻辑覆盖
            monthWidget.isAlignRight = true;
            monthWidget.right = 210;
            monthWidget.isAlignHorizontalCenter = false;
            monthWidget.updateAlignment();
        }

        this.setCurDateIndex(this.clampOpenDate(openCurDate));
        this.initDateScrollComponent()
    }

    /** 打开时若传入未来日期，夹到今天，避免滚轮落在不可选位置 */
    private clampOpenDate(openCurDate: string): string {
        const parts = openCurDate.split("-");
        const year = Number(parts[0]);
        const month = Number(parts[1]);
        if (this.showDateType == EarnMoneySelectDateViewType.YM) {
            if (isDateAfterToday(year, month, null)) {
                return getCurrentDateFormatted(false);
            }
            return openCurDate;
        }
        const day = Number(parts[2]);
        if (isDateAfterToday(year, month, day)) {
            return getCurrentDateFormatted(true);
        }
        return openCurDate;
    }


    initDateScrollComponent() {
        let onUpdateDayItem: any = () => {
            const days = getDaysInMonth(this.curSelectYear, this.curSelectMonth);
            // oops.log.logView(`${this.curSelectYear} 年 ${this.curSelectMonth} 月有 ${days} 天。`);

            let isScorll = this.DayLoopScroll.getComponent(LoopScroll).getIsScorllcurDayItem()

            if (this.curSelectDay > days && isScorll == false) {
                this.DayLoopScroll.getComponent(LoopScroll).setIsScorllcurDayItem(true)
                this.DayLoopScroll.getComponent(LoopScroll).scrollDayItem(this.curSelectDay - days);
            }

        }

        let onUpdateItem1: any = (data, curSelectData: number, item: Node) => {
            if (data == null) {
                item.active = false
                return;
            }
            item.active = true
            let label = item.getChildByName("numValue").getComponent(Label);
            label.string = data;

            oops.log.logView(curSelectData, "当前选择年份=============")

            this.curSelectYear = curSelectData

        }

        let onUpdateItem2: any = (data, curSelectData: number, item: Node) => {
            if (data == null) {
                item.active = false
                return;
            }
            item.active = true
            let label = item.getChildByName("numValue").getComponent(Label);
            label.string = data;

            oops.log.logView(curSelectData, "当前选择月份=============")

            this.curSelectMonth = curSelectData

        }

        let onUpdateItem3: any = (data, curSelectData: number, item: Node) => {
            if (data == null) {
                item.active = false
                return;
            }
            item.active = true
            let label = item.getChildByName("numValue").getComponent(Label);
            label.string = data;

            oops.log.logView(curSelectData, "当前选择天数=============")

            this.curSelectDay = curSelectData
        }

        let yearConfig: number[] = getSelectableYearConfig(this.showDateType)
        this.YearLoopScroll.getComponent(LoopScroll).initData(yearConfig, onUpdateDayItem, onUpdateItem1, this.curYearIdx)

        this.MonthLoopScroll.getComponent(LoopScroll).initData(MonthListConfig, onUpdateDayItem, onUpdateItem2, this.curMonthIdx)

        this.DayLoopScroll.getComponent(LoopScroll).initData(DayListConfig, onUpdateDayItem, onUpdateItem3, this.curDayIdx)
    }


    onEnable() {

    }

    onDisable() {

    }

    onDestroy() {
        oops.log.logView("SelectDateView_onDestroy")
    }

    setConfirmFun(fun: Function) {
        this.ConfirmFun = fun
    }

    private onClickCloseBtn() {
        this.node.destroy();
    }

    private isSelectedAfterToday(): boolean {
        if (this.showDateType == EarnMoneySelectDateViewType.YM) {
            return isDateAfterToday(this.curSelectYear, this.curSelectMonth, null);
        }
        return isDateAfterToday(this.curSelectYear, this.curSelectMonth, this.curSelectDay);
    }

    onClickConfirmBtn() {
        // 大于今日不可确认（年列表已去掉未来年；同年内仍可能滚到未来月/日）
        if (this.isSelectedAfterToday()) {
            CommonHelper.toast("farm_date_not_after_today", true);
            return;
        }

        let strM = "-"
        let strD = "-"
        if (this.curSelectMonth > 0 && this.curSelectMonth < 10) {
            strM = "-0"
        }

        if (this.curSelectDay > 0 && this.curSelectDay < 10) {
            strD = "-0"
        }

        let selectDate: string = this.curSelectYear + strM + this.curSelectMonth + strD + this.curSelectDay;

        if (this.showDateType == EarnMoneySelectDateViewType.YM) {
            selectDate = this.curSelectYear + strM + this.curSelectMonth;
        }

        if (this.ConfirmFun) {
            this.ConfirmFun(selectDate)
            this.ConfirmFun = null;
        }

        this.onClickCloseBtn()
    }

    //显示当前年月日
    setCurDateIndex(openCurDate: string) {
        const parts = openCurDate.split("-");

        const year = Number(parts[0]);
        const month = Number(parts[1]);


        let yearConfig: number[] = getSelectableYearConfig(this.showDateType)
        for (let i = 0; i < yearConfig.length; i++) {
            if (year == yearConfig[i]) {
                this.curYearIdx = i;
                break
            }
        }

        for (let i = 0; i < MonthListConfig.length; i++) {
            if (month == MonthListConfig[i]) {
                this.curMonthIdx = i;
                break
            }
        }

        if (this.showDateType == EarnMoneySelectDateViewType.YMD) {
            const day = Number(parts[2]);
            for (let i = 0; i < DayListConfig.length; i++) {
                if (day == DayListConfig[i]) {
                    this.curDayIdx = i;
                    break
                }
            }
        }
    }


    // public onClickDatetest() {
    //     oops.res.load("Hall", "ui/DateUtils/prefabs/SelectDateView", (err, prefab: Prefab) => {
    //         if (prefab) {
    //             let node = instantiate(prefab)
    //             node.parent = this.node;
    //             node.getComponent(SelectDateView).setScrollType(EarnMoneySelectDateViewType.YMD, getCurrentDateFormatted());
    //             node.getComponent(SelectDateView).setConfirmFun((selectDate: string) => {
    //                 oops.log.logView("回传选中的时间========", selectDate)
    //             })
    //         }
    //     })
    // }
}
