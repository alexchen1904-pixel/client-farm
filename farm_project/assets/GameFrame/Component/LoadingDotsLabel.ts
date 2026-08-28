import { Component, Label, _decorator, macro } from "cc";
import { oops } from "../Oops";
import { LanguageEvent } from "../Language/Language";

const { ccclass, property, menu } = _decorator;
const DOTS = ["", ".", "..", "..."];

/** UICanvas 底部 loading 提示：省略号动画 + 可切换多语言 key */
@ccclass("LoadingDotsLabel")
@menu("ui/label/LoadingDotsLabel")
export class LoadingDotsLabel extends Component {
    private static _inst: LoadingDotsLabel | null = null;

    @property(Label)
    label: Label = null!;

    @property
    defaultLangKey = "loading_and_waiting";

    private _langKey = "";
    private _suffix = "";
    private _dot = 0;

    static setPrompt(langKey: string, suffix = "") {
        LoadingDotsLabel._inst?.setLangKey(langKey, suffix);
    }

    static show() {
        if (LoadingDotsLabel._inst) LoadingDotsLabel._inst.node.active = true;
    }

    static hide() {
        if (LoadingDotsLabel._inst) LoadingDotsLabel._inst.node.active = false;
    }

    onLoad() {
        LoadingDotsLabel._inst = this;
        this._langKey = this.defaultLangKey;
    }

    onDestroy() {
        if (LoadingDotsLabel._inst === this) LoadingDotsLabel._inst = null;
    }

    onEnable() {
        oops.message.on(LanguageEvent.CHANGE, this.refreshText, this);
        this.schedule(this.onDotTick, 1, macro.REPEAT_FOREVER, 0);
        this.refreshText();
    }

    onDisable() {
        oops.message.off(LanguageEvent.CHANGE, this.refreshText, this);
        this.unschedule(this.onDotTick);
    }

    setLangKey(langKey: string, suffix = "") {
        this._langKey = langKey || this.defaultLangKey;
        this._suffix = suffix;
        this._dot = 0;
        this.refreshText();
    }

    private onDotTick() {
        this._dot = (this._dot + 1) % DOTS.length;
        this.refreshText();
    }

    private refreshText() {
        if (!this.label?.isValid || !oops.language) return;
        const base = oops.language.getLangByID(this._langKey || this.defaultLangKey);
        this.label.string = base + this._suffix + DOTS[this._dot];
    }
}
