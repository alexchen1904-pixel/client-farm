import { _decorator, Label, Sprite, Node, Color, RichText } from 'cc';
import { FormatUtil } from "db://assets/GameFrame/Utils/FormatUtil";
import { ScrollViewItem } from "db://assets/GameFrame/Component/virtualList/ScrollViewItem";
import { oops } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

@ccclass('HistoryItem')
export class HistoryItem extends ScrollViewItem {
    @property(Label)
    dateLabel: Label = null
    @property(RichText)
    transactionLabel: RichText = null

    private index: number = 0;
    private data: any
    public onUpdateData(index: number, data: any) {
        this.index = index;
        this.data = data;
        this.dateLabel.string = FormatUtil.formatDate(data.createtime, "yyyy-MM-dd HH:mm:ss")
        const templateArgs = typeof data.template_args === "string"
            ? JSON.parse(data.template_args)
            : (data.template_args ?? {});

        if (data.template_key == "farm.flow.steal_income") {
            let plantName = oops.language.getFormat(`farm_prop_${templateArgs.seed_id}`)
            let amount = templateArgs.item_count || 1
            let gold = this.formatGoldText(templateArgs.gold_total)
            this.transactionLabel.string = oops.language.getFormat("farm_History_Steal", plantName, amount, gold)
        } else if (data.template_key == "farm.flow.stolen_loss") {
            let plantName = oops.language.getFormat(`farm_prop_${templateArgs.seed_id}`)
            let amount = templateArgs.item_count || 1
            let gold = this.formatGoldText(templateArgs.gold_total)
            let nickname = templateArgs.target_name || ""
            this.transactionLabel.string = oops.language.getFormat("farm_History_BeingStolen", plantName, amount, nickname, gold)
        } else if (data.template_key == "farm.flow.sow") {
            let plantName = oops.language.getFormat(`farm_prop_${templateArgs.seed_id}`)
            let amount = templateArgs.item_count || 1
            let gold = this.formatGoldText(templateArgs.gold_total)
            this.transactionLabel.string = oops.language.getFormat("farm_History_Plant", plantName, amount, gold)
        } else if (data.template_key == "farm.flow.open_land") {
            let landName = oops.language.getFormat(`land_name_${templateArgs.land_level || 1}`)
            let amount = templateArgs.land_count || 1
            let gold = this.formatGoldText(templateArgs.gold_total)
            this.transactionLabel.string = oops.language.getFormat("farm_History_UnlockUpgradeLand", landName, amount, gold)
        } else if (data.template_key == "farm.flow.upgrade_land") {
            let landName = oops.language.getFormat(`land_name_${templateArgs.land_level || 1}`)
            let amount = templateArgs.land_count || 1
            let gold = this.formatGoldText(templateArgs.gold_total)
            this.transactionLabel.string = oops.language.getFormat("farm_History_UnlockUpgradeLand", landName, amount, gold)
        } else if (data.template_key == "farm.flow.sell_all_land") {
            let gold = this.formatGoldText(templateArgs.gold_total)
            this.transactionLabel.string = oops.language.getFormat("farm_History_SellLand", gold)
        } else if (data.template_key == "farm.flow.harvest") {
            let plantName = oops.language.getFormat(`farm_prop_${templateArgs.seed_id}`)
            let amount = templateArgs.item_count || 1
            let gold = this.formatGoldText(templateArgs.gold_total)
            this.transactionLabel.string = oops.language.getFormat("farm_History_Harvest", plantName, amount, gold)
        } else if (data.template_key == "farm.flow.recharge_income") {
            let gold = this.formatGoldText(templateArgs.gold_total)
            this.transactionLabel.string = oops.language.getFormat("farm_History_Recharge", gold)
        } else if (data.template_key == "farm.flow.commission_withdraw") {
            let gold = this.formatGoldText(templateArgs.gold_total)
            this.transactionLabel.string = oops.language.getFormat("farm_History_CommissionWithdrawal", gold)
        }
    }

    private formatGoldText(goldTotal: number): string {
        const gold = FormatUtil.convertGold(goldTotal, false, true, true)
        const color = goldTotal >= 0 ? '#389A11' : '#E95725'
        return `<color=${color}>${gold}</color>`
    }
}


