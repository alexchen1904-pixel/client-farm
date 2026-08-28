import { _decorator, Label, Node } from 'cc';
import { oops, BasePanel, UIDef } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

@ccclass('WaitingView')
export class WaitingView extends BasePanel {
    @property(Node)
    loading: Node = null;

    @property(Label)
    loading_text: Label = null;

    private loading_rotate: number = 0;

    start() {

    }

    update(deltaTime: number) {
        this.loading_rotate += deltaTime * 220;
        this.loading!.setRotationFromEuler(0, 0, this.loading_rotate % 360)
        if (this.loading_rotate >= 360) {
            this.loading_rotate = 0;
        }
    }

    protected onCreated(args?: any) {
        super.onCreated(args);
        const content = args?.content ?? '';
        if (args?.useI18n) {
            this.loading_text.string = oops.language.getLangByID(content);
        } else {
            this.loading_text.string = content;
        }
        const duration = args?.duration ?? 0;
        if (duration > 0) {
            oops.timer.scheduleOnce(this.autoClose, duration)
        }
    }

    private autoClose() {
        oops.ui.hideUI(UIDef.Waiting)
    }

    protected dispose() {
        super.dispose();
        oops.timer.unschedule(this.autoClose)
    }
}


