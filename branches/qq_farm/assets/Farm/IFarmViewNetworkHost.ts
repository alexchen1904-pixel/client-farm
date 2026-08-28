import { Node } from 'cc';
import { TopCurrency } from 'db://assets/Farm/TopCurrency';
import { FarmLand } from './FarmLand';
import { FarmFertilizer } from './FarmFertilizer';
import { PlantCDTips } from './PlantCDTips';
import { PlantTipsComp } from './PlantTipsComp';
import { SeedNode } from './SeedNode';

/**
 * FarmViewNetwork 访问 FarmView 的宿主契约。
 * FarmView 实现此接口；网络回调逻辑在 FarmViewNetwork 中，prefab 仍只挂 FarmView。
 */
export interface IFarmViewNetworkHost {
    on(event: string, listener: (...args: any[]) => void, context: any): void;

    lands: FarmLand[];
    req_seed_map: Map<number, number>;
    req_pick_up_map: Map<number, number>;
    is_req_upgrad_land: boolean;
    last_selected_land: FarmLand | null;

    plantTips: PlantTipsComp;
    plantCDTips: PlantCDTips;
    seedNode: SeedNode;
    landShopBtn: Node;
    fertilizerBtn: Node;
    topCurrency: TopCurrency;
    selectNode: Node;

    enterMyFarm(): void;
    enterOtherFarm(data: any): void;
    updateOpenNode(land_infos: any): void;
    updateLandInfo(land_infos: any): void;
    updateOneKeyGetBtn(): void;
    updatePlantCountDown(): void;
    updateStealCountUI(): void;
    getSyncLandInfo(land: FarmLand): any;
    showSelectOnLand(land: FarmLand): void;
    resolveGoldFlyTarget(): Node | null;
    scheduleFarmExtraUI(): void;
    resetDragState(): void;
    onClickHome(): void;
    dealFarmPickOrStealAll(args: any, isStealAll: boolean): void;
    refreshSeedVisibilityAfterPush(): void;
    /** WS 重连后：清锁、刷新种子栏（自己农场） */
    clearReconnectLocks(): void;
    refreshSeedPanelAfterReconnect(): void;
    getFertilizerComponent(): FarmFertilizer;
}
