/**
 * 服务器地址模型（仅自动登录流程使用）。
 * 负责：HTTP 拉取 WebSocket 地址配置、构建打乱后的地址池、写入 GameConfig、
 * 连接失败时 failover 切换下一地址；拉取失败则降级为 config 默认地址。
 */
import { sys } from "cc";
import { CommonHelper } from "../Managers/CommonHelper";
import { HttpReturn } from "../Net/HttpRequest";
import { oops } from "../Oops";

// ── 类型定义 ──────────────────────────────────────────────

/** HTTP 接口返回的地址配置 */
export interface ServerAddressConfigData {
    channelId?: string;
    title?: string;
    /** 1 表示可用，非 1 时忽略 addresses */
    status?: number;
    addresses?: string[];
    remark?: string;
    /** 农场分享包 ID */
    farmSharePackageId?: number;
}

interface ServerAddressApiResponse {
    code: number;
    msg?: string;
    data?: ServerAddressConfigData;
}

type RequestOnceResult = { host: string } | { error: string };

/** 重试间隔（毫秒）：共 MAX_ATTEMPTS 次（1 次初始 + 3 次重试） */
const RETRY_DELAYS_MS = [2000, 3000, 5000];
const MAX_ATTEMPTS = RETRY_DELAYS_MS.length + 1;

class ServerAddressModel {
    private static _inst: ServerAddressModel;

    public static get inst(): ServerAddressModel {
        if (!this._inst) {
            this._inst = new ServerAddressModel();
        }
        return this._inst;
    }

    // ── 地址池状态 ────────────────────────────────────────

    /** 打乱后的 WS 地址池（已 normalize） */
    private _addressPool: string[] = [];
    /** 当前正在使用的地址在池中的下标 */
    private _poolIndex = 0;
    /** 接口下发的农场分享包 ID；未拉取到时为 null */
    private _farmSharePackageId: number | null = null;

    /** 地址池大小（连接成功后 LoginModel 会 clearAddressPool） */
    public getAddressPoolSize(): number {
        return this._addressPool.length;
    }

    /** 农场分享包 ID（HTTP 地址配置下发；未拿到则为 201） */
    public getFarmSharePackageId(): number | null {
        return this._farmSharePackageId ?? 201;
    }

    public clearAddressPool() {
        this._addressPool = [];
        this._poolIndex = 0;
    }

    /**
     * 当前地址连接失败时，切换到池中下一个；无更多则返回 null。
     * 由 LoginModel.handleConnectFailure 在登录阶段地址重试用尽后调用。
     */
    public tryNextAddress(): string | null {
        if (this._poolIndex + 1 >= this._addressPool.length) {
            return null;
        }
        this._poolIndex++;
        const wsUrl = this._addressPool[this._poolIndex];
        oops.config.game.setGameAddress(wsUrl);
        oops.log.logNet(
            `ServerAddressModel failover ${this._poolIndex + 1}/${this._addressPool.length} url=${wsUrl}`
        );
        return wsUrl;
    }

    // ── 拉取并应用地址 ─────────────────────────────────────

    /**
     * 请求服务器地址配置并写入 GameConfig。
     * @param showWaiting 是否显示等待遮罩
     * @param onComplete  完成回调，参数为是否成功应用远程地址（失败时已降级为 config 默认）
     */
    public fetchAndApply(showWaiting: boolean = true, onComplete?: (success: boolean) => void) {
        this.logPageOrigin("ServerAddressModel fetchAndApply");
        if (showWaiting) {
            CommonHelper.showWaiting();
        }
        const channelId = this.getChannelIdParam();
        this.doAttempt(channelId, 0, showWaiting, onComplete);
    }

    /** 带退避重试的拉取流程 */
    private doAttempt(
        channelId: number | null,
        attempt: number,
        showWaiting: boolean,
        onComplete?: (success: boolean) => void
    ) {
        if (attempt > 0) {
            oops.log.logNet(`ServerAddressModel retry ${attempt}/${MAX_ATTEMPTS - 1}`);
        }
        this.requestOnce(channelId, (result) => {
            if ("error" in result) {
                const nextAttempt = attempt + 1;
                if (nextAttempt >= MAX_ATTEMPTS) {
                    oops.log.logNet(`ServerAddressModel failed after retries: ${result.error}`);
                    this.applyConfigFallback();
                    this.finish(showWaiting, false, onComplete);
                    return;
                }
                setTimeout(() => {
                    this.doAttempt(channelId, nextAttempt, showWaiting, onComplete);
                }, RETRY_DELAYS_MS[attempt]);
                return;
            }
            oops.log.logNet(`ServerAddressModel applied address: ${oops.config.game.getGameAddress()}`);
            this.finish(showWaiting, true, onComplete);
        });
    }

    private finish(showWaiting: boolean, success: boolean, onComplete?: (success: boolean) => void) {
        if (showWaiting) {
            CommonHelper.hideWaiting();
        }
        onComplete?.(success);
    }

    // ── HTTP 请求 ─────────────────────────────────────────

    private getChannelIdParam(): number | null {
        const channel = oops.config.game.channel;
        if (!channel) {
            return null;
        }
        return channel;
    }

    /**
     * HTTP 拉取 WS 地址列表的接口 URL。
     * 优先级：构建包 window.__appConfig.httpUrl（build-templates/web-mobile/appConfig.js）
     * > config.json 的 httpServer / httpServerTest（由 serverTest 决定，编辑器预览走此路径）。
     */
    private getHttpServerUrl(): string {
        const appConfig = globalThis.__appConfig;
        oops.log.logNet(`globalThis.__appConfig1=`, appConfig?.httpUrl);
        if (appConfig?.httpUrl) {
            return appConfig.httpUrl;
        }
        return oops.config.game.isTestServer
            ? oops.config.game.httpServerTest
            : oops.config.game.httpServer;
    }

