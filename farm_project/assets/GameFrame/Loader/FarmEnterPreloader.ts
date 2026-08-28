import { JsonAsset, Prefab, SpriteFrame } from "cc";
import { oops } from "../Oops";
import { Constant } from "../Constant";

const FARM_BUNDLE = Constant.bundle_type.Farm;
/** 农场主界面 prefab，进入游戏首屏唯一必需的 UI 资源 */
const FARM_PANEL = "ui/FarmPanel";

/**
 * 进入农场首屏所需的贴图目录（整目录预加载）。
 * farmHall 仅预加载首屏少量贴图，见 FARM_HALL_FIRST_SCREEN。
 */
const FARM_TEXTURE_DIRS = [
    "texture/farmLand",   // 各等级土地
    "texture/farmFood",   // 作物生长/成熟/收割
    "texture/farmSeed",   // 种子栏 / 拖拽图标（auto-atlas）
    "texture/farmHead",   // face_id 默认头像图集 touxiang
];

/** 首屏动态加载的 farmHall 贴图（对应 loadSpriteFrame 的 path + name） */
const FARM_HALL_FIRST_SCREEN: ReadonlyArray<{ dir: string; name: string }> = [
    { dir: "texture/farmHall", name: "head_def" },    // 图集缺失时的头像兜底
    { dir: "texture/farmHall", name: "farm_main1" },  // 自家成熟收割图标
    { dir: "texture/farmHall", name: "farm_main3" },  // 访客偷取图标
    { dir: "texture/farmHall", name: "xing0_resized" }, // 图标星光闪烁
    { dir: "texture/farmHall", name: "huaban" },        // 图标星光旋转底板
];

/** 进入农场前必须就绪的配置项（oops.config 上的属性名） */
const REQUIRED_CONFIG_KEYS = [
    "farm_land_config",
    "seed_config",
    "farm_level_config",
];

/** 单次资源任务超时（网络差时 Cocos 回调可能永不触发） */
const LOAD_TIMEOUT_MS = 30000;

/** 进度回调：finished/total 表示阶段 B 细粒度进度（total 固定为 PHASE_B_PROGRESS_SCALE） */
type ProgressListener = (finished: number, total: number) => void;
/** 阶段 A 等待回调：true 表示正在等待 config + bundle，LoadingView 可显示 indeterminate */
type EarlyWaitingListener = (waiting: boolean) => void;

/**
 * 农场进入前资源预加载器。
 *
 * 调用时机：
 * 1. AppEntry.startBusinessFlow —— startEarlyPreload（阶段 A），与 WS 连接/登录并行
 * 2. LoadingView.start —— ensureAssetsReady（阶段 B），进度条映射为 A 20% + B 80%
 *
 * 加载策略：
 * - 阶段 A：Json/Config 与 Farm bundle 并行下载（进度条前 20%，等待期间 indeterminate）
 * - 阶段 B：FarmPanel + farmLand/farmFood/farmSeed 目录 + farmHall 首屏贴图（进度条 20%~100%，按子任务权重与 onProgress 平滑推进）
 */
export class FarmEnterPreloader {
    /** Loading 进度条：阶段 A 占 0~20% */
    static readonly PROGRESS_EARLY_MAX = 0.2;
    /** Loading 进度条：阶段 B 占 20%~100% */
    static readonly PROGRESS_ASSETS_WEIGHT = 0.8;
    /** 阶段 B 对内进度刻度（finished/total，便于 LoadingView 细粒度刷新） */
    private static readonly PHASE_B_PROGRESS_SCALE = 100;
    /** 阶段 B 各子任务权重（有贴图预加载时，合计为 1） */
    private static readonly PHASE_B_WEIGHTS = {
        panel: 0.12,
        land: 0.32,
        food: 0.32,
        seed: 0.12,
        hall: 0.12,
    } as const;
    /** 阶段 A：配置 + bundle */
    private static _earlyPromise: Promise<void> | null = null;
    /** 阶段 A 代次：超时重试时作废进行中的 runEarlyPreload */
    private static _earlyGeneration = 0;
    /** 阶段 B：FarmPanel + 贴图 */
    private static _assetsPromise: Promise<void> | null = null;
    /** 阶段 B 代次：超时重试时作废进行中的 runAssetsPreload */
    private static _assetsGeneration = 0;
    /** 配置表是否已写入 oops.config（避免重复 init） */
    private static _configApplied = false;
    /** 阶段 A 是否已全部完成 */
    private static _earlyComplete = false;
    /** 阶段 B 是否已全部完成 */
    private static _assetsApplied = false;
    /** 阶段 B 各子任务进度 0~1 */
    private static _segmentProgress = { panel: 0, land: 0, food: 0, seed: 0, hall: 0 };
    /** 阶段 B 已上报的对内进度 finished（单调递增） */
    private static _phaseBReported = 0;
    /** LoadingView 等订阅阶段 B 进度的回调集合 */
    private static _progressListeners = new Set<ProgressListener>();
    /** 阶段 A 等待状态订阅 */
    private static _earlyWaitingListeners = new Set<EarlyWaitingListener>();
    private static _earlyWaiting = false;

