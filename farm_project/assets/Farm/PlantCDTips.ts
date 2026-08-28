import { _decorator, Component, Label, Node, v3 } from 'cc';
import { FarmLand } from './FarmLand';
import { FormatUtil } from '../GameFrame/Utils/FormatUtil';
import { oops } from 'db://assets/GameFrame';
const { ccclass, property } = _decorator;

//农作物倒计时的提示 少于1小时
@ccclass('PlantCDTips')
export class PlantCDTips extends Component {
    @property(Label)
    timeLbl: Label
    public land: FarmLand
    private update_timer
    private left_t
    public updateLandInfo(land: FarmLand) {
        if (this.update_timer != null) {
            this.unschedule(this.update_timer)
            this.update_timer = null
        }
        this.node.active = true
        let land_pos = land.node.position
        this.node.position = v3(land_pos.x, land_pos.y + 170, 0)
        this.land = land
        let land_info = this.land.land_info
        let server_time = oops.timer.getServerTime()
        this.left_t = land_info.end_time - server_time
        if (this.left_t <= 0) {
            this.left_t = 0
            this.timeLbl.string = FormatUtil.formatTime(this.left_t)
        }
        if (this.left_t > 0) {
            this.update_timer = this.onUpdateTimer.bind(this)
            this.schedule(this.update_timer, 1, this.left_t)
            this.timeLbl.string = FormatUtil.formatTime(this.left_t)
        }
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
        this.node.active = false
    }
}