    /**
     * HTTP 拉取失败时的 WS 兜底地址。
     * 优先级同 getHttpServerUrl：__appConfig.websocketServer > config.json 内置地址。
     */
    private getWebsocketFallbackUrl(): string {
        const appConfig = globalThis.__appConfig;
        oops.log.logNet(`globalThis.__appConfig2=`, appConfig?.websocketServer);
        if (appConfig?.websocketServer) {
            return appConfig.websocketServer;
        }
        return oops.config.game.isTestServer
            ? oops.config.game.websocketServerTest
            : oops.config.game.websocketServer;
    }

    /** 单次 HTTP 拉取地址配置 */
    private requestOnce(channelId: number | null, onResult: (result: RequestOnceResult) => void) {
        const url = this.getHttpServerUrl();
        const params = channelId != null ? { channelId } : null;
        const requestUrl = this.buildRequestUrl(url, params);
        oops.log.logNet(`ServerAddressModel httpGet url=${requestUrl}`);
        oops.http.get(url, (ret: HttpReturn) => {
            if (!ret.isSucc) {
                if (sys.isBrowser && typeof window !== "undefined" && window.location) {
                    oops.log.logNet(
                        `ServerAddressModel httpGet failed err=${ret.err} origin=${window.location.origin} url=${requestUrl}`
                    );
                } else {
                    oops.log.logNet(`ServerAddressModel httpGet failed err=${ret.err} url=${requestUrl}`);
                }
                onResult({ error: String(ret.err ?? "http_error") });
                return;
            }
            const body = ret.res as ServerAddressApiResponse;
            if (body == null || body.code !== 0) {
                onResult({ error: body?.msg ?? "api_code_error" });
                return;
            }
            this.saveFarmSharePackageId(body.data);
            if (!this.applyAddressPool(body.data)) {
                onResult({ error: "no_address" });
                return;
            }
            onResult({ host: oops.config.game.getGameAddress() });
        }, params);
    }

    // ── 地址池构建 ─────────────────────────────────────────

    /** 保存接口下发的 farmSharePackageId（与地址池是否成功独立） */
    private saveFarmSharePackageId(data?: ServerAddressConfigData) {
        const raw = data?.farmSharePackageId;
        if (raw == null) {
            return;
        }
        const id = Number(raw);
        if (!Number.isFinite(id)) {
            return;
        }
        this._farmSharePackageId = id;
        oops.log.logNet(`ServerAddressModel farmSharePackageId=${id}`);
    }

    /** 构建打乱后的地址池，并将第一个写入 GameConfig 作为当前连接地址 */
    private applyAddressPool(data?: ServerAddressConfigData): boolean {
        const pool = this.buildAddressPool(data);
        if (pool.length === 0) {
            return false;
        }
        this._addressPool = pool;
        this._poolIndex = 0;
        oops.config.game.setGameAddress(pool[0]);
        if (pool.length > 1) {
            oops.log.logNet(`ServerAddressModel address pool(${pool.length}): ${pool.join(" | ")}`);
        } else {
            oops.log.logNet(`ServerAddressModel address pool(1): ${pool[0]}`);
        }
        return true;
    }

    /**
     * 从接口 data 生成地址池：status 非 1 或 addresses 为空则返回 []；
     * 多条地址时 Fisher-Yates 打乱顺序。
     */
    private buildAddressPool(data?: ServerAddressConfigData): string[] {
        const list = data?.addresses;
        if (list == null || list.length === 0) {
            return [];
        }
        if (data?.status != null && data.status !== 1) {
            return [];
        }
        const raw = list.length > 1 ? this.shuffleArray([...list]) : [...list];
        const pool: string[] = [];
        for (const addr of raw) {
            if (addr != null && addr !== "") {
                pool.push(this.normalizeWsUrl(addr.trim()));
            }
        }
        return pool;
    }

    /** 拉取失败时清空地址池，回退到 config 内置默认 WS 地址 */
    private applyConfigFallback() {
        this.clearAddressPool();
        oops.config.game.setGameAddress(this.getWebsocketFallbackUrl());
        oops.log.logNet(`ServerAddressModel fallback address: ${oops.config.game.getGameAddress()}`);
    }

    // ── 工具方法 ───────────────────────────────────────────

    /** Fisher-Yates 打乱（作用于传入数组副本，不修改接口原始列表） */
    private shuffleArray<T>(arr: T[]): T[] {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = arr[i];
            arr[i] = arr[j];
            arr[j] = tmp;
        }
        return arr;
    }

    /** 接口可能返回主机名或完整 ws 地址，统一为可连接的 URL */
    private normalizeWsUrl(address: string): string {
        const s = address.trim();
        if (s.startsWith("ws://") || s.startsWith("wss://")) {
            return s;
        }
        return `wss://${s}/ws`;
    }

    private buildRequestUrl(baseUrl: string, params: Record<string, string | number> | null): string {
        if (params == null) {
            return baseUrl;
        }
        const query = Object.keys(params)
            .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(String(params[key]))}`)
            .join("&");
        const sep = baseUrl.indexOf("?") > -1 ? "&" : "?";
        return `${baseUrl}${sep}${query}`;
    }

    /** 浏览器环境打印页面 origin，便于排查跨域/混合内容等问题 */
    private logPageOrigin(tag: string) {
        if (!sys.isBrowser || typeof window === "undefined" || window.location == null) {
            return;
        }
        oops.log.logNet(`${tag} page origin=${window.location.origin} href=${window.location.href}`);
    }
}

export { ServerAddressModel };
