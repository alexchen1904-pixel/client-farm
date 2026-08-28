import { _decorator, Label, Node, Sprite } from 'cc';
import { oops, BasePanel, Constant, FarmModel } from "db://assets/GameFrame";
import { SoundNamePref } from "db://assets/GameFrame/SoundNamePref";
const { ccclass, property } = _decorator;

@ccclass('FarmLevelUpView')
export class FarmLevelUpView extends BasePanel {
    @property(Label)
    title: Label = null;
    @property(Node)
    count: Node = null;
    @property(Sprite)
    icon: Sprite = null;
    @property(Label)
    btnLabel: Label = null;
    @property(Label)
    tips: Label = null;
    @property(Node)
    btnClose: Node = null;

    private callback: Function = null;
    private cur_open_id: number = null //当前开垦的土地id

    protected onShow(args?: any) {
        oops.log.logView("FarmLevelUpView onShow " + JSON.stringify(args))
        oops.audio.playEffect(SoundNamePref.level_up, Constant.bundle_type.Farm)

        if (args != null && args.cur_open_id) {
            this.cur_open_id = args.cur_open_id

            oops.res.loadSpriteFrame(this.icon, "texture/farmLand", "farm_sellland1", Constant.bundle_type.Farm)
            this.btnLabel.string = oops.language.getLangByID("name_ok")
            this.tips.string = oops.language.getLangByID("farm_land_voucher_open")
            this.title.string = oops.language.getLangByID("prompt_title")
            this.btnClose.active = false
            //判断一下土地卷是否足够
            let conut = oops.bag.getPropNum(1201)
            this.count.getComponent(Label).string = String(conut)
        } else {
            this.cur_open_id = null
            oops.res.loadSpriteFrame(this.icon, "texture/farmHall", "img_toucai", Constant.bundle_type.Farm)
            this.btnLabel.string = oops.language.getLangByID("recv_happy")
            this.tips.string = oops.language.getLangByID("farm_agent_daily_steal_limit")
            this.title.string = oops.language.getLangByID("farm_agent_upgrade_reward")
            this.btnClose.active = true
            //获取当前土地等级
            const curLevel = Number(oops.login.user_info.farm_level) || 0
            const curLevelCfg = oops.config.getLevelCfg(curLevel)
            if (curLevelCfg) {
                this.count.getComponent(Label).string = "x" + curLevelCfg.daily_steal_limit
            }
        }
    }

    public onClickClose(event: any, customEventData: any): void {
        if (this.cur_open_id != null) {
            FarmModel.inst.reqFarmOpenUpBatch()
        }
        super.onClickClose(event, customEventData);
    }

    protected onDispose() {
        this.cur_open_id = null
        if (this.callback != null) {
            this.callback();
        }
    }
}


