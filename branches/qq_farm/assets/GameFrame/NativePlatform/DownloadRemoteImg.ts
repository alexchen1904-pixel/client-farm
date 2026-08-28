import { _decorator, Asset, assetManager, ImageAsset, isValid, native, Node, Sprite, SpriteFrame, sys, Texture2D } from 'cc';
import { oops } from '../Oops';
import { CryptoWrapper } from './CryptoWrapper';

const { ccclass } = _decorator;

/**
 * 远程图片下载与 Sprite 展示（头像等）。
 * H5 / WebView：assetManager.loadRemote；原生：XHR 落盘 + 本地读取。
 * 逻辑对齐 creator387 DownloadRemoteImg。
 */
@ccclass('DownloadRemoteImg')
export class DownloadRemoteImg {
    private static readonly XHR_TIMEOUT_MS = 30000

    /** 列表复用：仅当 Sprite 仍绑定该 URL 时才允许落图 */
    private static _spriteExpectedUrl = new WeakMap<Sprite, string>()

    static setSpriteExpectedUrl(sprite: Sprite, url: string): void {
        if (!sprite || !url) {
            return
        }
        this._spriteExpectedUrl.set(sprite, url)
    }

    static isSpriteExpectingUrl(sprite: Sprite | null | undefined, url: string): boolean {
        if (!sprite || !url || !isValid(sprite, true)) {
            return false
        }
        return this._spriteExpectedUrl.get(sprite) === url
    }

    static imageLoadTool(
        url: string,
        spriteNode: Node,
        callback?: (success: boolean) => void,
        folderName: string = 'gameCommonImage',
    ) {
        if (!url) {
            callback?.(false)
            return
        }
        if (!spriteNode || !isValid(spriteNode, true)) {
            callback?.(false)
            return
        }
        if (!sys.isNative) {
            this.showLoadSprite(spriteNode, url, callback)
            return
        }

        const dirpath = native.fileUtils.getWritablePath() + folderName + '/'
        const filepath = dirpath + CryptoWrapper.md5(url) + '.png'

        const loadEnd = () => {
            assetManager.loadRemote<ImageAsset>(filepath, (err, imageAsset) => {
                if (err || !imageAsset) {
                    oops.log.logView('加载本地缓存图片失败', filepath)
                    this.deleteLocalFile(filepath)
                    callback?.(false)
                    return
                }

                const sprite = spriteNode.getComponent(Sprite)
                if (!sprite) {
                    callback?.(false)
                    return
                }
                const spriteFrame = new SpriteFrame()
                const texture = new Texture2D()
                texture.image = imageAsset
                spriteFrame.texture = texture
                if (!this.applySpriteFrameIfExpecting(sprite, url, spriteFrame)) {
                    callback?.(false)
                    return
                }
                callback?.(true)
            })
        }

        if (native.fileUtils.isFileExist(filepath)) {
            loadEnd()
            return
        }
        this.loadAndSaveImage(url, dirpath, filepath, loadEnd, () => callback?.(false))
    }

    static imageLoadSprite(
        url: string,
        sprite: Sprite,
        callback?: (success: boolean) => void,
        folderName: string = 'gameCommonImage',
    ) {
        if (!sprite?.node || !isValid(sprite, true)) {
            callback?.(false)
            return
        }
        this.setSpriteExpectedUrl(sprite, url)
        this.imageLoadTool(url, sprite.node, callback, folderName)
    }

    static showLoadSprite(sNode: Node, urlStr: string, callback?: (success: boolean) => void) {
        if (!sNode || !isValid(sNode, true)) {
            callback?.(false)
            return
        }
        const ext = this.guessImageExt(urlStr)
        const onLoaded = (err: Error | null, resData: ImageAsset) => {
            if (err || !resData) {
                oops.log.logView(`Remote image loadRemote failed: ${urlStr}`)
                callback?.(false)
                return
            }
            const sprite = sNode.getComponent(Sprite)
            if (!sprite) {
                callback?.(false)
                return
            }
            try {
                const spriteFrame = SpriteFrame.createWithImage(resData)
                if (!this.applySpriteFrameIfExpecting(sprite, urlStr, spriteFrame)) {
                    callback?.(false)
                    return
                }
                callback?.(true)
            } catch (e) {
                oops.log.logView(`Remote image createWithImage failed: ${urlStr} ${e}`)
                callback?.(false)
            }
        }
        if (ext) {
            assetManager.loadRemote<ImageAsset>(urlStr, { ext }, onLoaded)
        } else {
            assetManager.loadRemote<ImageAsset>(urlStr, onLoaded)
        }
    }

