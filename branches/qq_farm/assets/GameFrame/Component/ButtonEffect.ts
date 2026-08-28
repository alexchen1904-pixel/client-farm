import { EventTouch, Sprite, Tween, _decorator, Enum, tween, v3, Vec3 } from "cc";
import { oops } from "../Oops";
import ButtonSimple from "./ButtonSimple";
import { SoundNamePref } from "db://assets/GameFrame/SoundNamePref";

const { ccclass, property, menu } = _decorator;

enum ButtonSoundType {
    NORMAL = 0,
    CANCLE = 1,
    TAB = 2,
}
Enum(ButtonSoundType)

const get_audio_name_by_type = function(t: ButtonSoundType): string{
    if(t == ButtonSoundType.NORMAL) {
        return SoundNamePref.btn_click
    }else if(t == ButtonSoundType.CANCLE) {
        return SoundNamePref.btn_cancel
    }else if(t == ButtonSoundType.TAB) {
        return SoundNamePref.tab_switch
    }
    return SoundNamePref.btn_click
}

/** 与 Animator/anim/button_scale_*.anim 一致：按下 0.95，时长 0.08 */
const PRESS_SCALE = 0.95;
const SCALE_DURATION = 0.08;

@ccclass("ButtonEffect")
@menu('ui/button/ButtonEffect')
export default class ButtonEffect extends ButtonSimple {
    @property({
        tooltip: "是否开启"
    })
    disabledEffect: boolean = false;

    @property({
        type: ButtonSoundType,
        visible: true,
    })
    soundType: ButtonSoundType = ButtonSoundType.NORMAL

    private _originScale: Vec3 = null;

    onLoad() {
        super.onLoad();
        this._originScale = this.node.scale.clone();
    }

    onDisable() {
        if (this.node && this.node.isValid) {
            Tween.stopAllByTarget(this.node);
            if (this._originScale) {
                this.node.setScale(this._originScale);
            }
        }
    }

    onDestroy() {
        if (this.node && this.node.isValid) {
            Tween.stopAllByTarget(this.node);
        }
        super.onDestroy();
    }

    /** 按钮禁用效果 */
    get grayscale(): boolean {
        return this.node.getComponent(Sprite)!.grayscale;
    }
    set grayscale(value: boolean) {
        if (this.node.getComponent(Sprite)) {
            this.node.getComponent(Sprite)!.grayscale = value;
        }
    }

    private playPressScale(pressed: boolean) {
        if (!this.node || !this.node.isValid || !this._originScale) {
            return;
        }
        Tween.stopAllByTarget(this.node);
        const target = pressed
            ? v3(
                this._originScale.x * PRESS_SCALE,
                this._originScale.y * PRESS_SCALE,
                this._originScale.z,
            )
            : this._originScale.clone();
        tween(this.node)
            .to(SCALE_DURATION, { scale: target })
            .start();
    }

    protected onTouchStart(event: EventTouch) {
        if (!this.disabledEffect) {
            this.playPressScale(true);
        }
    }

    protected onTouchEnd(event: EventTouch) {
        if (!this.disabledEffect) {
            this.playPressScale(false);
        }

        super.onTouchEnd(event);
    }

    protected OnButtonClick(event: EventTouch) {
        oops.audio.playEffect(get_audio_name_by_type(this.soundType), "Loading");
    }
}
