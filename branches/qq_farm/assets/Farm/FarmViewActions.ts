import { Toggle } from 'cc';
import { CommonHelper, Constant, FarmModel, oops, UIDef } from 'db://assets/GameFrame';
import { NativeHelper, NativeNavigatePage } from 'db://assets/GameFrame/NativePlatform';
import { IFarmViewActionsHost } from './IFarmViewActionsHost';

/** FarmView 按钮/ Toggle 点击处理（prefab 仍绑定 FarmView 上的同名方法）。 */
export class FarmViewActions {
    private readonly host: IFarmViewActionsHost;

    constructor(host: IFarmViewActionsHost) {
        this.host = host;
    }

    onClickOpen() {
        const cur_open_id = FarmModel.inst.getOpenLandId(FarmModel.inst.my_lands);
        oops.log.logView(`on click open ${cur_open_id}`);
        if (cur_open_id > 0) {
            const land_open_cfg = oops.config.getLandOpenCfg(cur_open_id);
            if (land_open_cfg != null) {
                if (oops.bag.getPropNum(1201) > 0) {
                    oops.ui.showUI(UIDef.FarmLevelUp, { cur_open_id: cur_open_id });
                    return;
                }
                if (oops.login.getGold() < land_open_cfg.reclamation_score) {
                    CommonHelper.toast('gold_insufficient_tips', true);
                    CommonHelper.showRechargeView(oops.language.getLangByID('upgrade_land_gold_insufficient_recharge'), () => {
                        oops.log.logView('onClickOpen recharge');
                        this.onClickRecharge();
                    }, oops.language.getLangByID('recharge_title'), true);
                    return;
                }
                FarmModel.inst.reqFarmOpenUp(cur_open_id);
            } else {
                oops.log.logView('onClickOpen land_open_cfg is nil ' + cur_open_id);
            }
        }
    }

    onClickLandUpgrade() {
        if (this.host.is_req_upgrad_land) {
            return;
        }
        if (FarmModel.inst.is_my_farm) {
            const land_infos = FarmModel.inst.my_lands;
            const cur_open_id = FarmModel.inst.getOpenLandId(land_infos);
            if (cur_open_id > 0) {
                const land_open_cfg = oops.config.getLandOpenCfg(cur_open_id);
                if (land_open_cfg != null) {
                    if (oops.bag.getPropNum(1201) > 0) {
                        oops.ui.showUI(UIDef.FarmLevelUp, { cur_open_id: cur_open_id });
                        return;
                    }
                    if (oops.login.getGold() < land_open_cfg.reclamation_score) {
                        CommonHelper.toast('gold_insufficient_tips', true);
                        CommonHelper.showRechargeView(oops.language.getLangByID('upgrade_land_gold_insufficient_recharge'), () => {
                            oops.log.logView('onClickOpen recharge');
                            this.onClickRecharge();
                        }, oops.language.getLangByID('recharge_title'), true);
                        return;
                    }
                    FarmModel.inst.reqFarmOpenUp(cur_open_id);
                } else {
                    oops.log.logView('onClickOpen land_open_cfg is nil ' + cur_open_id);
                }
            } else {
                const cur_upgade_land = FarmModel.inst.getUpgradeLandInfo(land_infos);
                if (cur_upgade_land != null) {
                    const land_cfg = oops.config.getLandTypeCfg(cur_upgade_land.level);
                    if (land_cfg != null) {
                        if (oops.login.getGold() < land_cfg.upgrade_score) {
                            CommonHelper.toast('gold_insufficient_tips', true);
                            CommonHelper.showRechargeView(oops.language.getLangByID('upgrade_land_gold_insufficient_recharge'), () => {
                                oops.log.logView('onClickOpen recharge');
                                this.onClickRecharge();
                            }, oops.language.getLangByID('recharge_title'), true);
                            return;
                        }
                    } else {
                        oops.log.logView('onClickOpen land_cfg is nil ' + JSON.stringify(cur_upgade_land));
                    }
                    if (cur_upgade_land.food_id != 0 && cur_upgade_land.state != Constant.land_state.empty) {
                        CommonHelper.showMessageBoxBtn2(oops.language.getLangByID('upgrade_land_plant_tips'), () => {
                            this.host.is_req_upgrad_land = true;
                            FarmModel.inst.reqFarmUpgradeLand(cur_upgade_land.id);
                        }, null, () => { }, null);
                    } else {
                        this.host.is_req_upgrad_land = true;
                        FarmModel.inst.reqFarmUpgradeLand(cur_upgade_land.id);
                    }
                } else {
                    CommonHelper.toast('upgrade_land_max', true);
                }
            }
        }
    }

