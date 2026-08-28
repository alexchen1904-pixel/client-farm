import { _decorator, Component, Node } from 'cc';
import { oops, BasePanel, UIDef } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

@ccclass('NetDisconnectView')
export class NetDisconnectView extends BasePanel {
    start() {

    }

    update(deltaTime: number) {

    }

    protected onInitEvent() {
        super.onInitEvent()
    }

    public onClickClose() {
        oops.ui.hideAll();
        oops.login.goToHall();
    }
}


