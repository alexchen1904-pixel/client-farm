import { _decorator, Component, find, Label, Node, Sprite } from 'cc';
import { CommonHelper, GameUtil, oops, UIDef } from 'db://assets/GameFrame';
const { ccclass, property } = _decorator;

@ccclass('InviteItem')
export class InviteItem extends Component {
    iconMe: Node = null;
    iconOther: Node = null;
    iconEmpty: Node = null;
    des: Node = null;
    head: Node = null;
    private hidePanelFn: (() => void) | null = null;

    protected onLoad(): void {
        this.iconMe = find("iconMe", this.node);
        this.iconOther = find("iconOther", this.node);
        this.iconEmpty = find("iconEmpty", this.node);
        this.head = find("Mask/headImg", this.node);
    }

    onClickHead() {
        CommonHelper.showUIWithWaiting(UIDef.FarmShare);
        this.hidePanelFn?.()
    }

    bindHidePanel(fn: () => void) {
        this.hidePanelFn = fn
    }

    setMe() {
        this.iconMe.active = true;
        this.iconOther.active = false;
        this.iconEmpty.active = false;
        this.des = find("des", this.iconMe);
    }

    setOther() {
        this.iconMe.active = false;
        this.iconOther.active = true;
        this.iconEmpty.active = false;
        this.des = find("des", this.iconOther);
    }

    setEmpty() {
        this.iconMe.active = false;
        this.iconOther.active = false;
        this.iconEmpty.active = true;
        this.des = find("des", this.iconEmpty);
    }

    setHead(avatar: string, face_id: number = 1) {
        const sprite = this.head?.getComponent(Sprite)
        if (!sprite) {
            return
        }
        GameUtil.set_head_img(sprite, avatar ?? "", face_id)
    }

    setDes(des: string) {
        if (this.des) {
            this.des.getComponent(Label).string = des;
        }
    }
}


