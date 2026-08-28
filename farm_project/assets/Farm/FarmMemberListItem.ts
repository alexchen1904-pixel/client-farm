import { _decorator, Label, Sprite } from 'cc';
import { ScrollViewItem } from '../GameFrame/Component/virtualList/ScrollViewItem';
import { GameUtil } from '../GameFrame/Utils/GameUtil';
import { FormatUtil } from "db://assets/GameFrame/Utils/FormatUtil";
import { StringUtil } from "db://assets/GameFrame/Utils/StringUtil";
import { oops } from 'db://assets/GameFrame';
const { ccclass, property } = _decorator;

@ccclass('FarmMemberListItem')
export class FarmMemberListItem extends ScrollViewItem {

    @property(Sprite)
    head_icon: Sprite
    @property(Label)
    member_name: Label
    @property(Label)
    uid: Label
    @property(Label)
    date: Label
    @property(Label)
    upgradeLand: Label
    @property(Label)
    luckyPlant: Label
    @property(Label)
    totalCommission: Label

    private index: number = 0;
    private data: {}
    public updateItemData(index: number, data) {
        this.index = index;
        this.data = data;
        GameUtil.set_head_img(this.head_icon, data.avatar, data.face_id)
        this.member_name.string = StringUtil.sub(data.nickname, 300, true)
        this.uid.string = data.member_uid
        this.date.string = data.joined_date
        this.totalCommission.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(parseInt(data.commission_amount)))
        const upgradeLandAmount = (parseInt(data.reclamation_amount) || 0) + (parseInt(data.upgrade_amount) || 0)
        this.upgradeLand.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(upgradeLandAmount))
        this.luckyPlant.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(parseInt(data.gamble_sow_amount)))
    }
}


