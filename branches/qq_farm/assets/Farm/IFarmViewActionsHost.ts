/**
 * FarmViewActions 访问 FarmView 的宿主契约。
 */
export interface IFarmViewActionsHost {
    req_pick_up_map: Map<number, number>;
    is_req_upgrad_land: boolean;

    enterMyFarm(): void;
    isOneKeyGetBlocked(): boolean;
    beginOneKeyGetPending(): void;
}
