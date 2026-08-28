import { _decorator, Component, Label } from 'cc';
import { FormatUtil, oops } from 'db://assets/GameFrame';
const { ccclass, property } = _decorator;

@ccclass('FarmInstructionsNode')
export class FarmInstructionsNode extends Component {
    @property(Label)
    normal_land: Label
    @property(Label)
    red_land: Label
    @property(Label)
    black_land: Label
    @property(Label)
    gold_land: Label
    @property(Label)
    purple_land: Label
    @property(Label)
    red_gold_land: Label
    @property(Label)
    black_gold_land: Label
    @property(Label)
    Rose: Label
    @property(Label)
    Tulip: Label
    @property(Label)
    GoldenLotus: Label
    @property(Label)
    GoldenGrapes: Label
    @property(Label)
    BluePoppy: Label
    @property(Label)
    JadeGoldenToad: Label

    protected start(): void {

    }

    public updateData(data: any) {
        for (const item of data.items) {
            if (item.action_type == "reclamation") {
                this.normal_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(1).upgrade_score * item.rate_bp / 10000)
            }
            if (item.action_type == "upgrade") {
                this.red_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(2).upgrade_score * item.rate_bp / 10000)
                this.black_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(3).upgrade_score * item.rate_bp / 10000)
                this.gold_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(4).upgrade_score * item.rate_bp / 10000)
                this.purple_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(5).upgrade_score * item.rate_bp / 10000)
                this.red_gold_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(6).upgrade_score * item.rate_bp / 10000)
                this.black_gold_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(7).upgrade_score * item.rate_bp / 10000)
            }
            if (item.action_type == "gamble_sow") {
                this.Rose.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getSeedCfg(2001).price * item.rate_bp / 10000)
                this.Tulip.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getSeedCfg(2002).price * item.rate_bp / 10000)
                this.GoldenLotus.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getSeedCfg(2003).price * item.rate_bp / 10000)
                this.GoldenGrapes.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getSeedCfg(2004).price * item.rate_bp / 10000)
                this.BluePoppy.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getSeedCfg(2005).price * item.rate_bp / 10000)
                this.JadeGoldenToad.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getSeedCfg(2006).price * item.rate_bp / 10000)
            }
        }
    }
}


