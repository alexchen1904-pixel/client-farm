/**
 * FarmViewSideUI 访问 FarmView 的宿主契约（仅需 Component 调度能力）。
 */
export interface IFarmViewSideUIHost {
    readonly isValid: boolean;
    scheduleOnce(callback: (...args: any[]) => void, delay?: number): void;
}