    onClickLandShop() {
        CommonHelper.showUIWithWaiting(UIDef.FarmSellAllLand);
    }

    onClickHome() {
        FarmModel.inst.clearReconnectVisitRestore();
        this.host.enterMyFarm();
        FarmModel.inst.visit_bio = null;
        FarmModel.inst.setStealLeftQuota(null);
    }

    onToggleSound(toggle: Toggle) {
        oops.audio.switchMusic = toggle.isChecked;
        oops.audio.switchEffect = toggle.isChecked;
        oops.audio.save();
    }

    onToggleLanguage(toggle: Toggle) {
        if (toggle.isChecked) {
            oops.language.setLanguage('en');
        } else {
            oops.language.setLanguage('zh');
        }
    }

    onClickOneKeyGet() {
        oops.log.logView('onClickOneKeyGet');
        if (this.host.isOneKeyGetBlocked()) {
            return;
        }
        this.host.beginOneKeyGetPending();
        if (FarmModel.inst.is_my_farm) {
            FarmModel.inst.reqFarmPickAll();
        } else {
            FarmModel.inst.reqFarmStealAll(FarmModel.inst.cur_uid);
        }
    }

    onClickFertilizer() {
        const fertilizer_cd_end_time = oops.bag.getFertilizerCDEndTime();
        const server_time = oops.timer.getServerTime();
        const left_time = fertilizer_cd_end_time - server_time;
        if (left_time > 0) {
            CommonHelper.toast('farm_fertilizer_cd_tips', true);
            return;
        }
        const prop_num = oops.bag.getPropNum(3001);
        if (prop_num > 0) {
            FarmModel.inst.reqFarmUseFertilizer();
        } else {
            CommonHelper.toast('error_code_100003', true);
        }
    }

    onClickWarehouse() {
        CommonHelper.showUIWithWaiting(UIDef.FarmSeedShop);
    }

    onClickTask() {
        CommonHelper.showUIWithWaiting(UIDef.FarmTask);
    }

    onClickUpgrade() {
        CommonHelper.showUIWithWaiting(UIDef.UpgradeLand);
    }

    onClickRaiders() {
        CommonHelper.showUIWithWaiting(UIDef.FarmStrategy);
    }

    onClickCommission() {
        CommonHelper.showUIWithWaiting(UIDef.FarmCommission);
    }

    onClickHistory() {
        if (FarmModel.inst.is_my_farm) {
            CommonHelper.showUIWithWaiting(UIDef.GameHistory);
        }
    }

    onClickReward() {
        CommonHelper.showUIWithWaiting(UIDef.FarmRewardPanel);
    }

    onClickRecharge() {
        //club
        if (oops.login.account_type == Constant.account_type.club) {
            location.href = "gjavaobjectgclub://navigateToPage?NativeNavigatePage=" + NativeNavigatePage.jump_to_recharge;
            return;
        }

        //live
        if (NativeHelper.isApk()) {
            NativeHelper.navigateToPage(NativeNavigatePage.jump_to_recharge);
            return;
        }

        oops.log.logView(`navigateToPage skipped (not in app webview): ${NativeNavigatePage.jump_to_recharge}`);

    }
}