    static loadRemoteRes<T extends Asset>(config: {
        url: string;
        ext?: string;
        complete?: (resData: T | null) => void;
    }): void {
        if (config.url == "") {
            config.complete?.(null)
            return
        }
        const onLoaded = (err: Error | null, resData: T) => {
            if (err) {
                oops.log.logView(String(err))
                config.complete?.(null)
                return
            }
            config.complete?.(resData)
        }
        if (config.ext) {
            assetManager.loadRemote(config.url, { ext: config.ext }, onLoaded)
        } else {
            assetManager.loadRemote(config.url, onLoaded)
        }
    }

    static loadAndSaveImage(
        url: string,
        dirpath: string,
        filepath: string,
        loadEnd: () => void,
        onDownloadFailed?: () => void,
    ) {
        const saveFile = (data: ArrayBuffer | undefined | null) => {
            if (data != null) {
                if (!native.fileUtils.isDirectoryExist(dirpath)) {
                    native.fileUtils.createDirectory(dirpath)
                }
                const bytes: any = new Uint8Array(data)
                if (native.fileUtils.writeDataToFile(bytes, filepath)) {
                    oops.log.logView('Remote write file succeed.')
                    loadEnd()
                } else {
                    this.deleteLocalFile(filepath)
                    oops.log.logView('Remote write file failed.')
                    onDownloadFailed?.()
                }
            } else {
                oops.log.logView(`Remote download file failed: ${url}`)
                onDownloadFailed?.()
            }
        }

        let finished = false
        const done = (data: ArrayBuffer | undefined | null) => {
            if (finished) {
                return
            }
            finished = true
            saveFile(data)
        }

        const xhr = new XMLHttpRequest()
        xhr.responseType = 'arraybuffer'
        xhr.timeout = this.XHR_TIMEOUT_MS
        xhr.ontimeout = () => {
            oops.log.logView(`Remote download timeout: ${url}`)
            done(null)
        }
        xhr.onerror = () => {
            oops.log.logView(`Remote download xhr error: ${url}`)
            done(null)
        }
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4) {
                if (xhr.status >= 200 && xhr.status < 300 && xhr.response) {
                    done(xhr.response)
                } else {
                    done(null)
                }
            }
        }.bind(this)
        xhr.open('GET', url, true)
        xhr.send()
    }

    private static applySpriteFrameIfExpecting(sprite: Sprite, url: string, spriteFrame: SpriteFrame): boolean {
        if (!this.isSpriteExpectingUrl(sprite, url)) {
            return false
        }
        sprite.spriteFrame = spriteFrame
        return true
    }

    static normalizeLocalPath(filepath: string): string {
        if (!filepath) return ''
        let normPath = filepath.replace(/\\/g, '/').replace(/\/+/g, '/')
        if (sys.isMobile && !normPath.startsWith(native.fileUtils.getWritablePath())) {
            normPath = native.fileUtils.getWritablePath() + normPath
        }
        return normPath
    }

    static deleteLocalFile(filepath: string): boolean {
        const normPath = this.normalizeLocalPath(filepath)
        if (!normPath) {
            return true
        }
        if (!native.fileUtils.isFileExist(normPath) || native.fileUtils.isDirectoryExist(normPath)) {
            return true
        }
        return native.fileUtils.removeFile(normPath)
    }

    private static guessImageExt(url: string): string | undefined {
        const path = url.split('?')[0].split('#')[0]
        const match = path.match(/\.(png|jpe?g|webp|gif)$/i)
        return match ? match[0].toLowerCase() : undefined
    }
}
