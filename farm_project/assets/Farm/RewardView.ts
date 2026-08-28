import { _decorator, Component, Label, Node, Sprite } from 'cc';
import { oops, BasePanel, UIDef, Constant } from "db://assets/GameFrame";
import { FormatUtil } from "db://assets/GameFrame/Utils/FormatUtil";
import { SoundNamePref } from "db://assets/GameFrame/SoundNamePref";
const { ccclass, property } = _decorator;

@ccclass('RewardView')
export class RewardView extends BasePanel {
    @property(Node)
    gold: Node = null;
    @property(Label)
    goldNum: Label = null;
    @property(Node)
    farmSeedNode: Node
    @property(Sprite)
    seedIcon: Sprite
    @property(Label)
    seedNum: Label

    private callback: Function = null;

    protected onCreated(args?: any) {

    }

    protected onShow(args?: any) {
        oops.log.logView("RewardView onShow " + JSON.stringify(args))
        oops.audio.playEffect(SoundNamePref.level_up, Constant.bundle_type.Farm)
        this.gold.active = false
        this.farmSeedNode.active = false
        if (args != null) {
            if (args.gold != null && args.gold > 0) {
                this.gold.active = true;
                this.goldNum.string = FormatUtil.convertGold(args.gold)
            }
            if (args.callback != null) {
                this.callback = args.callback;
            }
            if (args.reward != null && args.reward[0] != null) {
                let prop = args.reward[0]
                this.farmSeedNode.active = true
                if (prop.prop_kind == 1) {
                    oops.res.loadSpriteFrame(this.seedIcon, "texture/farmSeed", "farm_seed_" + prop.id, Constant.bundle_type.Farm)
                } else if (prop.prop_kind == 2) {
                    oops.res.loadSpriteFrame(this.seedIcon, "texture/farmHall", "img_dikuai2", Constant.bundle_type.Farm)
                } else if (prop.prop_kind == 3) {
                    oops.res.loadSpriteFrame(this.seedIcon, "texture/farmHall", "img_Fertilizer", Constant.bundle_type.Farm)
                }
                this.seedNum.string = "" + prop.quantity
            }
        }
    }

    protected onInitEvent() {
        super.onInitEvent()

    }

    protected onDispose() {
        if (this.callback != null) {
            this.callback();
        }
    }
}


