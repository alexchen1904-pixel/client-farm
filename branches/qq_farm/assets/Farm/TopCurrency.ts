import { _decorator, Component, Node, Label, Sprite, Prefab, instantiate } from 'cc';
import { GameComponent } from "db://assets/GameFrame/Component/GameComponent";
import { FormatUtil } from "db://assets/GameFrame/Utils/FormatUtil";
import { GameUtil } from "db://assets/GameFrame/Utils/GameUtil";
import { InterEvt, NetEvt } from "db://assets/GameFrame/Event/EventMessage";
import { oops, UIDef } from 'db://assets/GameFrame';
const { ccclass, property } = _decorator;

@ccclass('TopCurrency')
export class TopCurrency extends GameComponent {
    @property(Label)
    nameLabel: Label = null;
    @property(Sprite)
    levelProgress: Sprite = null;
    @property(Label)
    levelLabel: Label = null;
    @property(Sprite)
    icon: Sprite = null;
    @property(Label)
    goldLabel: Label = null;

    @property(Label)
    playerNameLabel: Label = null;
    @property(Sprite)
    playerLevelProgress: Sprite = null;
    @property(Label)
    playerLevelLabel: Label = null;
    @property(Sprite)
    playerIcon: Sprite = null;

    private lastFarmLevel: number = 0

    start() {
        this.enter()
        this.refreshMyInfo()
    }

    enter() {
        this.on(InterEvt.update_gold, this.updateGold, this);
        this.on(InterEvt.update_exp, this.updateExp, this);
        this.on(NetEvt.c2s_login, this.refreshMyInfo, this);
    }

    /** 刷新本人顶部信息（昵称、等级、金币、头像） */
    public refreshMyInfo() {
        const info = oops.login?.user_info
        if (!info) {
            return
        }
        if (this.nameLabel) {
            this.nameLabel.string = info.nickname ?? ""
        }
        this.lastFarmLevel = Number(info.farm_level) || 0
        if (this.levelLabel) {
            this.levelLabel.string = String(info.farm_level ?? "")
        }
        if (this.goldLabel) {
            this.goldLabel.string = FormatUtil.convertGold(info.gold, true)
        }
        if (this.icon) {
            GameUtil.set_head_img(this.icon, info.img_url, info.face_id)
        }
        if (this.levelProgress) {
            this.showLevelProgress(info.farm_exp, info.farm_level, this.levelProgress)
        }
    }

    public showPlayerInfo(data: any) {
        this.playerNameLabel.string = data.nickname
        data.level = GameUtil.getFarmLevel(data.exp)
        this.playerLevelLabel.string = data.level;
        this.showLevelProgress(data.exp, data.level, this.playerLevelProgress)
        GameUtil.set_head_img(this.playerIcon, data.img_url, data.face_id)
    }

    private showLevelProgress(exp: number, level: number, progress: Sprite) {
        let level_cfg = oops.config.getLevelCfg(level)
        if (level_cfg == null) {
            //已达到最大等级
            progress.fillRange = 1
            return
        }
        progress.fillRange = (exp - level_cfg.min) / (level_cfg.max - level_cfg.min)
    }

    updateGold() {
        this.goldLabel.string = FormatUtil.convertGold(oops.login.user_info.gold, true)
    }

    updateExp() {
        const curLevel = Number(oops.login.user_info.farm_level) || 0
        //新增功能：如果等级提升了，弹出提示框，告诉用户已经升级了
        if (curLevel > this.lastFarmLevel) {
            oops.ui.showUI(UIDef.FarmLevelUp)
        }
        this.lastFarmLevel = curLevel
        this.levelLabel.string = String(curLevel)
        this.showLevelProgress(oops.login.user_info.farm_exp, curLevel, this.levelProgress)
    }

}


