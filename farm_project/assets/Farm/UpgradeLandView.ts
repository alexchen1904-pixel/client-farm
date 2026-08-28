import { _decorator, color, Component, Label, Node, Sprite, SpriteFrame, Toggle, ToggleContainer } from 'cc';
import { oops, BasePanel, FormatUtil, LoginModel, CommonHelper, FarmModel, Constant, GameUtil } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

@ccclass('UpgradeLandView')
export class UpgradeLandView extends BasePanel {
    @property(Sprite)
    land: Sprite
    @property(Sprite)
    food: Sprite
    @property(Label)
    landName: Label
    @property(Label)
    tips: Label
    @property(Sprite)
    landIcon: Sprite
    @property(Label)
    landNum: Label
    @property(Label)
    upgradeBtnLbl: Label
    @property(Label)
    tips2: Label
    @property(ToggleContainer)
    toggleGroup: ToggleContainer
    @property(Node)
    upgradeBtnMask: Node

    private tabIndex = 0
    protected onShow(args?: any): void {
        this.switchTab(0)
    }

    private updateLandInfo() {
        let land_id = this.tabIndex + 2
        let my_lands = FarmModel.inst.my_lands
        let cur_num = 0
        for (let i = 0; i < my_lands.length; i++) {
            if (my_lands[i].level == land_id) {
                cur_num += 1
            }
        }
        this.landNum.string = `x${cur_num}`
    }
    private switchTab(idx) {
        this.tabIndex = idx
        let land_id = this.tabIndex + 2
        let land_cfg = oops.config.getLandTypeCfg(land_id)

        //这里是0.9升级价格，需要修改
        this.tips.string = oops.language.getFormat("upgrade_land_des" + land_id, FormatUtil.convertGold(land_cfg.upgrade_score * 0.9))
        this.upgradeBtnLbl.string = oops.language.getFormat("upgrade_btn_name", oops.language.getLangByID("land_name_" + land_id))
        oops.res.loadSpriteFrame(this.landIcon, "texture/farmLand", "landtype" + land_id, Constant.bundle_type.Farm)
        this.landName.string = oops.language.getLangByID("land_name_" + land_id)
        this.tips2.string = oops.language.getFormat("upgrade_land_cost", oops.language.getLangByID("land_name_" + land_id), FormatUtil.convertGold(land_cfg.upgrade_score))
        this.updateLandInfo()
        let cur_upgade_land = FarmModel.inst.getUpgradeLandInfo(FarmModel.inst.my_lands)
        if (cur_upgade_land != null) {
            this.upgradeBtnMask.active = cur_upgade_land.level != this.tabIndex + 1
        } else {
            this.upgradeBtnMask.active = true
        }

        let food_id_ary = [1049, 1050, 1051, 1052, 1053, 1057]
        oops.res.loadSpriteFrame(this.food, "texture/farmFood", "food_2_" + food_id_ary[this.tabIndex], Constant.bundle_type.Farm)
        oops.res.loadSpriteFrame(this.land, "texture/farmLand", "landtype" + land_id, Constant.bundle_type.Farm)
    }
    onClickToggle(toggle: Toggle, customData: any) {
        let index = this.toggleGroup.toggleItems.indexOf(toggle)
        if (index == this.tabIndex) {
            return
        }
        this.switchTab(index)
    }
    onClickUpgrade() {
        let land_id = this.tabIndex + 2
        let cur_upgade_land = FarmModel.inst.getUpgradeLandInfo(FarmModel.inst.my_lands)
        if (cur_upgade_land != null) {
            if (cur_upgade_land.level != (land_id - 1)) {
                return
            }
            let land_cfg = oops.config.getLandTypeCfg(cur_upgade_land.level)
            if (land_cfg != null) {
                if (oops.login.getGold() < land_cfg.upgrade_score) {
                    CommonHelper.toast("gold_insufficient_tips", true)
                    CommonHelper.showRechargeView(oops.language.getLangByID("upgrade_land_gold_insufficient_recharge"), () => {
                        oops.log.logView("onClickUpgrade recharge")
                        this.close()
                    }, oops.language.getLangByID("recharge_title"), true)
                    return
                }
            } else {
                oops.log.logView("onClickUpgrade land_cfg is nil " + JSON.stringify(cur_upgade_land))
            }
            //如果土地上有作物，需要提示
            if (cur_upgade_land.food_id != 0 && cur_upgade_land.state != Constant.land_state.empty) {
                CommonHelper.showMessageBoxBtn2(oops.language.getLangByID("upgrade_land_plant_tips"), () => {
                    FarmModel.inst.reqFarmUpgradeLand(cur_upgade_land.id)
                }, null, () => { }, null);
            } else {
                FarmModel.inst.reqFarmUpgradeLand(cur_upgade_land.id)
            }
            //FarmModel.inst.reqFarmUpgradeLand(cur_upgade_land.id)
            this.close()
        }
    }
}


