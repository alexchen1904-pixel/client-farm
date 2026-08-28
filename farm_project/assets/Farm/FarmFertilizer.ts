import { _decorator, Component, Label, Node, v3 } from 'cc';
import { FormatUtil } from '../GameFrame/Utils/FormatUtil';
import { oops } from 'db://assets/GameFrame';
const { ccclass, property } = _decorator;

//施肥按钮倒计时的提示
@ccclass('FarmFertilizer')
export class FarmFertilizer extends Component {
    @property(Label)
    timeLbl: Label
    @property(Node)
    fertilizerTimeNode: Node
    @property(Label)
    fertilizerNumLabel: Label

    private update_timer
    private left_t

    protected onLoad(): void {
        this.updateFertilizerInfo()
    }

    public updateFertilizerInfo() {
        if (this.update_timer != null) {
            this.unschedule(this.update_timer)
            this.update_timer = null
        }
        let fertilizer_cd_end_time = oops.bag.getFertilizerCDEndTime()
        let server_time = oops.timer.getServerTime()
        this.left_t = fertilizer_cd_end_time - server_time
        if (this.left_t <= 0) {
            this.left_t = 0
            this.timeLbl.string = FormatUtil.formatTime(this.left_t)
            this.fertilizerTimeNode.active = false
        }
        if (this.left_t > 0) {
            this.fertilizerTimeNode.active = true
            this.update_timer = this.onUpdateTimer.bind(this)
            this.schedule(this.update_timer, 1, this.left_t)
            this.timeLbl.string = FormatUtil.formatTime(this.left_t)
        }

        //更新化肥数量
        this.fertilizerNumLabel.string = " " + oops.bag.getPropNum(3001)
    }
    private onUpdateTimer() {
        this.left_t -= 1
        if (this.left_t < 0) {
            this.left_t = 0
            this.hideTips()
            return
        }
        this.timeLbl.string = FormatUtil.formatTime(this.left_t)
    }
    public hideTips() {
        if (this.update_timer != null) {
            this.unschedule(this.update_timer)
            this.update_timer = null
        }
        this.fertilizerTimeNode.active = false
    }
}


