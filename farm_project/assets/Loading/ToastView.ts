import { _decorator, Label, Animation } from 'cc';
import { oops, BasePanel, UIDef } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

@ccclass('ToastView')
export class ToastView extends BasePanel {
    @property(Label)
    lab_content: Label = null!;

    @property(Animation)
    private animation: Animation = null!;

    onLoad() {
        if (this.animation)
            this.animation.on(Animation.EventType.FINISHED, this.onAnimationFinished, this)
    }

    private onAnimationFinished() {
        this.close();
    }

    protected onCreated(args?: any) {
        super.onCreated(args);
        this.toast(args.content, args.useI18n)
    }

    /**
     * 显示提示
     * @param msg       文本
     * @param useI18n   设置为 true 时，使用多语言功能 msg 参数为多语言 key
     */
    toast(msg: string, useI18n: boolean) {
        if (useI18n) {
            this.lab_content.string = oops.language.getLangByID(msg)
        }
        else {
            this.lab_content.string = msg;
        }
    }
}


