import { Sprite, SpriteAtlas, isValid } from "cc"
import { oops } from "../Oops"
import { Constant } from "../Constant"
import { DownloadRemoteImg } from "../NativePlatform/DownloadRemoteImg"

export type HeadImgFallback = {
    bundleName?: string
    face_id?: number
}

export class GameUtil {

    /** 兜底默认头像（图集缺失时）：Farm bundle texture/farmHall/head_def */
    private static readonly DEFAULT_HEAD_DIR = "texture/farmHall"
    private static readonly DEFAULT_HEAD_NAME = "head_def"
    /** 默认头像图集：texture/farmHead/touxiang → img_touxiang0..45 */
    private static readonly HEAD_ATLAS_PATH = "texture/farmHead/touxiang"
    private static readonly HEAD_FRAME_COUNT = 46
    private static _headAtlas: SpriteAtlas | null = null
    /** 防止默认头像异步加载完成后覆盖已成功的远程图 */
    private static _headFallbackGen = new WeakMap<Sprite, number>()
    /** 本会话已成功展示的远程头像 URL，避免重复 set_head_img 时闪回默认图 */
    private static _spriteLoadedUrl = new WeakMap<Sprite, string>()

    static set_sprite(icon: Sprite, name: string) {
        if (icon.spriteAtlas != null) {
            icon.changeSpriteFrameFromAtlas(name)
            //icon.spriteFrame = icon.spriteAtlas.getSpriteFrame(name)
        } else {
            console.error("set_sprite spriteAtlas is null")
        }
    }

    static set_gender(icon: Sprite, gender) {
        let name = gender == 1 ? "X_xb_nan" : "X_xb_nv";
        icon.changeSpriteFrameFromAtlas(name)
    }

    static get_share_medal_level(level) {
        let name = "X_xunzhang_xiao_" + level
        return name
    }

    static get_share_medal_level_big(level) {
        let name = "X_xunzhang_" + level
        return name
    }


    static my_inviter_way_icon: Map<number, string> = new Map([
        [1, "R_rj_fj"],
        [2, "R_rj_wx"],
        [3, "R_rj_zalo"],
    ])

    static get_my_inviter_way_icon(way) {
        let name = this.my_inviter_way_icon[way]
        return name
    }

    /**
     * face_id → 默认头像帧下标（0..45），对齐 setLoadPlayerHead 的 %46 规则。
     * face_id 非 0 且整除 46 时落到 5，避免落到 0。
     */
    static resolveFaceHeadIndex(face_id?: number): number {
        const id = Number(face_id) || 0
        let index = id % GameUtil.HEAD_FRAME_COUNT
        if (id !== 0 && index === 0) {
            index = 5
        }
        return index
    }

    static loadDefaultHeadSprite(
        icon: Sprite,
        bundleName: string = Constant.bundle_type.Farm,
        fallbackGen?: number,
        face_id: number = 0,
    ) {
        if (!icon || !isValid(icon, true)) {
            return
        }
        const canApply = fallbackGen == null
            ? undefined
            : () => GameUtil.canApplyHeadFallback(icon, fallbackGen)
        GameUtil.applyFaceHeadFrame(icon, face_id, bundleName, canApply)
    }

    private static applyFaceHeadFrame(
        icon: Sprite,
        face_id: number,
        bundleName: string,
        canApply?: () => boolean,
    ) {
        const index = GameUtil.resolveFaceHeadIndex(face_id)
        const frameName = `img_touxiang${index}`
        const applyAtlas = (atlas: SpriteAtlas) => {
            if (!icon || !isValid(icon, true)) {
                return
            }
            if (canApply && !canApply()) {
                return
            }
            const frame = atlas.getSpriteFrame(frameName)
                ?? atlas.getSpriteFrame(`${frameName}.png`)
            if (frame) {
                icon.spriteFrame = frame
                return
            }
            oops.res.loadSpriteFrame(
                icon,
                GameUtil.DEFAULT_HEAD_DIR,
                GameUtil.DEFAULT_HEAD_NAME,
                bundleName,
                canApply,
            )
        }

        if (GameUtil._headAtlas && isValid(GameUtil._headAtlas)) {
            applyAtlas(GameUtil._headAtlas)
            return
        }

        oops.res.load(bundleName, GameUtil.HEAD_ATLAS_PATH, SpriteAtlas, (err: Error | null, atlas: SpriteAtlas) => {
            if (err || !atlas || !isValid(atlas)) {
                oops.res.loadSpriteFrame(
                    icon,
                    GameUtil.DEFAULT_HEAD_DIR,
                    GameUtil.DEFAULT_HEAD_NAME,
                    bundleName,
                    canApply,
                )
                return
            }
            GameUtil._headAtlas = atlas
            applyAtlas(atlas)
        })
    }

