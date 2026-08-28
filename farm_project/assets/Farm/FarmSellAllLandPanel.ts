import { _decorator, Component, Node, Label, Sprite, EditBox, Button } from 'cc';
import { oops, BasePanel, UIDef, FormatUtil, CommonHelper, FarmModel, NetEvt, StringUtil, LoginModel } from "db://assets/GameFrame";
import ButtonEffect from "db://assets/GameFrame/Component/ButtonEffect";
const { ccclass, property } = _decorator;

@ccclass('FarmSellAllLandPanel')
export class FarmSellAllLandPanel extends BasePanel {
    @property(Label)
    seedNameLabel: Label = null;
    @property(Label)
    totalValueLabel: Label = null;
    @property(Label)
    totalLandCostLabel: Label = null;
    @property(Label)
    capitalProtectValueLabel: Label = null;
    @property(Label)
    totalInflateEarnedLabel: Label = null;
    @property(Label)
    descriptionLabel: Label = null;
    @property(Node)
    sellAllLandButton: Node = null;
    @property(Label)
    totalProfitLabelTitle: Label = null;

    private isClickSell: boolean = false;
    protected onShow(data?: any) {
        this.sellAllLandButton.active = false;
        FarmModel.inst.reqFarmSellAllLandInfo()
    }

    private onReqFarmSellAllLandInfo(NetEvt: NetEvt, data: any) {
        if (!oops.net.checkErrorCodeOK(data.error_code)) {
            CommonHelper.toast("farm_sell_all_land_info_failed", true)
            this.close()
            return
        }
        this.totalProfitLabelTitle.string = oops.language.getFormat("farm_asset_sell_total_protection", data.capital_protect_rate * 100)
        this.isClickSell = false;
        this.totalValueLabel.string = FormatUtil.convertGold(Number(data.sell_total_value))
        this.totalLandCostLabel.string = FormatUtil.convertGold(Number(data.total_land_cost))
        this.capitalProtectValueLabel.string = FormatUtil.convertGold(Number(data.capital_protect_value))
        this.totalInflateEarnedLabel.string = FormatUtil.convertGold(Number(data.total_inflate_earned))
        if (this.descriptionLabel != null) {
            const protectPercent = Math.round(data.capital_protect_rate * 100)
            this.descriptionLabel.string =
                oops.language.getLangByID("farm_asset_sell_desc_1") + "\n" +
                oops.language.getFormat("farm_asset_sell_desc_2", protectPercent)
        }

        //按钮显示(不可卖时，按钮变灰，不可点击)
        this.sellAllLandButton.getComponent(ButtonEffect).grayscale = (data.can_sell == 0 || oops.login.user_info.can_sell_land == 0);
        this.sellAllLandButton.getComponent(Button).interactable = (data.can_sell == 1 && oops.login.user_info.can_sell_land == 1);
        this.sellAllLandButton.getComponent(ButtonEffect).disabledEffect = (data.can_sell == 0 || oops.login.user_info.can_sell_land == 0);
        //内容显示
        this.sellAllLandButton.active = true;
    }

    private onReqFarmSellAllLand(NetEvt: NetEvt, data: any) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
            CommonHelper.toast("farm_sell_all_land_success", true)
            this.close()
        } else {
            CommonHelper.showMessageBoxBtn2(
                oops.language.getLangByID("farm_sell_all_land_failed_protection_exceeded"),
                () => {
                    this.close()
                }, null, null, null, true,
                oops.language.getLangByID("farm_sell_all_land_failed"))
        }
    }

    protected onInitEvent() {
        this.on(NetEvt.req_farm_sell_all_land, this.onReqFarmSellAllLand, this)
        this.on(NetEvt.req_farm_sell_all_land_info, this.onReqFarmSellAllLandInfo, this)
    }

    onClickSellAllLand() {
        if (this.isClickSell) {
            return
        }
        //二次提示弹窗
        CommonHelper.showMessageBoxBtn2(oops.language.getLangByID("farm_sell_all_land_tips"), () => {
            this.isClickSell = true
            FarmModel.inst.reqFarmSellAllLand()
        }, oops.language.getLangByID("farm_land_shop_sell"), () => { }, null)
    }

    onClickRule() {
        oops.ui.showUI(UIDef.FarmRulePanel)
    }
}


