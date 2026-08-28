import { _decorator, ProgressBar, Label } from 'cc';
const { ccclass, property } = _decorator;
import { oops, UIDef, BasePanel, NetEvt, FarmModel, GameUtil, ShareModel, CommonHelper } from "db://assets/GameFrame";
import { FarmEnterPreloader } from "db://assets/GameFrame/Loader/FarmEnterPreloader";

/** 资源加载失败后自动重试间隔（秒） */
const LOAD_RETRY_DELAY_SEC = 2;
/** 进度长时间无变化视为卡死（秒），略大于浏览器单请求超时 */
const LOAD_STALL_TIMEOUT_SEC = 35;
/** 卡死检测轮询间隔（秒） */
const LOAD_STALL_CHECK_INTERVAL_SEC = 5;
/** 阶段 A indeterminate 动画周期（秒） */
const INDETERMINATE_CYCLE_SEC = 1.6;
/** indeterminate 在 0~20% 区间内摆动的幅度 */
const INDETERMINATE_SWING = 0.14;

/** Loading 提示文案阶段（与进度/网络状态对应） */
enum LoadingPromptStage {
    Config = 0,
    FarmUI = 1,
    Textures = 2,
    Finishing = 3,
    SyncData = 4,
}

@ccclass('LoadingView')
export class LoadingView extends BasePanel {
    @property(Label)
    promptLabel: Label = null!;
    @property(ProgressBar)
    progressBar: ProgressBar = null!;

    private progress: number = 0;
    private is_get_all_data: boolean;
    private is_load_res_complete: boolean;
    private _indeterminate = false;
    private _indeterminatePhase = 0;
    /** 当前提示阶段，避免同文案重复解析 langKey */
    private _promptStage = -1;
    /** 上次进度变化时间，用于检测网络恢复后仍卡死 */
    private _lastProgressAt = 0;
    private _stallCheckCallback: (() => void) | null = null;

    start() {
        this.is_get_all_data = FarmModel.inst.my_lands != null;
        this.loadRes();
    }

    protected onInitEvent() {
        super.onInitEvent();
        this.on(NetEvt.push_farm_info, this.s2cPushFarmInfo, this);
    }

    update(dt: number) {
        if (!this._indeterminate || !this.isValid) {
            return;
        }
        this._indeterminatePhase += dt;
        const cycle = INDETERMINATE_CYCLE_SEC;
        const t = (this._indeterminatePhase % cycle) / cycle;
        const wave = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
        const earlyMax = FarmEnterPreloader.PROGRESS_EARLY_MAX;
        const center = earlyMax * 0.5;
        const halfSwing = Math.min(INDETERMINATE_SWING, center) * 0.9;
        const p = center - halfSwing + wave * (halfSwing * 2);
        this.progressBar.progress = p;
    }

    private s2cPushFarmInfo() {
        this.is_get_all_data = true;
        // 加载页期间切后台重连：push 已到即可关 waiting，不必等 15s fallback
        if (oops.login.isReconnectFromBackground()) {
            oops.login.finishBackgroundReconnect();
        }
        this.refreshLoadingPrompt(this.progress, this._indeterminate);
        this.tryEnterFarm();
    }

    private loadRes() {
        this.setIndeterminate(false);
        this.progress = 0;
        this.progressBar.progress = 0;
        this._promptStage = -1;
        this.touchProgressActivity();
        this.startStallWatch();

        FarmEnterPreloader.ensureAssetsReady(
            (finished, total) => {
                if (!this.isValid || this._indeterminate) {
                    return;
                }
                const ratio = FarmEnterPreloader.mapAssetsProgress(finished, total);
                if (ratio > this.progress) {
                    this.progress = ratio;
                    this.progressBar.progress = ratio;
                    this.touchProgressActivity();
                }
                this.refreshLoadingPrompt(this.progress, false);
            },
            (waiting) => {
                if (!this.isValid) {
                    return;
                }
                this.setIndeterminate(waiting);
                if (!waiting && this.progress < FarmEnterPreloader.PROGRESS_EARLY_MAX) {
                    this.progress = FarmEnterPreloader.PROGRESS_EARLY_MAX;
                    this.progressBar.progress = this.progress;
                    this.touchProgressActivity();
                }
                this.refreshLoadingPrompt(this.progress, waiting);
            },
        ).then(() => {
            if (!this.isValid) {
                return;
            }
            this.stopStallWatch();
            this.setIndeterminate(false);
            if (this.progress < 1) {
                this.progress = 1;
                this.progressBar.progress = 1;
            }
            if (oops.login.user_info) {
                oops.login.user_info.farm_level = GameUtil.getFarmLevel(oops.login.user_info.farm_exp);
            }
            oops.log.logView("Loading complete");
            this.is_load_res_complete = true;
            this.refreshLoadingPrompt(1, false);
            this.tryEnterFarm();
        }).catch((err) => {
            this.onLoadResFailed(err);
        });
    }

