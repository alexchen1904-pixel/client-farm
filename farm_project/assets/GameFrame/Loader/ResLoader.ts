import { Asset, AssetManager, __private, assetManager, error, js, resources, SpriteAtlas, Sprite, SpriteFrame, isValid, warn } from "cc";
import { Constant } from "../Constant";

export type AssetType<T = Asset> = __private.__types_globals__Constructor<T> | null;
export type Paths = string | string[];
export type ProgressCallback = ((finished: number, total: number, item: AssetManager.RequestItem) => void) | null;
export type CompleteCallback = any;
export type IRemoteOptions = { [k: string]: any; ext?: string; } | null;

interface ILoadResArgs<T extends Asset> {
    /** 资源包名 */
    bundle?: string;
    /** 资源文件夹名 */
    dir?: string;
    /** 资源路径 */
    paths: Paths;
    /** 资源类型 */
    type: AssetType<T>;
    /** 资源加载进度 */
    onProgress: ProgressCallback;
    /** 资源加载完成 */
    onComplete: CompleteCallback;
    /** 是否为预加载 */
    preload?: boolean;
}

/** 
 * 游戏资管理 
 * 1、加载默认resources文件夹中资源
 * 2、加载默认bundle远程资源
 * 3、主动传递bundle名时，优先加载传递bundle名资源包中的资源
 */
export class ResLoader {
    /** 全局默认加载的资源包名 */
    defaultBundleName: string = "GameFrame";

    /** bundleName -> (path/name -> SpriteFrame)，加速重复设置图标 */
    private _spriteFrameCache: Map<string, Map<string, SpriteFrame>> = new Map();
    /** 同一 SpriteFrame 并发加载时合并回调，避免重复 IO */
    private _spriteFrameLoading: Map<string, { sprite: Sprite, canApply?: () => boolean }[]> = new Map();

    //#region 加载远程资源
    /**
     * 加载远程资源
     * @param url           资源地址
     * @param options       资源参数，例：{ ext: ".png" }
     * @param onComplete    加载完成回调
     * @example
var opt: IRemoteOptions = { ext: ".png" };
var onComplete = (err: Error | null, data: ImageAsset) => {
    const texture = new Texture2D();
    texture.image = data;
    
    const spriteFrame = new SpriteFrame();
    spriteFrame.texture = texture;
    
    var sprite = this.sprite.addComponent(Sprite);
    sprite.spriteFrame = spriteFrame;
}
oops.res.loadRemote<ImageAsset>(this.url, opt, onComplete);
     */
    loadRemote<T extends Asset>(url: string, options: IRemoteOptions | null, onComplete?: CompleteCallback): void;
    loadRemote<T extends Asset>(url: string, onComplete?: CompleteCallback): void;
    loadRemote<T extends Asset>(url: string, ...args: any): void {
        let options: IRemoteOptions | null = null;
        let onComplete: CompleteCallback = null;
        if (args.length == 2) {
            options = args[0];
            onComplete = args[1];
        }
        else {
            onComplete = args[0];
        }
        assetManager.loadRemote<T>(url, options, onComplete);
    }
    //#endregion

    //#region 资源包管理

    /**
     * 获取资源包
     * @param bundleName 资源包名
     */
    getBundle(bundleName: string) {
        return assetManager.getBundle(bundleName);
    }
    /**
     * 加载资源包
     * @param url       资源地址
     * @param complete  完成事件
     * @param v         资源MD5版本号
     * @example
var serverUrl = "http://192.168.1.8:8080/";         // 服务器地址
var md5 = "8e5c0";                                  // Cocos Creator 构建后的MD5字符
await oops.res.loadBundle(serverUrl,md5);
     */
    loadBundle(url: string, v?: string) {
        return new Promise<AssetManager.Bundle>((resolve, reject) => {
            assetManager.loadBundle(url, { version: v }, (err, bundle: AssetManager.Bundle) => {
                if (err) {
                    error(err);
                    reject(err);
                    return;
                }
                resolve(bundle);
            });
        });
    }

    /**
     * 释放资源包与包中所有资源
     * @param bundleName 资源地址
     */
    removeBundle(bundleName: string) {
        this.releaseSpriteFrameCache(bundleName);
        let bundle = assetManager.bundles.get(bundleName);
        if (bundle) {
            bundle.releaseAll();
            assetManager.removeBundle(bundle);
        }
    }
    //#endregion

