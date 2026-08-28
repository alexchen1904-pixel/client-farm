import { Node, v3 } from 'cc';
import { FarmLand } from './FarmLand';

/** 农场土地块数量（与服务器 land.id 1~30 对应） */
export const FARM_LAND_SLOT_COUNT = 30;

/**
 * 各块地在 lands 容器下的本地坐标。
 * 由 FarmPanel.prefab 内原 land 节点 _lpos 导出，顺序与 lands 子节点 siblingIndex 一致。
 */
export const FARM_LAND_POSITIONS: ReadonlyArray<Readonly<{ x: number; y: number; z: number }>> = [
    { x: 0, y: 0, z: 0 },
    { x: -134, y: -74, z: 0 },
    { x: -268, y: -148, z: 0 },
    { x: -402, y: -222, z: 0 },
    { x: -536, y: -296, z: 0 },
    { x: 150, y: -77, z: 0 },
    { x: 16, y: -151, z: 0 },
    { x: -118, y: -225, z: 0 },
    { x: -252, y: -299, z: 0 },
    { x: -386, y: -373, z: 0 },
    { x: 300, y: -154, z: 0 },
    { x: 166, y: -228, z: 0 },
    { x: 32, y: -302, z: 0 },
    { x: -102, y: -376, z: 0 },
    { x: -236, y: -450, z: 0 },
    { x: 450, y: -231, z: 0 },
    { x: 316, y: -305, z: 0 },
    { x: 182, y: -379, z: 0 },
    { x: 48, y: -453, z: 0 },
    { x: -86, y: -527, z: 0 },
    { x: 600, y: -308, z: 0 },
    { x: 466, y: -382, z: 0 },
    { x: 332, y: -456, z: 0 },
    { x: 198, y: -530, z: 0 },
    { x: 64, y: -604, z: 0 },
    { x: 750, y: -385, z: 0 },
    { x: 616, y: -459, z: 0 },
    { x: 482, y: -533, z: 0 },
    { x: 348, y: -607, z: 0 },
    { x: 214, y: -681, z: 0 },
];

/** 将导出坐标应用到 lands 下各 Farmland/land 节点（按子节点顺序，对应 land.id = index + 1） */
export function applyFarmlandPositions(landParent: Node): void {
    if (landParent == null || !landParent.isValid) {
        return;
    }
    const children = landParent.children;
    const count = Math.min(FARM_LAND_POSITIONS.length, children.length);
    for (let i = 0; i < count; i++) {
        const pos = FARM_LAND_POSITIONS[i];
        children[i].setPosition(v3(pos.x, pos.y, pos.z));
    }
}

/** 从 lands 容器收集 FarmLand，按 siblingIndex 排序，保证与 land.id 下标一致 */
export function collectFarmlandsFromParent(landParent: Node): FarmLand[] {
    if (landParent == null || !landParent.isValid) {
        return [];
    }
    return landParent.getComponentsInChildren(FarmLand).sort(
        (a, b) => a.node.getSiblingIndex() - b.node.getSiblingIndex()
    );
}