    /** 按阶段 A/B 进度与农场数据就绪状态切换提示文案，并附带进度条百分比 */
    private refreshLoadingPrompt(progressRatio: number, indeterminate: boolean) {
        if (!this.promptLabel?.isValid) {
            return;
        }
        let stage: LoadingPromptStage;
        if (indeterminate) {
            stage = LoadingPromptStage.Config;
        } else if (!this.is_load_res_complete) {
            if (progressRatio < 0.35) {
                stage = LoadingPromptStage.FarmUI;
            } else if (progressRatio < 0.75) {
                stage = LoadingPromptStage.Textures;
            } else {
                stage = LoadingPromptStage.Finishing;
            }
        } else if (!this.is_get_all_data) {
            stage = LoadingPromptStage.SyncData;
        } else {
            return;
        }
        const langKeys: Record<LoadingPromptStage, string> = {
            [LoadingPromptStage.Config]: "loading_load_config",
            [LoadingPromptStage.FarmUI]: "loading_load_farm",
            [LoadingPromptStage.Textures]: "loading_load_textures",
            [LoadingPromptStage.Finishing]: "loading_load_textures",
            [LoadingPromptStage.SyncData]: "loading_sync_data",
        };
        const baseText = oops.language.getLangByID(langKeys[stage]);
        const percentText = indeterminate ? "" : ` ${this.formatLoadingPercent(progressRatio)}`;
        const text = baseText + percentText;
        if (stage === this._promptStage && text === this.promptLabel.string) {
            return;
        }
        this._promptStage = stage;
        this.promptLabel.string = text;
    }

    private formatLoadingPercent(progressRatio: number): string {
        const percent = Math.min(100, Math.max(0, Math.floor(progressRatio * 100)));
        return `${percent}%`;
    }

    private setIndeterminate(active: boolean) {
        this._indeterminate = active;
        if (active) {
            this._indeterminatePhase = 0;
        }
    }

    /** 资源加载失败：提示用户并自动重试，避免永久卡在 Loading */
    private onLoadResFailed(err: unknown) {
        if (!this.isValid) {
            return;
        }
        this.stopStallWatch();
        oops.log.logView("Loading resource failed: " + String(err));
        FarmEnterPreloader.resetStuckPreload();
        this.setIndeterminate(false);
        this.is_load_res_complete = false;
        this.progress = 0;
        this.progressBar.progress = 0;
        this._promptStage = -1;
        CommonHelper.toast("unstable_network_login_1", true);
        this.promptLabel.string = oops.language.getLangByID("loading_and_waiting");
        this.scheduleOnce(() => {
            if (this.isValid) {
                this.loadRes();
            }
        }, LOAD_RETRY_DELAY_SEC);
    }

    private touchProgressActivity() {
        this._lastProgressAt = Date.now();
    }

    /** 网络差导致 Cocos 加载无回调时，进度条会停住；超时后强制重试 */
    private startStallWatch() {
        this.stopStallWatch();
        this.touchProgressActivity();
        this._stallCheckCallback = () => {
            if (!this.isValid || this.is_load_res_complete) {
                this.stopStallWatch();
                return;
            }
            if (Date.now() - this._lastProgressAt >= LOAD_STALL_TIMEOUT_SEC * 1000) {
                oops.log.logView("Loading stalled, retrying after poor network");
                this.onLoadResFailed(new Error("loading stalled"));
                return;
            }
            this.scheduleOnce(this._stallCheckCallback!, LOAD_STALL_CHECK_INTERVAL_SEC);
        };
        this.scheduleOnce(this._stallCheckCallback, LOAD_STALL_CHECK_INTERVAL_SEC);
    }

    private stopStallWatch() {
        if (this._stallCheckCallback) {
            this.unschedule(this._stallCheckCallback);
            this._stallCheckCallback = null;
        }
    }

    protected onDispose() {
        this.stopStallWatch();
        super.onDispose();
    }

    private tryEnterFarm() {
        if (!this.isValid) return;
        if (this.is_get_all_data && this.is_load_res_complete) {
            this.goToFarm();
        }
    }

    private goToFarm() {
        // 判断是否从后台恢复
        if (oops.login.isReconnectFromBackground()) {
            oops.login.finishBackgroundReconnect();
        }
        // 背包数据请求
        oops.bag.reqBagpackData();
        // 客服配置请求
        ShareModel.inst.reqGetCustomerServiceConfig();
        // 隐藏加载界面
        oops.ui.hideUI(UIDef.UILoading);
        // 显示农场界面
        oops.ui.showUI(UIDef.Farm);
    }
}
