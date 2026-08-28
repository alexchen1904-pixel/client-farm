import { CommonHelper, Constant, FarmModel, oops } from '../GameFrame';
import { FarmLand } from './FarmLand';

/** 成熟地块是否可收割/偷取（自己农场恒 true；他人农场校验 can_steal + 等级，失败时 toast） */
export function canPickupMatureLand(land: FarmLand): boolean {
    if (land?.land_info?.state !== Constant.land_state.mature) {
        return false;
    }
    if (FarmModel.inst.is_my_farm) {
        return true;
    }
    if (land.land_info.can_steal == 0) {
        CommonHelper.toast('farm_pickup_not_steal', true);
        return false;
    }
    const seed_cfg = oops.config.getSeedCfg(land.land_info.food_id);
    if (seed_cfg != null && seed_cfg.need_level > oops.login.user_info.farm_level) {
        CommonHelper.toast('farm_pickup_level_limt', true);
        return false;
    }
    return true;
}
