import { sys } from "cc";
import { DEBUG } from "cc/env";
import { oops } from "../Oops";

/* 游戏配置解析，对应 resources/config/config.json 配置 */
export class GameConfig {
    public gameIP: string;
    private _channel: number | null = null;

    /** 客户端版本号配置 */
    get version(): string {
        return this._data["config"]["version"];
    }
    /** 包名 */
    get package(): string {
        return this._data["config"]["package"];
    }
    /** 游戏每秒传输帧数 */
    get frameRate(): number {
        return this._data.config.frameRate;
    }
    /** 本地存储内容加密 key */
    get localDataKey(): string {
        return this._data.config.localDataKey;
    }
    /** 本地存储内容加密 iv */
    get localDataIv(): string {
        return this._data.config.localDataIv;
    }
    /** Http 服务器地址 */
    get httpServer(): string {
        return this._data.config.httpServer;
    }
    /** websocket 服务器地址 */
    get websocketServer(): string {
        return this._data.config.websocketServer;
    }
    /** 测试环境 Http 服务器地址（config.serverTest 为 true 时拉取 WS 列表） */
    get httpServerTest(): string {
        return this._data.config.httpServerTest;
    }
    /** 测试环境 websocket 服务器地址（config.serverTest 为 true 时 HTTP 失败兜底） */
    get websocketServerTest(): string {
        return this._data.config.websocketServerTest;
    }
    /** Http 请求超时时间 */
    get httpTimeout(): number {
        return this._data.config.httpTimeout;
    }
    set channel(channel: number) {
        this._channel = channel;
    }
    /** 客户端渠道号 */
    get channel(): number {
        if (this._channel == null)
            this._channel = this._data.config.channel;
        return this._channel;
    }
    /** 是否 GM/调试能力（跟随 Cocos 构建：调试包 true，发布包 false） */
    get gm(): boolean {
        return DEBUG;
    }
    /** 是否连测试服：读 config.serverTest */
    get isTestServer(): boolean {
        const cfg = this._data?.config?.serverTest;
        if (typeof cfg === 'boolean') {
            return cfg;
        }
        return false;
    }
    /** 货币类型 */
    get currency() {
        return this._data.config.currency;
    }
    /** 获取当前客户端支持的语言类型 */
    get language(): Array<string> {
        return this._data.language.type || ["en"];
    }
    /** 获取当前客户端支持的语言 Json 配置路径 */
    get languagePathJson(): string {
        return this._data.language.path.json || "language/json";
    }
    /** 获取当前客户端支持的语言纹理配置路径 */
    get languagePathTexture(): string {
        return this._data.language.path.texture || "language/texture";
    }
    /** 是否启用远程资源 */
    get bundleEnable(): string {
        return this._data.bundle.enable;
    }
    /** 远程资源服务器地址 */
    get bundleServer(): string {
        return this._data.bundle.server;
    }
    /** 远程资源名 */
    get bundleName(): string {
        return this._data.bundle.name;
    }
    /** 远程资源版本号 */
    get bundleVersion(): string {
        return this._data.bundle.version;
    }

    private _data: any = null;
    /** 游戏配置数据 */
    public get data(): any {
        return this._data;
    }

    constructor(config: any) {
        let data = config.json;
        this._data = Object.freeze(data);

        oops.log.logConfig(this._data, "游戏配置");
    }

    public setGameAddress(ip: string) {
        if (ip == null || ip == "")
            this.gameIP = this.websocketServer;
        else
            this.gameIP = ip;
    }

    public getGameAddress(): string {
        return this.gameIP;
    }
}