    private static nextHeadFallbackGen(icon: Sprite): number {
        const next = (GameUtil._headFallbackGen.get(icon) ?? 0) + 1
        GameUtil._headFallbackGen.set(icon, next)
        return next
    }

    private static canApplyHeadFallback(icon: Sprite, gen: number): boolean {
        return GameUtil._headFallbackGen.get(icon) === gen
    }

    private static invalidateHeadFallback(icon: Sprite): void {
        GameUtil.nextHeadFallbackGen(icon)
    }

    static set_head_img(
        icon: Sprite,
        img_url,
        face_id = 0,
        bundleName: string = Constant.bundle_type.Farm,
    ) {
        if (!icon || !isValid(icon, true)) {
            return
        }
        const faceIdNum = Number(face_id) || 0
        const fallback: HeadImgFallback = { bundleName, face_id: faceIdNum }
        const url = img_url != null ? String(img_url).trim() : ""

        // 有 face_id 优先用默认图集头像（不走远程 URL）
        if (faceIdNum > 0) {
            GameUtil._spriteLoadedUrl.delete(icon)
            DownloadRemoteImg.setSpriteExpectedUrl(icon, "")
            const fallbackGen = GameUtil.nextHeadFallbackGen(icon)
            GameUtil.loadDefaultHeadSprite(icon, bundleName, fallbackGen, faceIdNum)
            return
        }

        if (url === "") {
            GameUtil._spriteLoadedUrl.delete(icon)
            const fallbackGen = GameUtil.nextHeadFallbackGen(icon)
            GameUtil.loadDefaultHeadSprite(icon, bundleName, fallbackGen, 0)
            return
        }

        const loadedUrl = GameUtil._spriteLoadedUrl.get(icon)
        if (loadedUrl === url && icon.spriteFrame) {
            return
        }

        DownloadRemoteImg.setSpriteExpectedUrl(icon, url)
        if (loadedUrl !== url) {
            const fallbackGen = GameUtil.nextHeadFallbackGen(icon)
            GameUtil.loadDefaultHeadSprite(icon, bundleName, fallbackGen, 0)
        }
        this.set_sprite_by_url(icon, url, fallback)
    }

    static set_head_img_bio(icon: Sprite, user_bio) {
        this.set_head_img(icon, user_bio.img_url, user_bio.face_id)
    }

    static set_sprite_by_url(icon: Sprite, img_url: string, fallback?: HeadImgFallback) {
        if (!icon || !isValid(icon, true) || !icon.node || !isValid(icon.node, true)) {
            return
        }
        DownloadRemoteImg.setSpriteExpectedUrl(icon, img_url)
        DownloadRemoteImg.imageLoadSprite(img_url, icon, (success) => {
            if (!isValid(icon, true)) {
                return
            }
            if (success) {
                GameUtil._spriteLoadedUrl.set(icon, img_url)
                GameUtil.invalidateHeadFallback(icon)
                return
            }
            GameUtil._spriteLoadedUrl.delete(icon)
            if (fallback) {
                const gen = GameUtil.nextHeadFallbackGen(icon)
                GameUtil.loadDefaultHeadSprite(
                    icon,
                    fallback.bundleName,
                    gen,
                    Number(fallback.face_id) || 0,
                )
            }
        })
    }

    //分享背景
    static get_share_bg_icon(id) {
        return "pro_share_" + id
    }

    static getFarmLevel(exp: number) {
        exp = exp || 0
        const list = oops.config?.farm_level_config?.config
        if (!list || list.length === 0) return 1

        // 直接遍历配置，避免用 length 推导 id（配置里可能包含 level=0 或不连续）
        let maxLevel = 1
        for (const cfg of list) {
            if (!cfg) continue
            // 0 级通常是占位/初始档，按需跳过
            if (cfg.id != null && cfg.id > maxLevel) maxLevel = cfg.id

            if (cfg.id == null || cfg.id <= 0) continue
            if (cfg.max == null) continue

            if (exp < cfg.max) {
                return cfg.id
            }
        }
        // 经验超过最后一档上限时，返回最大等级
        return maxLevel
    }

}