    /** 是否预加载贴图 */
    private static shouldPreloadTextures(): boolean {
        //有token才预加载贴图
        let token = oops.config.query?.getwebInAppConfig()?.token;
        return token != null && token !== "";
    }

    /**
     * 无有效登录信息时跳过贴图预加载（如编辑器未登录预览）；
     * 已登录则预加载首屏必需贴图，避免闪图。
     */
    private static getTextureDirsToPreload(): string[] {
        return this.shouldPreloadTextures() ? FARM_TEXTURE_DIRS : [];
    }

    private static resetPhaseBProgress(): void {
        this._segmentProgress = { panel: 0, land: 0, food: 0, seed: 0, hall: 0 };
        this._phaseBReported = 0;
        this.notifyPhaseBProgress(0);
    }

    /** 按子任务权重汇总阶段 B 进度并单调上报 */
    private static recomputePhaseBProgress(): void {
        let ratio: number;
        if (!this.shouldPreloadTextures()) {
            ratio = this._segmentProgress.panel;
        } else {
            const w = this.PHASE_B_WEIGHTS;
            ratio =
                this._segmentProgress.panel * w.panel +
                this._segmentProgress.land * w.land +
                this._segmentProgress.food * w.food +
                this._segmentProgress.seed * w.seed +
                this._segmentProgress.hall * w.hall;
        }
        const finished = Math.min(
            this.PHASE_B_PROGRESS_SCALE,
            Math.floor(ratio * this.PHASE_B_PROGRESS_SCALE),
        );
        if (finished <= this._phaseBReported) {
            return;
        }
        this._phaseBReported = finished;
        this.notifyPhaseBProgress(finished);
    }

    private static notifyPhaseBProgress(finished: number): void {
        const total = this.PHASE_B_PROGRESS_SCALE;
        for (const listener of this._progressListeners) {
            listener(finished, total);
        }
    }

    private static setSegmentProgress(
        segment: "panel" | "land" | "food" | "seed" | "hall",
        ratio: number,
    ): void {
        this._segmentProgress[segment] = Math.min(1, Math.max(0, ratio));
        this.recomputePhaseBProgress();
    }

    /**
     * 提前启动阶段 A（幂等，仅首次有效）。
     * 在 AppEntry.startBusinessFlow 中调用，使 bundle 下载与网络握手重叠，缩短总等待时间。
     */
    static startEarlyPreload(): void {
        if (this._earlyPromise) {
            return;
        }
        this._earlyPromise = this.runEarlyPreload().catch((err) => {
            this.onEarlyPreloadFailed(err);
            return Promise.reject(err);
        });
    }

    /**
     * 等待阶段 B 完成，进度条仅反映 FarmPanel + 贴图预加载。
     * 若阶段 A 尚未启动会自动补启；阶段 A 可能已在登录期间完成。
     */
    static ensureAssetsReady(
        onProgress?: ProgressListener,
        onEarlyWaiting?: EarlyWaitingListener,
    ): Promise<void> {
        if (!this._earlyPromise) {
            this.startEarlyPreload();
        }
        if (this._assetsApplied) {
            if (onEarlyWaiting) {
                onEarlyWaiting(false);
            }
            if (onProgress) {
                const scale = this.PHASE_B_PROGRESS_SCALE;
                onProgress(scale, scale);
            }
            return Promise.resolve();
        }
        let unsubscribeProgress: (() => void) | null = null;
        let unsubscribeEarly: (() => void) | null = null;
        if (onEarlyWaiting) {
            unsubscribeEarly = this.onEarlyWaiting(onEarlyWaiting);
        }
        if (onProgress) {
            unsubscribeProgress = this.onProgress(onProgress);
        }
        if (!this._assetsPromise) {
            this.resetPhaseBProgress();
            this._assetsPromise = this.runAssetsPreload().catch((err) => {
                this.onAssetsPreloadFailed(err);
                return Promise.reject(err);
            });
        }
        const cleanup = () => {
            unsubscribeProgress?.();
            unsubscribeEarly?.();
        };
        return this._assetsPromise!.then(
            () => {
                cleanup();
            },
            (err) => {
                cleanup();
                return Promise.reject(err);
            }
        );
    }

