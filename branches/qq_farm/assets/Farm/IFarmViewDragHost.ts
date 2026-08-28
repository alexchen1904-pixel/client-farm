import { Node, Sprite } from 'cc';
import { SeedNode } from './SeedNode';
import { FarmLand } from './FarmLand';

/**
 * FarmViewDrag 访问 FarmView 的宿主契约。
 */
export interface IFarmViewDragHost {
    node: Node;
    lands: FarmLand[];
    landRoot: Node;
    seedPos: Node;
    seedIcon: Sprite;
    pickUpIcon: Node;
    pickUpSpr: Sprite;
    seedNode: SeedNode;

    req_seed_map: Map<number, number>;
    req_pick_up_map: Map<number, number>;
    last_selected_land: FarmLand | null;

    getLandTypeToSeedList(): Map<number, number[]>;
    getLandTypeToSeedDic(): Map<number, Map<number, boolean>> | null;
    getSyncLandInfo(land: FarmLand): any;
    showSelectOnLand(land: FarmLand): void;
    resolveGoldFlyTarget(): Node | null;
    isPickAllPending(): boolean;
    onRecharge(): void;
}
