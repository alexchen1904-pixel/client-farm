import { _decorator, Component, Label, Node } from 'cc';
import { oops, BasePanel, UIDef, CommonHelper, HttpReturn, StringUtil, LoginModel } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

@ccclass('NoticeView')
export class NoticeView extends BasePanel {
    @property(Label)
    titleLabel: Label = null;
    @property(Label)
    contentLabel: Label = null;
    @property(Label)
    timeLabel: Label = null;

    private data: any = null;

    protected onCreated(args?: any) {
        this.data = args;
        this.titleLabel.string = this.data.title;
        this.contentLabel.string = this.data.content;
        this.timeLabel.string = this.data.time;
    }

    protected onInitEvent() {
        super.onInitEvent()

    }

    public onClickClose(event: any, customEventData: any) {
        if (this.data.phase && this.data.phase == "maintaining") {
            LoginModel.inst.goToHall()
        }
        super.onClickClose(event, customEventData);
    }
}


