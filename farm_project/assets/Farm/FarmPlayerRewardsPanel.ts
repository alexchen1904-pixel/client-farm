import { _decorator, Button, Label, Node, } from 'cc';
import { oops, BasePanel, NetEvt, SoundNamePref, FarmModel, FormatUtil, ButtonEffect, BreathingLightEffect } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

@ccclass('FarmPlayerRewardsPanel')
export class FarmPlayerRewardsPanel extends BasePanel {

    @property(Label)
    remainingVirtualPoolBalance: Label
    @property(Label)
    totalLikeCount: Label
    @property(Node)
    likeBtn: Node
    private isLikedToday: boolean = false
    @property(BreathingLightEffect)
    breathingLightEffect: BreathingLightEffect

    protected onShow(args?: any) {
        FarmModel.inst.reqFarmFundPage()
    }

    public updateData(args: any) {
        let total_like_count = args.total_like_count
        //如果self_like_pending为1，则总点赞数加1 因为我的点赞尚未合入总点赞数
        if (args.self_like_pending == 1) {
            total_like_count += 1
        }
        this.remainingVirtualPoolBalance.string = "$" + FormatUtil.formatThreeDotNumber(FormatUtil.convertGoldByNumber(args.remaining_virtual_pool_balance))
        this.totalLikeCount.string = FormatUtil.formatNumberUnit(total_like_count, true, 5)
        this.isLikedToday = args.liked_today == 1

        this.likeBtn.getComponent(Button).interactable = !this.isLikedToday
        // this.likeBtn.getComponent(ButtonEffect).grayscale = this.isLikedToday
        this.likeBtn.getComponent(ButtonEffect).disabledEffect = this.isLikedToday

        //呼吸灯动效(没有开启按钮时才开启，开启后呼吸灯动效停止)
        if (!this.isLikedToday) {
            this.breathingLightEffect.play()
        } else {
            this.breathingLightEffect.stop()
        }
    }

    public onClickLikeBtn() {
        if (this.isLikedToday) {
            return
        }
        FarmModel.inst.reqFarmFundPageLike()
    }

    protected onInitEvent() {
        super.onInitEvent()
        this.on(NetEvt.req_farm_fund_page, this.reqFarmFundPage, this)
        this.on(NetEvt.req_farm_fund_page_like, this.reqFarmFundPageLike, this)
    }

    public reqFarmFundPage(evt, args) {
        oops.log.logView("reqFarmFundPage " + JSON.stringify(args))
        this.updateData(args)
    }

    public reqFarmFundPageLike(evt, args) {
        oops.log.logView("reqFarmFundPageLike " + JSON.stringify(args))
        this.updateData(args)
    }
}


