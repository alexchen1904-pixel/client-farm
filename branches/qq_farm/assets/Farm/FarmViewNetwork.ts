import { CommonHelper, EventMessage, FarmModel, InterEvt, NetEvt, oops } from 'db://assets/GameFrame';
import { FarmLand } from './FarmLand';
import { IFarmViewNetworkHost } from './IFarmViewNetworkHost';

/**
 * FarmView 网络/生命周期回调桥接。
 * 事件注册仍走宿主 GameComponent.on，hide 时由 BasePanel 统一 destroyEvent。
 */
export class FarmViewNetwork {
    private readonly host: IFarmViewNetworkHost;

    constructor(host: IFarmViewNetworkHost) {
        this.host = host;
    }

    register() {
        this.host.on(NetEvt.req_farm_open_up, this.C2SFarmOpenUp, this);
        this.host.on(NetEvt.req_farm_open_up_batch, this.C2SFarmOpenUpBatch, this);
        this.host.on(NetEvt.req_farm_upgrade_land, this.C2SFarmUpgradeLand, this);
        this.host.on(NetEvt.req_farm_sow, this.C2SFarmSow, this);
        this.host.on(NetEvt.req_farm_pick, this.C2SFarmPick, this);
        this.host.on(NetEvt.req_farm_sell_all_land, this.C2SFarmSellAllLand, this);
        this.host.on(NetEvt.req_farm_user_info, this.C2SVistUserInfo, this);
        this.host.on(NetEvt.push_farm_info, this.S2CFarmInfo, this);
        this.host.on(NetEvt.push_farm_seed_visibility, this.S2CFarmSeedVisibility, this);
        this.host.on(NetEvt.req_farm_pick_all, this.C2SFarmPickAll, this);
        this.host.on(NetEvt.req_farm_steal_all, this.C2SFarmStealAll, this);
        this.host.on(NetEvt.req_farm_use_fertilizer, this.C2SFarmUseFertilizer, this);
        this.host.on(NetEvt.req_backpack_data, this.C2SBackpackData, this);
        this.host.on(InterEvt.plant_mature, this.handlePlantMature, this);
        this.host.on(InterEvt.go_to_my_farm, this.handleGoToMyFarm, this);
        this.host.on(InterEvt.farm_guide_closed, this.handleFarmGuideClosed, this);
        this.host.on(EventMessage.GAME_ENTER, this.handleGameEnter, this);
        this.host.on(EventMessage.GAME_EXIT, this.handleGameExit, this);
        this.host.on(NetEvt.net_connect, this.handleNetConnect, this);
    }

    private handleFarmGuideClosed() {
        FarmModel.inst.setGoldPos(this.host.resolveGoldFlyTarget());
        this.host.topCurrency?.refreshMyInfo();
        this.host.enterMyFarm()
        this.host.scheduleFarmExtraUI();
    }

    private C2SFarmPickAll(_evt: string, args: any) {
        this.host.dealFarmPickOrStealAll(args, false);
    }

    private C2SFarmStealAll(_evt: string, args: any) {
        this.host.dealFarmPickOrStealAll(args, true);
    }

    private C2SFarmOpenUp(_evt: string, args: any) {
        if (!oops.net.checkErrorCodeOK(args.error_code)) {
            return;
        }
        for (let i = 0; i < this.host.lands.length; i++) {
            const land = this.host.lands[i];
            if (Number(land.land_info?.id) === Number(args.land_id)) {
                const info = this.host.getSyncLandInfo(land);
                if (info != null) {
                    land.updateLandInfo(info);
                } else {
                    land.onOpenLand();
                }
                break;
            }
        }
        this.host.updateOpenNode(FarmModel.inst.my_lands);
        this.host.updateOneKeyGetBtn();
    }

    private C2SFarmOpenUpBatch(_evt: string, args: any) {
        if (!oops.net.checkErrorCodeOK(args.error_code)) {
            return;
        }
        this.host.updateLandInfo(FarmModel.inst.my_lands);
        this.host.updateOpenNode(FarmModel.inst.my_lands);
        oops.bag.reqBagpackData();
    }