    /**
     * 等待全部预加载完成（阶段 A + B）。
     * @deprecated 请使用 ensureAssetsReady；保留以兼容旧调用
     */
    static ensureReady(onProgress?: ProgressListener): Promise<void> {
        return this.ensureAssetsReady(onProgress);
    }

    /** 将阶段 B 步进进度映射到 Loading 进度条 20%~100% */
    static mapAssetsProgress(finished: number, total: number): number {
        const assetsRatio = total > 0 ? finished / total : 0;
        return this.PROGRESS_EARLY_MAX + this.PROGRESS_ASSETS_WEIGHT * assetsRatio;
    }

    /** 预加载是否已全部完成（阶段 A + B） */
    static isComplete(): boolean {
        return this._earlyPromise != null && this._assetsApplied;
    }

    /**
     * 加载卡住时由 LoadingView 调用：作废进行中的 Promise，以便重新发起下载。
     * 网络恢复后若旧请求永不回调，ensureAssetsReady 会复用挂起的 Promise 导致永久卡死。
     */
    static resetStuckPreload(): void {
        if (!this._earlyComplete && this._earlyPromise) {
            this.onEarlyPreloadFailed(new Error("stuck early preload"));
        }
        if (!this._assetsApplied && this._assetsPromise) {
            this.onAssetsPreloadFailed(new Error("stuck assets preload"));
        }
    }

    /** 阶段 A 失败：清空 Promise 以便重试 */
    private static onEarlyPreloadFailed(err: unknown): void {
        console.error("FarmEnterPreloader early failed:", err);
        this._earlyGeneration++;
        this._earlyPromise = null;
        this._earlyComplete = false;
        this.setEarlyWaiting(false);
    }

    /** 阶段 B 失败：清空 Promise 以便 LoadingView 重试 */
    private static onAssetsPreloadFailed(err: unknown): void {
        console.error("FarmEnterPreloader assets failed:", err);
        this._assetsGeneration++;
        this._assetsPromise = null;
        this._phaseBReported = 0;
        this._segmentProgress = { panel: 0, land: 0, food: 0, seed: 0, hall: 0 };
    }

