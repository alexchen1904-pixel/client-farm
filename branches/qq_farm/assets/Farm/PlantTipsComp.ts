import { _decorator, Component, JsonAsset, Label, Node, v3 } from 'cc';
import { FarmLand } from './FarmLand';
import { oops, StringUtil } from 'db://assets/GameFrame';
import { FormatUtil } from '../GameFrame/Utils/FormatUtil';
import { FarmModel } from '../GameFrame/Models/FarmModel';
const { ccclass, property } = _decorator;
//农作物点击后的提示信息
@ccclass('PlantTipsComp')
export class PlantTipsComp extends Component {
    @property({ type: Label, })
    plantName: Label
    @property({ type: Label, })
    plantTime: Label
    @property({ type: Label, })
    plantGold: Label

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
        this.plantName.string = oops.language.getLangByID("farm_prop_" + land_info.food_id)
        let server_time = oops.timer.getServerTime()
        this.left_t = land_info.end_time - server_time
        if (this.left_t <= 0) {
            this.left_t = 0
            this.plantTime.string = FormatUtil.formatTime(this.left_t)
        }
        this.plantTime.string = FormatUtil.formatTime(this.left_t)
        let plant_cfg_item = oops.config.getSeedCfg(land_info.food_id)
        if (plant_cfg_item != null) {
            //博弈种子显示收益范围
            if (plant_cfg_item.prop_type == 2) {
                this.plantGold.string = "+0-" + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(plant_cfg_item.price * 200))
            } else {
                this.plantGold.string = FormatUtil.convertGold(plant_cfg_item.fruit_count * plant_cfg_item.fruit_value, false, true)
            }
        } else {
            oops.log.logView(`updateLandInfo plant_cfg_item is null ${JSON.stringify(land_info)}`)
        }
        if (this.left_t > 0) {
            this.update_timer = this.onUpdateTimer.bind(this)
            this.schedule(this.update_timer, 1, this.left_t)
            this.plantTime.string = FormatUtil.formatTime(this.left_t)
        }
    }

    public hideTips() {
        if (this.update_timer != null) {
            this.unschedule(this.update_timer)
            this.update_timer = null
        }
        this.node.active = false
    }

    private onUpdateTimer() {
        this.left_t -= 1
        if (this.left_t < 0) {
            this.left_t = 0
            this.hideTips()
            return
        }
        this.plantTime.string = FormatUtil.formatTime(this.left_t)
    }
}