    private C2SFarmUpgradeLand(_evt: string, args: any) {
        this.host.is_req_upgrad_land = false;
        if (!oops.net.checkErrorCodeOK(args.error_code)) {
            oops.language.getLangByID(`error_code_${args.error_code}`);
            return;
        }
        for (let i = 0; i < this.host.lands.length; i++) {
            const land = this.host.lands[i];
            if (land.land_info.id == args.land_id) {
                land.onUpgradeLand();
                if (this.host.plantCDTips.node.active && this.host.plantCDTips.land == land) {
                    this.host.plantCDTips.hideTips();
                }
                if (this.host.plantTips.node.active && this.host.plantTips.land == land) {
                    this.host.plantTips.hideTips();
                }
                break;
            }
        }
        this.host.updateOneKeyGetBtn();
    }

    private C2SFarmSow(_evt: string, args: any) {
        if (!oops.net.checkErrorCodeOK(args.error_code)) {
            const land_id = args?.land_id ?? args?.land_info?.id;
            if (land_id != null) {
                this.host.req_seed_map.delete(land_id);
            } else {
                this.host.req_seed_map.clear();
            }
            return;
        }
        if (args.land_info != null) {
            const land_id = args.land_info.id;
            this.host.req_seed_map.delete(land_id);
            for (let i = 0; i < this.host.lands.length; i++) {
                const land = this.host.lands[i];
                if (land.land_info.id == land_id) {
                    land.onFarmSow(args);
                    this.host.updatePlantCountDown();
                    break;
                }
            }
            if (args.food_id != null) {
                this.host.seedNode?.reloadDatas();
            }
        }
    }

    private C2SFarmPick(_evt: string, args: any) {
        if (!oops.net.checkErrorCodeOK(args.error_code)) {
            const land_id = args?.land_info?.id ?? args?.land_id;
            if (land_id != null) {
                this.host.req_pick_up_map.delete(land_id);
                for (let i = 0; i < this.host.lands.length; i++) {
                    const land = this.host.lands[i];
                    if (land?.land_info?.id == land_id) {
                        land.refreshMatureUI();
                        break;
                    }
                }
            } else {
                this.host.req_pick_up_map.clear();
            }
            // 拖拽镰刀时错误回包往往早于 TOUCH_END，需主动收起跟随图标
            this.host.resetDragState();
            return;
        }
        if (args.land_info != null) {
            const land_id = args.land_info.id;
            this.host.req_pick_up_map.delete(land_id);
            for (let i = 0; i < this.host.lands.length; i++) {
                const land = this.host.lands[i];
                if (land.land_info.id == land_id) {
                    if (!FarmModel.inst.is_my_farm) {
                        land.updateLandInfo(args.land_info);
                        if (args.add_gold != null && Number(args.add_gold) > 0) {
                            land.playShellAnim(args.add_gold);
                        }
                    } else {
                        land.onPickUp(args);
                    }
                    break;
                }
            }
            this.host.updateOneKeyGetBtn();
        }
    }

    private C2SFarmSellAllLand(_evt: string, data: any) {
        if (!oops.net.checkErrorCodeOK(data.error_code)) {
            return;
        }
        for (let j = 0; j < data.land_list.length; j++) {
            const land_info = data.land_list[j];
            for (let i = 0; i < this.host.lands.length; i++) {
                const land = this.host.lands[i];
                if (land.land_info.id == land_info.id) {
                    land.onSellLand();
                    if (this.host.plantCDTips.node.active && this.host.plantCDTips.land == land) {
                        this.host.plantCDTips.hideTips();
                    }
                    if (this.host.plantTips.node.active && this.host.plantTips.land == land) {
                        this.host.plantTips.hideTips();
                    }
                }
            }
        }
        this.host.last_selected_land = null;
        this.host.updateOneKeyGetBtn();
    }

