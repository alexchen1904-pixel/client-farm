import { Sprite, SpriteFrame } from "cc";
import { DEBUG } from "cc/env";
import { EventDispatcher } from "../Event/EventDispatcher";
import { LanguageData } from "./LanguageData";
import { LanguagePack } from "./LanguagePack";
import { oops } from "../Oops";
import { Constant } from "../Constant";

export enum LanguageEvent {
    /** 语种变化事件 */
    CHANGE = 'LanguageEvent.CHANGE',
    /** 语种资源释放事件 */
    RELEASE_RES = "LanguageEvent.RELEASE_RES"
}

export class LanguageManager extends EventDispatcher {
    private _languages: Array<string> = ["en", "zh"];        // 支持的语言
    private _languagePack: LanguagePack = new LanguagePack();    // 语言包
    private _defaultLanguage: string = "en";                     // 默认语言

    constructor() {
        super();

        const configLanguages = oops.config.game.language;
        if (configLanguages?.length) {
            this._languages = configLanguages.slice();
            this._defaultLanguage = configLanguages[0];
        }
        // 正式包 config 通常仅 ["en"]；DEBUG 农场 Toggle 需可切 zh 验 Variable
        if (DEBUG && this._languages.indexOf("zh") < 0) {
            this._languages.push("zh");
        }

        // 以 config.json 配置为准，不读本地缓存（避免 DEBUG 切换语言后影响正式包）
        const lan = this._defaultLanguage;
        // oops.storage.set("language", lan);
        //强制使用英文
        oops.storage.set("language", "en");

        // 设置语言包路径
        this.pack.json = oops.config.game.languagePathJson;
        this.pack.texture = oops.config.game.languagePathTexture;

        // 加载语言包资源
        this.setLanguage(lan, (success: boolean) => { });
    }

    /** 支持的多种语言列表 */
    get languages(): string[] {
        return this._languages;
    }
    set languages(languages: Array<string>) {
        this._languages = languages;
    }

    /** 设置的当前语言列表中没有配置时，使用默认语言 */
    set default(lang: string) {
        this._defaultLanguage = lang || "en";
    }

    /** 获取当前语种 */
    get current(): string {
        return LanguageData.current;
    }

    /** 语言包 */
    get pack(): LanguagePack {
        return this._languagePack;
    }

    isExist(lang: string): boolean {
        return this.languages.indexOf(lang) > -1;
    }

    /**
     * 获取下一个语种
     */
    getNextLang(): string {
        let supportLangs = this.languages;
        let index = supportLangs.indexOf(LanguageData.current);
        let newLanguage = supportLangs[(index + 1) % supportLangs.length];
        return newLanguage;
    }

    /**
     * 改变语种，会自动下载对应的语种，下载完成回调
     * @param language
     * @param callback
     */
    setLanguage(language: string, callback?: (success: boolean) => void) {
        oops.log.logView("setLanguage:")
        oops.log.logView(language)
        if (language == null || language == "") {
            language = this._defaultLanguage;
        }
        else {
            language = language.toLowerCase();
        }

        let index = this.languages.indexOf(language);
        if (index < 0) {
            oops.log.logView(`当前不支持【${language}】语言，将自动切换到【${this._defaultLanguage}】语言`);
            language = this._defaultLanguage;
        }

        if (language === LanguageData.current) {
            if (callback)
                callback(false);
            return;
        }

        this.loadLanguageAssets(language, (lang: string) => {
            oops.log.logConfig(`当前语言为【${language}】`);
            LanguageData.current = language;
            // this._languagePack.updateLanguage(language);
            this.dispatchEvent(LanguageEvent.CHANGE, lang);
            oops.storage.set("language", lang);
            if (callback)
                callback(true);
        }).then(r => { });
    }

    /**
     * 根据data获取对应语种的字符
     * @param labId 
     * @param arr 
     */
    getLangByID(labId: string): string {
        return LanguageData.getLangByID(labId);
    }

    getFormat(labId: string, ...args: Array<any>): string {
        var str: string = this.getLangByID(labId)
        return str.replace(/{(\d+)}/gm, function (ms, p1) {
            return typeof (args[p1]) == 'undefined' ? ms : args[p1]
        });
    }

    setLanSprite(sprite: Sprite, name: string, bundleName = Constant.bundle_type.Farm) {
        oops.res.load(bundleName, `${LanguageData.current}/${name}/spriteFrame`, SpriteFrame, (err, spriteFrame) => {
            if (err) {
                console.error(err.message);
                return
            }
            if (sprite != null) {
                sprite.spriteFrame = spriteFrame
            }
        })
    }

    /**
     * 下载语言包素材资源
     * 包括语言json配置和语言纹理包
     * @param lang 
     * @param callback 
     */
    loadLanguageAssets(lang: string, callback: Function) {
        lang = lang.toLowerCase();
        return this._languagePack.loadLanguageAssets(lang, callback);
    }

    /**
     * 释放不需要的语言包资源
     * @param lang 
     */
    releaseLanguageAssets(lang: string) {
        lang = lang.toLowerCase();
        this._languagePack.releaseLanguageAssets(lang);
        this.dispatchEvent(LanguageEvent.RELEASE_RES, lang);
    }
}