    private static withLoadTimeout<T>(label: string, promise: Promise<T>, ms = LOAD_TIMEOUT_MS): Promise<T> {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
                reject(new Error(`FarmEnterPreloader timeout: ${label}`));
            }, ms);
            promise.then(
                (value) => {
                    clearTimeout(timer);
                    resolve(value);
                },
                (err) => {
                    clearTimeout(timer);
                    reject(err);
                },
            );
        });
    }

    /** 注册进度监听，返回取消订阅函数 */
    private static onProgress(listener: ProgressListener): () => void {
        this._progressListeners.add(listener);
        listener(this._phaseBReported, this.PHASE_B_PROGRESS_SCALE);
        return () => {
            this._progressListeners.delete(listener);
        };
    }

    /** 注册阶段 A 等待监听，返回取消订阅函数 */
    private static onEarlyWaiting(listener: EarlyWaitingListener): () => void {
        this._earlyWaitingListeners.add(listener);
        listener(this._earlyWaiting);
        return () => {
            this._earlyWaitingListeners.delete(listener);
        };
    }

    private static setEarlyWaiting(waiting: boolean): void {
        if (this._earlyWaiting === waiting) {
            return;
        }
        this._earlyWaiting = waiting;
        for (const listener of this._earlyWaitingListeners) {
            listener(waiting);
        }
    }

    /** 阶段 A：配置与 Farm bundle 并行加载 */
    private static async runEarlyPreload(): Promise<void> {
        const gen = this._earlyGeneration;
        this.setEarlyWaiting(true);
        await Promise.all([
            this.loadConfig(),
            this.loadFarmBundle(),
        ]);
        if (gen !== this._earlyGeneration) {
            return;
        }
        this._earlyComplete = true;
        this.setEarlyWaiting(false);
    }

    /**
     * 阶段 B：等待 bundle 就绪后，并行加载主界面 prefab 与首屏贴图。
     * FarmPanel 失败会 reject；贴图目录 / farmHall 单资源失败不阻断整体流程，仅打 warn。
     */
    private static async runAssetsPreload(): Promise<void> {
        const gen = this._assetsGeneration;
        if (!this._earlyComplete) {
            this.setEarlyWaiting(true);
        }
        await this._earlyPromise;
        if (gen !== this._assetsGeneration) {
            return;
        }
        this.setEarlyWaiting(false);

        const tasks: Promise<unknown>[] = [this.loadFarmPanel()];
        if (this.shouldPreloadTextures()) {
            for (const dir of this.getTextureDirsToPreload()) {
                tasks.push(this.preloadTextureDir(dir));
            }
            if (FARM_HALL_FIRST_SCREEN.length > 0) {
                tasks.push(this.preloadHallFirstScreen());
            }
        }
        await Promise.all(tasks);
        if (gen !== this._assetsGeneration) {
            return;
        }
        this.setSegmentProgress("panel", 1);
        if (this.shouldPreloadTextures()) {
            this.setSegmentProgress("land", 1);
            this.setSegmentProgress("food", 1);
            this.setSegmentProgress("seed", 1);
            this.setSegmentProgress("hall", 1);
        }
        this._assetsApplied = true;
    }

    /** 预加载贴图目录，onProgress 驱动 land/food/seed 段进度 */
    private static preloadTextureDir(dir: string): Promise<void> {
        const segment = this.textureDirToSegment(dir);
        const loadPromise = new Promise<void>((resolve) => {
            oops.res.preloadDir(
                FARM_BUNDLE,
                dir,
                SpriteFrame,
                (finished, total) => {
                    this.setSegmentProgress(segment, total > 0 ? finished / total : 0);
                },
                (err) => {
                    if (err) {
                        console.warn(`FarmEnterPreloader preload failed: ${dir}`, err);
                    }
                    this.setSegmentProgress(segment, 1);
                    resolve();
                },
            );
        });
        return this.withLoadTimeout(`preloadDir ${dir}`, loadPromise);
    }

    private static textureDirToSegment(dir: string): "land" | "food" | "seed" {
        if (dir === "texture/farmLand") {
            return "land";
        }
        if (dir === "texture/farmSeed") {
            return "seed";
        }
        return "food";
    }

    /** 预加载 farmHall 首屏少量贴图（替代整目录 preloadDir） */
    private static preloadHallFirstScreen(): Promise<void> {
        const items = FARM_HALL_FIRST_SCREEN;
        let done = 0;
        this.setSegmentProgress("hall", 0);
        const loadPromise = Promise.all(
            items.map(({ dir, name }) =>
                oops.res
                    .loadAsync(FARM_BUNDLE, `${dir}/${name}/spriteFrame`, SpriteFrame)
                    .catch((error) => {
                        console.warn(`FarmEnterPreloader preload failed: ${dir}/${name}`, error);
                    })
                    .then(() => {
                        done++;
                        this.setSegmentProgress("hall", done / items.length);
                    }),
            ),
        ).then(() => undefined);
        return this.withLoadTimeout("farmHall first screen", loadPromise);
    }

    /** 校验关键配置表是否已注册到 oops.config */
    private static validateRequiredConfig(): void {
        for (const key of REQUIRED_CONFIG_KEYS) {
            const cfg = oops.config[key];
            if (cfg == null || cfg.config == null) {
                throw new Error(`FarmEnterPreloader: required config missing: ${key}`);
            }
        }
    }

    /** 加载 GameFrame/Json/Config 下的农场配置表并注册到 oops.config */
    private static loadConfig(): Promise<void> {
        if (this._configApplied) {
            return Promise.resolve();
        }
        const loadPromise = new Promise<void>((resolve, reject) => {
            oops.res.loadDir("GameFrame", "Json/Config", (err, assets: JsonAsset[]) => {
                if (err) {
                    reject(new Error(`FarmEnterPreloader: config load error: ${err}`));
                    return;
                }
                if (!assets || assets.length === 0) {
                    reject(new Error("FarmEnterPreloader: config load empty"));
                    return;
                }
                try {
                    for (const asset of assets) {
                        oops.config.init(asset.name, asset.json);
                    }
                    this.validateRequiredConfig();
                    this._configApplied = true;
                    resolve();
                } catch (e) {
                    reject(e);
                }
            });
        });
        return this.withLoadTimeout("config", loadPromise);
    }

    /** 仅下载 Farm bundle，不预加载内部资源 */
    private static loadFarmBundle(): Promise<void> {
        return this.withLoadTimeout("Farm bundle", oops.res.loadBundle(FARM_BUNDLE).then(() => undefined));
    }

    /** 加载并校验 FarmPanel prefab 是否进入 bundle 缓存 */
    private static async loadFarmPanel(): Promise<void> {
        this.setSegmentProgress("panel", 0);
        const prefab = await this.withLoadTimeout(
            FARM_PANEL,
            oops.res.loadAsync(FARM_BUNDLE, FARM_PANEL, Prefab),
        );
        if (prefab == null) {
            throw new Error(`FarmEnterPreloader: ${FARM_PANEL} load failed`);
        }
        const bundle = oops.res.getBundle(FARM_BUNDLE);
        if (bundle == null || bundle.get(FARM_PANEL) == null) {
            throw new Error(`FarmEnterPreloader: ${FARM_PANEL} not in bundle cache`);
        }
        this.setSegmentProgress("panel", 1);
    }
}
