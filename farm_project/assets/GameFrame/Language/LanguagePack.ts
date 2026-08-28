import { director, error, JsonAsset, TTFFont, warn } from "cc";
import { Logger } from "../Logger";
import { oops } from "../Oops";
import { JsonUtil } from "../Utils/JsonUtil";
import { LanguageData } from "./LanguageData";

export class LanguagePack {
    /** JSON资源目录 */
    json: string = "Json/Language";
    /** 纹理资源目录 */
    texture: string = "language/texture";
    /** SPINE资源目录 */
    spine: string = "language/spine";

    private isLoadFont: boolean = false;

    // 支持的语言对应的json文件名
    private _lanJsonMap: Map<string, string> = new Map([
        ["en", "LanguageEN"],
        ["zh", "LanguageZH"],
    ]);

    /**
     * 下载对应语言包资源
     * @param lang 语言标识
     * @param callback 下载完成回调
     */
    async loadLanguageAssets(lang: string, callback: Function) {
        // await this.loadTexture(lang);
        // await this.loadSpine(lang);
        await this.loadJson(lang);
        // await this.loadTable(lang);

        if (callback != null) {
            callback(lang);
        }
    }

    /** 多语言Excel配置表数据 */
    private loadTable(lang: string) {
        return new Promise(async (resolve, reject) => {
            LanguageData.excel = await JsonUtil.loadAsync("Language");
            if (LanguageData.excel) {
                oops.log.logConfig("config/game/Language", "下载语言包 excel 资源");
            }
            resolve(null);
        });
    }

    /** 纹理多语言资源 */
    private loadTexture(lang: string) {
        return new Promise((resolve, reject) => {
            let path = `${this.texture}/${lang}`;
            oops.res.loadDir(path, (err: any, assets: any) => {
                if (err) {
                    error(err);
                    resolve(null);
                    return;
                }
                oops.log.logConfig(path, "下载语言包 textures 资源");
                resolve(null);
            })
        });
    }

    /** Json格式多语言资源 */
    private loadJson(lang: string) {
        return new Promise((resolve, reject) => {
            let path = `${this.json}/${this._lanJsonMap.get(lang)}`;
            oops.res.load(path, JsonAsset, (err: Error | null, asset: JsonAsset) => {
                if (err) {
                    error(err);
                    resolve(null);
                    return;
                }

                LanguageData.json = asset.json;
                oops.log.logConfig(path, "下载语言包 json 资源");
                if (this.isLoadFont) {
                    oops.res.load(path, TTFFont, (err: Error | null) => {
                        if (err == null) oops.log.logConfig(path, "下载语言包 ttf 资源");

                        resolve(null);
                    });
                }
                else {
                    resolve(null);
                }
            })
        });
    }

    /** SPINE动画多语言资源 */
    private loadSpine(lang: string) {
        return new Promise((resolve, reject) => {
            let path = `${this.spine}/${lang}`;
            oops.res.loadDir(path, (err: any, assets: any) => {
                if (err) {
                    error(err);
                    resolve(null);
                    return;
                }
                oops.log.logConfig(path, "下载语言包 spine 资源");
                resolve(null);
            })
        });
    }

    /**
     * 释放某个语言的语言包资源包括json
     * @param lang 
     */
    releaseLanguageAssets(lang: string) {
        let langTexture = `${this.texture}/${lang}`;
        oops.res.releaseDir(langTexture);
        oops.log.logView(langTexture, "释放语言 texture 资源");

        let langJson = `${this.json}/${lang}`;
        oops.res.release(langJson);
        oops.log.logView(langJson, "释放语言文字资源");

        let langSpine = `${this.spine}/${lang}`;
        oops.res.release(langSpine);
        oops.log.logView(langSpine, "释放语言 spine 资源");
    }
}