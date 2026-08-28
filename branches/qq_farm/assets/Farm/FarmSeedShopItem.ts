import { _decorator, Label, Sprite, Node } from 'cc';
import { ScrollViewItem } from '../GameFrame/Component/virtualList/ScrollViewItem';
import { oops, UIDef, Constant } from "db://assets/GameFrame";
import { FormatUtil } from '../GameFrame/Utils/FormatUtil';
import { StringUtil } from '../GameFrame/Utils/StringUtil';
const { ccclass, property } = _decorator;

@ccclass('FarmSeedShopItem')
export class FarmSeedShopItem extends ScrollViewItem {
    @property(Label)
    nameLabel: Label = null;
    @property(Sprite)
    iconSprite: Sprite = null;
    @property(Label)
    priceLabel: Label = null;
    @property(Label)
    incomeLabel: Label = null;
    @property(Sprite)
    landSprite: Sprite = null;
    @property(Node)
    landNode: Node
    @property(Node)
    iconLuckNode: Node = null;

    private index: number = 0;
    private data: {}
    public onUpdateData(index: number, data) {
        this.index = index;
        this.data = data;
        this.landNode.active = true
        this.nameLabel.string = oops.language.getFormat(`farm_prop_${data.id}`)
        this.priceLabel.string = FormatUtil.convertGold(data.price)
        this.incomeLabel.string = FormatUtil.convertGold(data.fruit_count * data.fruit_value, false, false, true)
        // oops.log.logView("data: " + JSON.stringify(data))
        if (data.prop_type == 1) {
            this.iconLuckNode.active = false
            this.incomeLabel.string = FormatUtil.convertGold(data.fruit_count * data.fruit_value, false, false, true)
        } else if (data.prop_type == 2) {
            this.iconLuckNode.active = true
            this.incomeLabel.string = oops.config.game.currency + "0-" + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.price * 200))
        }
        oops.res.loadSpriteFrame(this.iconSprite, "texture/farmSeed", "farm_seed_" + data.id, Constant.bundle_type.Farm)
        oops.res.loadSpriteFrame(this.landSprite, "texture/farmLand", "farm_sellland" + data.need_land, Constant.bundle_type.Farm)
    }

    onClickBuy() {
        oops.ui.showUI(UIDef.BuySeed, this.data)
    }
}