    private C2SVistUserInfo(_evt: string, data: any) {
        if (!oops.net.checkErrorCodeOK(data.error_code)) {
            CommonHelper.hideWaiting();
            if (FarmModel.inst.isReconnectingVisit()) {
                FarmModel.inst.clearReconnectVisitRestore();
                this.host.enterMyFarm();
            }
            oops.login.finishBackgroundReconnect();
            return;
        }
        FarmModel.inst.visit_bio = data;
        if (data.left_quota != null) {
            FarmModel.inst.setStealLeftQuota(data.left_quota);
        }
        this.host.updateStealCountUI();
    }

    private S2CFarmInfo(_evt: string, data: any) {
        if (data.uid == oops.login.user_info.uid) {
            if (FarmModel.inst.isReconnectingVisit()) {
                return;
            }
            this.host.enterMyFarm();
            if (oops.login.isReconnectFromBackground()) {
                oops.login.finishBackgroundReconnect();
            }
        } else {
            FarmModel.inst.clearReconnectVisitRestore();
            this.host.enterOtherFarm(data);
            CommonHelper.hideWaiting();
            oops.login.finishBackgroundReconnect();
        }
    }

    private S2CFarmSeedVisibility(_evt: string, data: any) {
        oops.log.logView('S2CFarmSeedVisibility: ' + data);
        this.host.refreshSeedVisibilityAfterPush();
    }

    private C2SFarmUseFertilizer(_evt: string, data: any) {
        if (!oops.net.checkErrorCodeOK(data.error_code)) {
            return;
        }
        for (let j = 0; j < data.land_list.length; j++) {
            const land_info = data.land_list[j];
            for (let i = 0; i < this.host.lands.length; i++) {
                const land = this.host.lands[i];
                if (land.land_info.id == land_info.id) {
                    land.onUseFertilizer(data);
                }
            }
        }
        oops.bag.setFertilizerCDEndTime(data.cd_end_time);
        oops.bag.setPropNum(data.prop_id, data.left_quantity);
        this.host.getFertilizerComponent().updateFertilizerInfo();
        this.host.plantTips.hideTips();
        this.host.plantCDTips.hideTips();
    }

    private C2SBackpackData(_evt: string, data: any) {
        if (!oops.net.checkErrorCodeOK(data.error_code)) {
            return;
        }
        this.host.getFertilizerComponent().updateFertilizerInfo();
    }

    private handlePlantMature(_evt: string, maturedLand?: FarmLand) {
        this.host.updateOneKeyGetBtn();
        if (!this.host.selectNode?.active || maturedLand == null) {
            return;
        }
        if (this.host.selectNode.parent === maturedLand.node) {
            this.host.showSelectOnLand(maturedLand);
            if (this.host.plantTips.node.active && this.host.plantTips.land === maturedLand) {
                this.host.plantTips.hideTips();
            }
        }
    }

    private handleGameEnter() {
        this.host.resetDragState();
    }

    private handleGameExit() {
        this.host.resetDragState();
    }

    private handleNetConnect() {
        this.host.resetDragState();
        this.host.clearReconnectLocks();
        if (FarmModel.inst.is_my_farm) {
            // 前台拜访中断：Rank 已 showWaiting，重连仍在自己农场须关掉（后台 Waiting 留给 finishBackgroundReconnect）
            if (!oops.login.isReconnectFromBackground()) {
                CommonHelper.hideWaiting();
            }
            this.host.refreshSeedPanelAfterReconnect();
            oops.bag.reqBagpackData();
            return;
        }
        const visit_bio = FarmModel.inst.visit_bio;
        if (visit_bio?.account_id == null) {
            if (oops.login.isReconnectFromBackground()) {
                oops.login.finishBackgroundReconnect();
                CommonHelper.hideWaiting();
            }
            return;
        }
        FarmModel.inst.beginReconnectVisitRestore();
        if (!oops.login.isReconnectFromBackground()) {
            CommonHelper.showWaiting();
        }
        FarmModel.inst.reqFarmUserInfo(visit_bio.account_id);
    }

    private handleGoToMyFarm() {
        this.host.onClickHome();
    }
}
