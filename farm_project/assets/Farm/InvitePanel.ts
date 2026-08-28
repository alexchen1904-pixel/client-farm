import { _decorator, Node, tween, Tween, TweenEasing, UITransform, v3, Vec3 } from 'cc';
import { BasePanel, CommonHelper, FarmModel, GameUtil, NetEvt, oops, UIDef } from 'db://assets/GameFrame';
import { InviteItem } from './InviteItem';
const { ccclass, property } = _decorator;

@ccclass('InvitePanel')
export class InvitePanel extends BasePanel {
    @property(Node)
    inviteBtn: Node = null;
    @property(Node)
    redPoint: Node = null;
    @property(Node)
    taskBtn: Node = null;
    @property(Node)
    hideBtn: Node = null;
    @property(Node)
    bgNode: Node = null;
    @property(InviteItem)
    itemNodeList: InviteItem[] = [];

    private _bgRestPos: Vec3 = null;
    private _isOpen = false;
    private _isTweening = false;
    private readonly _slideDuration = 0.25;

    protected onShow(args?: any): void {
        this.setTaskTipActive(false);
        this.initInviteItem();
        this.applyCollapsedState();
        // 等布局完成后再收一次，避免首帧仍显示展开态
        this.scheduleOnce(() => {
            if (this.isValid && !this._isOpen) {
                this.applyCollapsedState();
            }
        }, 0);
    }

    /** 任务跳转等：侧栏未展开时自动滑出 */
    public tryOpenPanel() {
        if (this.isOpen() || this._isTweening) {
            return;
        }
        this.showAction("show");
    }

    /** 访问他人农场时隐藏邀请入口 */
    public setSideEntryVisible(visible: boolean) {
        if (!visible) {
            if (this._isOpen) {
                this.showAction("hide");
            } else {
                this.applyCollapsedState();
            }
            this.node.active = false;
            return;
        }
        this.node.active = true;
        if (!this._isOpen) {
            this.applyCollapsedState();
        }
    }

    initInviteItem() {
        for (let i = 0; i < this.itemNodeList.length; i++) {
            const item = this.itemNodeList[i];
            item.bindHidePanel(() => this.showAction("hide"));
            item.setDes(i == 0 ? "My team" : "Invite");
            if (i == 0) {
                item.setMe();
                this.refreshSelfHead(item);
            } else {
                item.setEmpty();
            }
        }
    }

    /** 清除本人头像失败标记并重新拉取（FarmView 进入自己农场时） */
    public retrySelfHead() {
        const item = this.itemNodeList[0];
        if (!item) {
            return;
        }
        this.refreshSelfHead(item);
    }

    /** 与 TopCurrency 一致：本人头像用 login.user_info，可复用已下载缓存 */
    private refreshSelfHead(item: InviteItem) {
        const info = oops.login?.user_info;
        if (!info) {
            return;
        }
        item.setHead(info.img_url ?? "", info.face_id);
    }

    public isOpen(): boolean {
        return this._isOpen;
    }

    /** InviteBtn 点击（prefab 绑定） */
    public onClickInvite() {
        this.showAction(this._isOpen ? "hide" : "show");
    }

    onClickTask() {
        CommonHelper.showUIWithWaiting(UIDef.FarmTask);
        this.showAction("hide");
    }

    onClickArrow() {
        this.showAction("hide");
    }

    public onClickClose() {
        this.showAction("hide");
    }

    public showAction(type: string) {
        if (this._isTweening || !this.bgNode) {
            return;
        }
        if (type == "show") {
            if (this._isOpen) {
                return;
            }
            this.openPanel();
        } else if (type == "hide") {
            if (!this._isOpen) {
                return;
            }
            this.closePanel();
        }
    }

    private cacheBgRestPos() {
        if (!this._bgRestPos && this.bgNode) {
            this._bgRestPos = this.bgNode.position.clone();
        }
    }

    private ensureReady() {
        this.cacheBgRestPos();
        if (!this.node.active) {
            this.node.active = true;
        }
        const main = this.node.getChildByName('main');
        if (main) {
            main.active = true;
        }
    }

    private getHiddenPos(): Vec3 {
        this.cacheBgRestPos();
        const width = this.bgNode.getComponent(UITransform)?.width ?? 920;
        return v3(this._bgRestPos.x + width, this._bgRestPos.y, this._bgRestPos.z);
    }

    private applyCollapsedState() {
        if (!this.bgNode) {
            return;
        }
        this._isOpen = false;
        const main = this.node.getChildByName('main');
        if (main) {
            main.active = true;
        }
        const mask = this.node.getChildByName('mask');
        if (mask) {
            mask.active = false;
        }
        if (this.inviteBtn) {
            this.inviteBtn.active = true;
        }
        this.cacheBgRestPos();
        this.bgNode.setPosition(this.getHiddenPos());
    }

    private setExpanded(expanded: boolean) {
        this._isOpen = expanded;
        const mask = this.node.getChildByName('mask');
        if (mask) {
            mask.active = expanded;
        }
        if (this.inviteBtn) {
            this.inviteBtn.active = !expanded;
        }
    }

    private slideBg(to: Vec3, easing: TweenEasing, onDone: () => void) {
        Tween.stopAllByTarget(this.bgNode)
        this._isTweening = true;
        tween(this.bgNode)
            .to(this._slideDuration, { position: to }, { easing })
            .call(() => {
                this._isTweening = false;
                onDone();
            })
            .start();
    }

    private openPanel() {
        this.ensureReady();
        this.setExpanded(true);
        if (this.redPoint) {
            this.redPoint.active = false;
        }
        FarmModel.inst.reqFarmTeamPanel();
        this.bgNode.setPosition(this.getHiddenPos());
        this.slideBg(this._bgRestPos.clone(), 'cubicOut', () => { });
    }

    private closePanel() {
        Tween.stopAllByTarget(this.bgNode)
        this.slideBg(this.getHiddenPos(), 'cubicIn', () => {
            this.applyCollapsedState();
        });
    }

    public setTaskTipActive(pActive: boolean) {
        this.taskBtn.active = pActive;
    }

    protected onInitEvent() {
        super.onInitEvent();
        this.on(NetEvt.req_farm_team_panel, this.reqFarmTeamPanel, this);
    }

    public reqFarmTeamPanel(evt, args) {
        this.setSelfInfo(args.self_info);
        this.setTaskTipActive(args.claimable_fertilizer_total > 0);

        const preview = (args?.team_preview ?? []).slice(0, 3);
        preview.sort((a, b) => b.farm_level - a.farm_level);

        for (let i = 0; i < preview.length; i++) {
            const item = this.itemNodeList[i + 1];
            if (!item) {
                break;
            }
            item.setOther();
            item.setDes(preview[i].nickname);
            item.setHead(preview[i].avatar, preview[i].face_id);
        }

        for (let j = preview.length + 1; j < this.itemNodeList.length; j++) {
            const item = this.itemNodeList[j];
            if (!item) {
                continue;
            }
            item.setEmpty();
            item.setDes("Invite");
            item.setHead("");
        }
    }

    setSelfInfo(args) {
        const nickname = "My Team";
        const item = this.itemNodeList[0];
        item.setDes(nickname);
        const info = oops.login?.user_info;
        const url = String(args?.avatar ?? "").trim() || String(info?.img_url ?? "").trim();
        item.setHead(url, args?.face_id ?? info?.face_id);
    }

    protected onDispose(): void {
        super.onDispose();
        if (this.bgNode) {
            Tween.stopAllByTarget(this.bgNode);
        }
        this._isTweening = false;
    }
}