    //#region 预加载资源
    /**
     * 加载一个资源
     * @param bundleName    远程包名
     * @param paths         资源路径
     * @param type          资源类型
     * @param onProgress    加载进度回调
     * @param onComplete    加载完成回调
     */
    preload<T extends Asset>(bundleName: string, paths: Paths, type: AssetType<T>, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    preload<T extends Asset>(bundleName: string, paths: Paths, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    preload<T extends Asset>(bundleName: string, paths: Paths, onComplete?: CompleteCallback): void;
    preload<T extends Asset>(bundleName: string, paths: Paths, type: AssetType<T>, onComplete?: CompleteCallback): void;
    preload<T extends Asset>(paths: Paths, type: AssetType<T>, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    preload<T extends Asset>(paths: Paths, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    preload<T extends Asset>(paths: Paths, onComplete?: CompleteCallback): void;
    preload<T extends Asset>(paths: Paths, type: AssetType<T>, onComplete?: CompleteCallback): void;
    preload<T extends Asset>(
        bundleName: string,
        paths?: Paths | AssetType<T> | ProgressCallback | CompleteCallback,
        type?: AssetType<T> | ProgressCallback | CompleteCallback,
        onProgress?: ProgressCallback | CompleteCallback,
        onComplete?: CompleteCallback,
    ) {
        let args: ILoadResArgs<Asset> | null = null;
        if (typeof paths === "string" || paths instanceof Array) {
            args = this.parseLoadResArgs(paths, type, onProgress, onComplete);
            args.bundle = bundleName;
        }
        else {
            args = this.parseLoadResArgs(bundleName, paths, type, onProgress);
            args.bundle = this.defaultBundleName;
        }
        args.preload = true;
        this.loadByArgs(args);
    }

    /**
     * 异步加载一个资源
     * @param bundleName    远程包名
     * @param paths         资源路径
     * @param type          资源类型
     */
    preloadAsync<T extends Asset>(bundleName: string, paths: Paths, type: AssetType<T>): Promise<AssetManager.RequestItem>;
    preloadAsync<T extends Asset>(bundleName: string, paths: Paths): Promise<AssetManager.RequestItem>;
    preloadAsync<T extends Asset>(paths: Paths, type: AssetType<T>): Promise<AssetManager.RequestItem>;
    preloadAsync<T extends Asset>(paths: Paths): Promise<AssetManager.RequestItem>;
    preloadAsync<T extends Asset>(bundleName: string,
        paths?: Paths | AssetType<T> | ProgressCallback | CompleteCallback,
        type?: AssetType<T> | ProgressCallback | CompleteCallback): Promise<AssetManager.RequestItem> {
        return new Promise((resolve, reject) => {
            this.preload(bundleName, paths, type, (err: Error | null, data: AssetManager.RequestItem) => {
                if (err) {
                    warn(err.message);
                }
                resolve(data);
            });
        });
    }

    /**
     * 预加载文件夹中的资源
     * @param bundleName    远程包名
     * @param dir           文件夹名
     * @param type          资源类型
     * @param onProgress    加载进度回调
     * @param onComplete    加载完成回调
     */
    preloadDir<T extends Asset>(bundleName: string, dir: string, type: AssetType<T>, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    preloadDir<T extends Asset>(bundleName: string, dir: string, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    preloadDir<T extends Asset>(bundleName: string, dir: string, onComplete?: CompleteCallback): void;
    preloadDir<T extends Asset>(bundleName: string, dir: string, type: AssetType<T>, onComplete?: CompleteCallback): void;
    preloadDir<T extends Asset>(dir: string, type: AssetType<T>, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    preloadDir<T extends Asset>(dir: string, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    preloadDir<T extends Asset>(dir: string, onComplete?: CompleteCallback): void;
    preloadDir<T extends Asset>(dir: string, type: AssetType<T>, onComplete?: CompleteCallback): void;
    preloadDir<T extends Asset>(
        bundleName: string,
        dir?: string | AssetType<T> | ProgressCallback | CompleteCallback,
        type?: AssetType<T> | ProgressCallback | CompleteCallback,
        onProgress?: ProgressCallback | CompleteCallback,
        onComplete?: CompleteCallback,
    ) {
        let args: ILoadResArgs<T> | null = null;
        if (typeof dir === "string") {
            args = this.parseLoadResArgs(dir, type, onProgress, onComplete);
            args.bundle = bundleName;
        }
        else {
            args = this.parseLoadResArgs(bundleName, dir, type, onProgress);
            args.bundle = this.defaultBundleName;
        }
        args.dir = args.paths as string;
        args.preload = true;
        this.loadByArgs(args);
    }

    /**
     * 异步预加载文件夹中的资源
     * @param bundleName    远程包名
     * @param dir           文件夹名
     * @param type          资源类型
     */
    preloadDirAsync<T extends Asset>(bundleName: string, dir: string, type: AssetType<T>): Promise<AssetManager.RequestItem[]>;
    preloadDirAsync<T extends Asset>(bundleName: string, dir: string, onProgress: ProgressCallback): Promise<AssetManager.RequestItem[]>;
    preloadDirAsync<T extends Asset>(bundleName: string, dir: string, onComplete: CompleteCallback): Promise<AssetManager.RequestItem[]>;
    preloadDirAsync<T extends Asset>(bundleName: string, dir: string): Promise<AssetManager.RequestItem[]>;
    preloadDirAsync<T extends Asset>(dir: string, type: AssetType<T>): Promise<AssetManager.RequestItem[]>;
    preloadDirAsync<T extends Asset>(dir: string): Promise<AssetManager.RequestItem[]>;
    preloadDirAsync<T extends Asset>(bundleName: string,
        dir?: string | AssetType<T> | ProgressCallback | CompleteCallback,
        type?: AssetType<T> | ProgressCallback | CompleteCallback
    ): Promise<AssetManager.RequestItem[]> {
        return new Promise((resolve, reject) => {
            this.preloadDir(bundleName, dir, type, (err: Error | null, data: AssetManager.RequestItem[]) => {
                if (err) {
                    warn(err.message);
                }
                resolve(data);
            });
        });
    }
    //#endregion

    //#region 资源加载、获取、释放
    /**
     * 加载一个资源
     * @param bundleName    远程包名
     * @param paths         资源路径
     * @param type          资源类型
     * @param onProgress    加载进度回调
     * @param onComplete    加载完成回调
     * @example
oops.res.load("spine_path", sp.SkeletonData, (err: Error | null, sd: sp.SkeletonData) => {

});
     */
    load<T extends Asset>(bundleName: string, paths: Paths, type: AssetType<T>, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    load<T extends Asset>(bundleName: string, paths: Paths, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    load<T extends Asset>(bundleName: string, paths: Paths, onComplete?: CompleteCallback): void;
    load<T extends Asset>(bundleName: string, paths: Paths, type: AssetType<T>, onComplete?: CompleteCallback): void;
    load<T extends Asset>(paths: Paths, type: AssetType<T>, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    load<T extends Asset>(paths: Paths, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    load<T extends Asset>(paths: Paths, onComplete?: CompleteCallback): void;
    load<T extends Asset>(paths: Paths, type: AssetType<T>, onComplete?: CompleteCallback): void;
    load<T extends Asset>(
        bundleName: string,
        paths?: Paths | AssetType<T> | ProgressCallback | CompleteCallback,
        type?: AssetType<T> | ProgressCallback | CompleteCallback,
        onProgress?: ProgressCallback | CompleteCallback,
        onComplete?: CompleteCallback,
    ) {
        let args: ILoadResArgs<T> | null = null;
        if (typeof paths === "string" || paths instanceof Array) {
            args = this.parseLoadResArgs(paths, type, onProgress, onComplete);
            args.bundle = bundleName;
        }
        else {
            args = this.parseLoadResArgs(bundleName, paths, type, onProgress);
            args.bundle = this.defaultBundleName;
        }
        this.loadByArgs(args);
    }

    /**
     * 异步加载一个资源
     * @param bundleName    远程包名
     * @param paths         资源路径
     * @param type          资源类型
     */
    loadAsync<T extends Asset>(bundleName: string, paths: Paths, type: AssetType<T>): Promise<T>;
    loadAsync<T extends Asset>(bundleName: string, paths: Paths): Promise<T>;
    loadAsync<T extends Asset>(paths: Paths, type: AssetType<T>): Promise<T>;
    loadAsync<T extends Asset>(paths: Paths): Promise<T>;
    loadAsync<T extends Asset>(bundleName: string,
        paths?: Paths | AssetType<T> | ProgressCallback | CompleteCallback,
        type?: AssetType<T> | ProgressCallback | CompleteCallback): Promise<T> {
        return new Promise((resolve, reject) => {
            this.load(bundleName, paths, type, (err: Error | null, asset: T) => {
                if (err) {
                    warn(err.message);
                }
                resolve(asset);
            });
        });
    }

    /**
     * 加载文件夹中的资源
     * @param bundleName    远程包名
     * @param dir           文件夹名
     * @param type          资源类型
     * @param onProgress    加载进度回调
     * @param onComplete    加载完成回调
     * @example
// 加载进度事件
var onProgressCallback = (finished: number, total: number, item: any) => {
    console.log("资源加载进度", finished, total);
}

// 加载完成事件
var onCompleteCallback = () => {
    console.log("资源加载完成");
}
oops.res.loadDir("game", onProgressCallback, onCompleteCallback);
     */
    loadDir<T extends Asset>(bundleName: string, dir: string, type: AssetType<T>, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    loadDir<T extends Asset>(bundleName: string, dir: string, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    loadDir<T extends Asset>(bundleName: string, dir: string, onComplete?: CompleteCallback): void;
    loadDir<T extends Asset>(bundleName: string, dir: string, type: AssetType<T>, onComplete?: CompleteCallback): void;
    loadDir<T extends Asset>(dir: string, type: AssetType<T>, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    loadDir<T extends Asset>(dir: string, onProgress: ProgressCallback, onComplete: CompleteCallback): void;
    loadDir<T extends Asset>(dir: string, onComplete?: CompleteCallback): void;
    loadDir<T extends Asset>(dir: string, type: AssetType<T>, onComplete?: CompleteCallback): void;
    loadDir<T extends Asset>(
        bundleName: string,
        dir?: string | AssetType<T> | ProgressCallback | CompleteCallback,
        type?: AssetType<T> | ProgressCallback | CompleteCallback,
        onProgress?: ProgressCallback | CompleteCallback,
        onComplete?: CompleteCallback,
    ) {
        let args: ILoadResArgs<T> | null = null;
        if (typeof dir === "string") {
            args = this.parseLoadResArgs(dir, type, onProgress, onComplete);
            args.bundle = bundleName;
        }
        else {
            args = this.parseLoadResArgs(bundleName, dir, type, onProgress);
            args.bundle = this.defaultBundleName;
        }
        args.dir = args.paths as string;
        this.loadByArgs(args);
    }

    /**
     * 通过资源相对路径释放资源
     * @param path          资源路径
     * @param bundleName    远程资源包名
     */
    release(path: string, bundleName?: string) {
        if (bundleName == undefined) bundleName = this.defaultBundleName;

        const bundle = assetManager.getBundle(bundleName);
        if (bundle) {
            const asset = bundle.get(path);
            if (asset) {
                this.releasePrefabDepsRecursively(bundleName, asset);
            }
        }
    }

    /**
     * 通过相对文件夹路径删除所有文件夹中资源
     * @param path          资源文件夹路径
     * @param bundleName    远程资源包名
     */
    releaseDir(path: string, bundleName: string = this.defaultBundleName) {
        const bundle: AssetManager.Bundle | null = assetManager.getBundle(bundleName);
        if (bundle) {
            const infos = bundle.getDirWithPath(path);
            if (infos) {
                infos.map((info) => {
                    this.releasePrefabDepsRecursively(bundleName, info.uuid);
                });
            }

            if (path == "" && bundleName != "resources") {
                assetManager.removeBundle(bundle);
            }
        }
    }

    /**
     * 获取资源路径
     * @param bundleName    资源包名
     * @param uuid          资源唯一编号
     */
    getAssetPath(bundleName: string, uuid: string): string {
        let b = this.getBundle(bundleName);
        let info = b.getAssetInfo(uuid);
        //@ts-ignore
        return info.path;
    }

    /** 释放预制依赖资源 */
    private releasePrefabDepsRecursively(bundleName: string, uuid: string | Asset) {
        if (uuid instanceof Asset) {
            uuid.decRef();
            // assetManager.releaseAsset(uuid);
        }
        else {
            const asset = assetManager.assets.get(uuid);
            if (asset) {
                asset.decRef();
                // assetManager.releaseAsset(asset);
            }
        }
    }

    /**
     * 获取资源
     * @param path          资源路径
     * @param type          资源类型
     * @param bundleName    远程资源包名
     */
    get<T extends Asset>(path: string, type?: AssetType<T>, bundleName: string = this.defaultBundleName): T | null {
        const bundle = assetManager.getBundle(bundleName);
        if (!bundle) {
            console.error(`res get bundleName ${bundleName} not found, path: ${path}, type: ${type}`);
            return null;
        }
        return bundle.get(path, type);
    }
    //#endregion

    /** 释放 loadSpriteFrame 应用层缓存（切换场景/卸载 bundle 时调用） */
    releaseSpriteFrameCache(bundleName?: string): void {
        const releaseMap = (map: Map<string, SpriteFrame>) => {
            map.forEach((sf) => {
                if (sf && isValid(sf)) sf.decRef();
            });
            map.clear();
        };

        if (bundleName) {
            const map = this._spriteFrameCache.get(bundleName);
            if (map) releaseMap(map);
            this._spriteFrameCache.delete(bundleName);
            this._clearSpriteFrameLoadingByBundle(bundleName);
            return;
        }

        this._spriteFrameCache.forEach((map) => releaseMap(map));
        this._spriteFrameCache.clear();
        this._spriteFrameLoading.clear();
    }

    private parseLoadResArgs<T extends Asset>(
        paths: Paths,
        type?: AssetType<T> | ProgressCallback | CompleteCallback,
        onProgress?: AssetType<T> | ProgressCallback | CompleteCallback,
        onComplete?: ProgressCallback | CompleteCallback
    ) {
        let pathsOut: any = paths;
        let typeOut: any = type;
        let onProgressOut: any = onProgress;
        let onCompleteOut: any = onComplete;
        if (onComplete === undefined) {
            const isValidType = js.isChildClassOf(type as AssetType, Asset);
            if (onProgress) {
                onCompleteOut = onProgress as CompleteCallback;
                if (isValidType) {
                    onProgressOut = null;
                }
            }
            else if (onProgress === undefined && !isValidType) {
                onCompleteOut = type as CompleteCallback;
                onProgressOut = null;
                typeOut = null;
            }
            if (onProgress !== undefined && !isValidType) {
                onProgressOut = type as ProgressCallback;
                typeOut = null;
            }
        }
        return { paths: pathsOut, type: typeOut, onProgress: onProgressOut, onComplete: onCompleteOut };
    }

    private loadByBundleAndArgs<T extends Asset>(bundle: AssetManager.Bundle, args: ILoadResArgs<T>): void {
        if (args.dir) {
            if (args.preload) {
                bundle.preloadDir(args.paths as string, args.type, args.onProgress, args.onComplete);
            }
            else {
                bundle.loadDir(args.paths as string, args.type, args.onProgress, args.onComplete);
            }
        }
        else {
            if (args.preload) {
                bundle.preload(args.paths as any, args.type, args.onProgress, args.onComplete);
            }
            else {
                bundle.load(args.paths as any, args.type, args.onProgress, args.onComplete);
            }
        }
    }

    private async loadByArgs<T extends Asset>(args: ILoadResArgs<T>) {
        if (args.bundle) {
            let bundle = assetManager.bundles.get(args.bundle);
            // 获取缓存中的资源包
            if (bundle) {
                this.loadByBundleAndArgs(bundle, args);
            }
            // 自动加载资源包
            else {
                // const v = this.cdn ? this.bundles.get(args.bundle) : "";
                bundle = await this.loadBundle(args.bundle);
                if (bundle) this.loadByBundleAndArgs(bundle, args);
            }
        }
        // 默认资源包
        else {
            this.loadByBundleAndArgs(resources, args);
        }
    }

    /**
     * @deprecated 没有管理好资源的释放，暂时不可用
     */
    loadSpriteAtlas(sprite: Sprite, path: string, name: string, bundleName: string = Constant.bundle_type.Farm): void {
        let atlas = this.get<SpriteAtlas>(path, SpriteAtlas, bundleName);
        if (atlas != null) {
            sprite.spriteFrame = atlas.getSpriteFrame(name);
            // console.log("load sprite atlas success");
            return;
        }
        this.load(bundleName, path, SpriteAtlas, (err, atlas) => {
            if (err) {
                error(err.message);
                return;
            }
            if (sprite != null && sprite.node !== null) {
                sprite.spriteFrame = atlas.getSpriteFrame(name);
            }
        });
    }

    /**
     * @deprecated
     */
    loadSpriteFromBundle(sprite: Sprite, path: string, name: string, bundleName: string = Constant.bundle_type.Farm): void {
        assetManager.loadBundle(bundleName, null, (err, bundle) => {
            if (err != null) {
                console.error(`load bundle ${bundleName} error: ${err.message}`);
                return
            }
            bundle.load(`${path}/${name}/spriteFrame`, (err2, data: SpriteFrame) => {
                if (err2 != null) {
                    console.error(`load ${bundleName}.${path}/${name} sprite frame error: ${err2.message}`)
                    return
                }
                if (sprite != null && sprite.node !== null) {
                    const old = sprite.spriteFrame;
                    sprite.spriteFrame = data;
                    data?.addRef();
                    if (old != null) {
                        old.decRef()
                    }
                }
            })
        });
    }

    private _spriteFrameInnerKey(path: string, name: string): string {
        return `${path}/${name}`;
    }

    private _spriteFrameLoadingKey(bundleName: string, path: string, name: string): string {
        return `${bundleName}|${path}|${name}`;
    }

    /** 释放指定 bundle 进行中的 loadSpriteFrame 请求（避免回调写回已释放的缓存） */
    private _clearSpriteFrameLoadingByBundle(bundleName: string): void {
        const prefix = `${bundleName}|`;
        for (const key of this._spriteFrameLoading.keys()) {
            if (key.startsWith(prefix)) {
                this._spriteFrameLoading.delete(key);
            }
        }
    }

    private _getCachedSpriteFrame(bundleName: string, path: string, name: string): SpriteFrame | null {
        const sf = this._spriteFrameCache.get(bundleName)?.get(this._spriteFrameInnerKey(path, name));
        return sf && isValid(sf) ? sf : null;
    }

    private _cacheSpriteFrame(bundleName: string, path: string, name: string, spriteFrame: SpriteFrame): void {
        if (!spriteFrame || !isValid(spriteFrame)) return;
        let map = this._spriteFrameCache.get(bundleName);
        if (!map) {
            map = new Map();
            this._spriteFrameCache.set(bundleName, map);
        }
        const key = this._spriteFrameInnerKey(path, name);
        if (!map.has(key)) {
            spriteFrame.addRef();
            map.set(key, spriteFrame);
        }
    }

    private _applySpriteFrame(sprite: Sprite, spriteFrame: SpriteFrame, canApply?: () => boolean): void {
        if (canApply && !canApply()) return;
        if (!sprite || !isValid(sprite, true) || !spriteFrame || !isValid(spriteFrame)) return;
        sprite.spriteFrame = spriteFrame;
    }

    /**
     * 设置 Sprite 单图（参考 slot setIconType）：
     * 1. 应用缓存命中 -> 同步赋值
     * 2. bundle 已加载资源 -> 同步赋值并写入缓存
     * 3. 异步加载，同 key 合并请求
     */
    loadSpriteFrame(sprite: Sprite, path: string, name: string, bundleName: string = Constant.bundle_type.Farm, canApply?: () => boolean): void {
        if (!sprite || !isValid(sprite, true)) return;

        const cached = this._getCachedSpriteFrame(bundleName, path, name);
        if (cached) {
            this._applySpriteFrame(sprite, cached, canApply);
            return;
        }

        const resPath = `${path}/${name}/spriteFrame`;
        const fromBundle = this.get<SpriteFrame>(resPath, SpriteFrame, bundleName);
        if (fromBundle) {
            this._cacheSpriteFrame(bundleName, path, name, fromBundle);
            this._applySpriteFrame(sprite, fromBundle, canApply);
            return;
        }

        const loadingKey = this._spriteFrameLoadingKey(bundleName, path, name);
        const pending = this._spriteFrameLoading.get(loadingKey);
        if (pending) {
            pending.push({ sprite, canApply });
            return;
        }
        this._spriteFrameLoading.set(loadingKey, [{ sprite, canApply }]);

        this.load(bundleName, resPath, SpriteFrame, (err, spriteFrame) => {
            const waiters = this._spriteFrameLoading.get(loadingKey);
            if (!waiters) {
                // 加载期间已 releaseSpriteFrameCache，丢弃结果
                return;
            }
            this._spriteFrameLoading.delete(loadingKey);

            if (err) {
                error(err.message);
                return;
            }
            if (!spriteFrame) return;

            this._cacheSpriteFrame(bundleName, path, name, spriteFrame);
            for (let i = 0; i < waiters.length; i++) {
                const waiter = waiters[i];
                this._applySpriteFrame(waiter.sprite, spriteFrame, waiter.canApply);
            }
        });
    }

    /** 打印缓存中所有资源信息 */
    dump() {
        assetManager.assets.forEach((value: Asset, key: string) => {
            console.log(assetManager.assets.get(key));
        })
        console.log(`当前资源总数:${assetManager.assets.count}`);
    }
}