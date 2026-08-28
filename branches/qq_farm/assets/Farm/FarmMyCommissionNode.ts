import { _decorator, Button, Component, Label, Node, Sprite } from 'cc';
import { GameUtil } from '../GameFrame/Utils/GameUtil';
import { FarmModel } from '../GameFrame/Models/FarmModel';
import { ButtonEffect, oops, ShareModel, UIDef } from 'db://assets/GameFrame';
import { CommonHelper } from '../GameFrame/Managers/CommonHelper';
import { StringUtil } from '../GameFrame/Utils/StringUtil';
import { FormatUtil } from '../GameFrame/Utils/FormatUtil';
const { ccclass, property } = _decorator;

@ccclass('FarmMyCommissionNode')
export class FarmMyCommissionNode extends Component {
    @property(Label)
    totalFarmingCommission: Label
    @property(Label)
    todayAllCommission: Label
    @property(Label)
    withdrawableAmount: Label
    @property(Label)
    todayUpgradePreview: Label
    @property(Label)
    yesterdayAllCommission: Label
    @property(Label)
    nameLabel: Label = null;
    @property(Sprite)
    icon: Sprite = null;
    @property(Label)
    useridLabel: Label = null;
    @property(Label)
    selectDateLabel: Label
    @property(Node)
    withdrawBtn: Node
    @property(Label)
    todayGamblePreview: Label

    private today_date: string = null;
    private data: any = null;
    public is_withdrawable: boolean = false;

    protected start(): void {
        this.nameLabel.string = oops.login.user_info.nickname
        GameUtil.set_head_img(this.icon, oops.login.user_info.img_url, oops.login.user_info.face_id)
    }

    public updateData(data: any) {
        this.data = data; //保存数据
        this.totalFarmingCommission.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.total_farming_commission))
        this.todayAllCommission.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.today_all_commission))
        this.withdrawableAmount.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.withdrawable_amount))
        this.todayUpgradePreview.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(Number(data.today_upgrade_preview) + Number(data.today_reclamation_preview)))
        this.todayGamblePreview.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.today_gamble_preview))
        this.yesterdayAllCommission.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.yesterday_all_commission))

        this.useridLabel.string = "ID:" + data.uid
        this.selectDateLabel.string = data.today_date;
        this.today_date = data.today_date;
        //更新提现按钮状态(变灰不可点击)
        this.withdrawBtn.getComponent(Button).interactable = Number(data.withdrawable_amount) > 0
        this.withdrawBtn.getComponent(ButtonEffect).grayscale = Number(data.withdrawable_amount) <= 0
        this.withdrawBtn.getComponent(ButtonEffect).disabledEffect = Number(data.withdrawable_amount) <= 0
    }

    //分享
    onClickShare() {
        CommonHelper.showUIWithWaiting(UIDef.FarmShare)
    }

    //查看佣金明细
    onClickCommissionDetail() {
        if (this.today_date) {
            CommonHelper.showUIWithWaiting(UIDef.FarmCommissionDetail, { month: this.today_date })
        } else {
            oops.log.logView("today_date_is_null")
        }
    }

    //提现
    onClickWithdraw() {
        if (Number(this.data.withdrawable_amount) <= 0) {
            return
        }
        if (this.is_withdrawable) {
            return
        }
        this.is_withdrawable = true;
        FarmModel.inst.reqCommissionWithdraw()
    }

    //跳转客服
    onClickCustomerService() {
        let customerServiceConfig = ShareModel.inst.getCustomerServiceConfig()
        let redirect_url = customerServiceConfig?.redirect_url
        if (redirect_url) {
            CommonHelper.openUrl(redirect_url)
        }
    }
}


