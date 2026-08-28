import { _decorator, Label, Sprite } from 'cc';
import { oops, BasePanel, FormatUtil, StringUtil, Constant } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

@ccclass('BuySeedView')
export class BuySeedView extends BasePanel {
    @property(Label)
    seedNameLabel: Label = null;
    @property(Sprite)
    seedIconSprite: Sprite = null;
    @property(Label)
    priceLabel: Label = null;
    @property(Label)
    timeLabel: Label = null;
    @property(Label)
    expLabel: Label = null;
    @property(Label)
    incomeLabel: Label = null;
    @property(Label)
    descriptionLabel: Label = null;

    protected onShow(data?: any) {
        this.seedNameLabel.string = oops.language.getFormat(`farm_prop_${data.id}`)
        oops.res.loadSpriteFrame(this.seedIconSprite, "texture/farmSeed", "farm_seed_" + data.id, Constant.bundle_type.Farm)
        this.priceLabel.string = FormatUtil.convertGold(data.price, false, false, true)
        this.timeLabel.string = FormatUtil.formatTime(data.maturation_cycle)
        this.expLabel.string = data.exp.toString()
        this.descriptionLabel.string = oops.language.getFormat(`farm_prop_des_${data.id}`)

        if (data.prop_type == 1) {
            this.incomeLabel.string = FormatUtil.convertGold(data.fruit_count * data.fruit_value)
        } else if (data.prop_type == 2) {
            this.incomeLabel.string = "0-" + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.price * 200))
        }
    }
}


