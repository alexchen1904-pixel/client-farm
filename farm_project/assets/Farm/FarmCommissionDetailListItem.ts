import { _decorator, Color, Label, Sprite } from 'cc';
import { ScrollViewItem } from '../GameFrame/Component/virtualList/ScrollViewItem';
import { FormatUtil } from "db://assets/GameFrame/Utils/FormatUtil";
import { StringUtil } from "db://assets/GameFrame/Utils/StringUtil";
import { oops } from 'db://assets/GameFrame';
const { ccclass, property } = _decorator;

@ccclass('FarmCommissionDetailListItem')
export class FarmCommissionDetailListItem extends ScrollViewItem {

    @property(Label)
    date: Label
    @property(Label)
    upgrade_land: Label
    @property(Label)
    planting_commission: Label
    @property(Label)
    state: Label

    public updateItemData(index: number, data, _today_date: string) {
        const dayStr = data.summary_date.split("T")[0]
        const segs = dayStr.split("-")
        this.date.string = segs.length >= 3 ? `${segs[1]}-${segs[2]}` : dayStr
        const upgradeLandAmount = (parseInt(data.reclamation_amount) || 0) + (parseInt(data.upgrade_amount) || 0)
        this.upgrade_land.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(upgradeLandAmount))
        this.planting_commission.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(parseInt(data.gamble_sow_amount) || 0))
        this.state.string = data.status == "settled" ? oops.language.getLangByID("farm_commission_settled") : oops.language.getLangByID("farm_commission_pending")

        //设置颜色
        if (data.status == "settled") {
            this.state.color = new Color(131, 255, 102, 255)
            this.state.enableOutline = true
            this.state.outlineColor = new Color(0, 124, 3, 255)
            this.state.outlineWidth = 3
        } else {
            this.state.color = new Color(255, 233, 123, 255)
            this.state.enableOutline = true
            this.state.outlineColor = new Color(136, 40, 0, 255)
            this.state.outlineWidth = 3
        }
    }

}


