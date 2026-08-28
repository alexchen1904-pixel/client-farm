import { FarmModel, oops, UIDef } from 'db://assets/GameFrame';
import { FarmRankView } from './FarmRankView';
import { IFarmViewSideUIHost } from './IFarmViewSideUIHost';
import { InvitePanel } from './InvitePanel';

/**
 * 广播 / 邀请 / 排行榜等延迟侧栏 UI。
 * 首屏后 defer 加载，任务跳转可走 ensureFarmExtraUI 立即加载。
 */
export class FarmViewSideUI {
    private static readonly FARM_EXTRA_UI_DEFER_SEC = 0.5;

    private readonly host: IFarmViewSideUIHost;
    private _loaded = false;
    private _loading = false;
    private _readyCallbacks: Array<() => void> = [];
    private _scheduleToken = 0;

    constructor(host: IFarmViewSideUIHost) {
        this.host = host;
    }

    /** 任务跳转等：农场团队邀请面板未展开时自动打开 */
    tryOpenInvitePanel() {
        this.ensureFarmExtraUI(() => {
            oops.ui.getUI<InvitePanel>(UIDef.FarmInvite)?.tryOpenPanel();
        });
    }

    /** 任务跳转等：排行榜侧栏未展开时自动打开（如 steal 偷取任务） */
    tryOpenRankPanel() {
        this.ensureFarmExtraUI(() => {
            oops.ui.getUI<FarmRankView>(UIDef.FarmRank)?.tryOpenPanel();
        });
    }

    /** 首帧渲染完成后延迟加载广播/排行榜，避免阻塞农场首屏 */
    scheduleFarmExtraUI() {
        if (this._loaded || this._loading) {
            return;
        }
        const token = ++this._scheduleToken;
        this.host.scheduleOnce(() => {
            if (!this.host.isValid || this._loaded || this._loading || token !== this._scheduleToken) {
                return;
            }
            this.host.scheduleOnce(() => {
                if (!this.host.isValid || this._loaded || this._loading || token !== this._scheduleToken) {
                    return;
                }
                this.showFarmExtraUI();
            }, FarmViewSideUI.FARM_EXTRA_UI_DEFER_SEC);
        }, 0);
    }

    /** 任务跳转等需立即展示侧栏/广播时调用 */
    ensureFarmExtraUI(onReady?: () => void) {
        if (this._loaded) {
            onReady?.();
            return;
        }
        this._scheduleToken++;
        this.showFarmExtraUI(onReady);
    }

    /** 进入自己农场后重试侧栏「My Team」头像 */
    retryInviteSelfHead() {
        oops.ui.getUI<InvitePanel>(UIDef.FarmInvite)?.retrySelfHead();
    }

    /** 邀请侧栏：仅在自己农场显示入口（排行榜始终可见） */
    updateExtraSidePanels() {
        oops.ui.getUI<InvitePanel>(UIDef.FarmInvite)?.setSideEntryVisible(FarmModel.inst.is_my_farm);
    }

    /** 面板关闭时取消延迟并隐藏侧栏 UI */
    dispose() {
        this._scheduleToken++;
        this._readyCallbacks = [];
        oops.ui.hideUI(UIDef.FarmRank);
        oops.ui.hideUI(UIDef.FarmInvite);
        oops.ui.hideUI(UIDef.BroadCast);
    }

    private showFarmExtraUI(onReady?: () => void) {
        if (this._loaded) {
            onReady?.();
            return;
        }
        if (onReady) {
            this._readyCallbacks.push(onReady);
        }
        if (this._loading) {
            return;
        }
        this._loading = true;
        let pending = 0;
        const finish = () => {
            this._loading = false;
            if (!this.host.isValid) {
                this._readyCallbacks = [];
                return;
            }
            this._loaded = true;
            this.updateExtraSidePanels();
            const callbacks = this._readyCallbacks;
            this._readyCallbacks = [];
            for (const cb of callbacks) {
                cb();
            }
        };
        const checkDone = () => {
            pending--;
            if (pending <= 0) {
                finish();
            }
        };
        if (!oops.ui.isShowing(UIDef.BroadCast)) {
            pending++;
            oops.ui.showUI(UIDef.BroadCast, null, checkDone);
        }
        if (!oops.ui.isShowing(UIDef.FarmInvite)) {
            pending++;
            oops.ui.showUI(UIDef.FarmInvite, null, checkDone);
        }
        if (!oops.ui.isShowing(UIDef.FarmRank)) {
            pending++;
            oops.ui.showUI(UIDef.FarmRank, null, checkDone);
        }
        if (pending === 0) {
            finish();
        }
    }
}
