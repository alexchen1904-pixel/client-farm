import { _decorator, Component, Label, Node, Sprite } from 'cc';
import { GameUtil } from '../GameFrame/Utils/GameUtil';
import { oops, Constant } from 'db://assets/GameFrame';
import { FarmModel } from '../GameFrame/Models/FarmModel';
import { CommonHelper } from '../GameFrame/Managers/CommonHelper';
import { InterEvt } from '../GameFrame/Event/EventMessage';
import { FarmView } from './FarmView';
import { UIDef } from '../GameFrame/UIDef';
const { ccclass, property } = _decorator;

@ccclass('FarmRankItem')
export class FarmRankItem extends Component {
    @property(Sprite)
    head_icon: Sprite
    @property(Label)
    nameLbl: Label
    @property(Label)
    lvLbl: Label
    @property(Label)
    rankLbl: Label
    @property(Sprite)
    rankSpr: Sprite
    @property(Node)
    addBtn: Node
    @property(Node)
    removeBtn: Node
    @property(Node)
    canSteal: Node

    public data
    public updateItemData(index: number, data) {
        this.data = data
        let user_bio = data.user_bio
        GameUtil.set_head_img(this.head_icon, user_bio.img_url, user_bio.face_id)
        this.nameLbl.string = user_bio.nickname
        this.lvLbl.string = `Lv ${data.farm_level}`
        if (data.rank <= 3) {
            this.rankLbl.node.active = false
            this.rankSpr.node.active = true
            oops.res.loadSpriteFrame(this.rankSpr, "texture/farmHall", "P_phb_" + data.rank, Constant.bundle_type.Farm)
        } else {
            this.rankLbl.node.active = true
            this.rankSpr.node.active = false
            this.rankLbl.string = data.rank
        }
        this.canSteal.active = user_bio.CanSteal == 1
        this.removeBtn.active = data.is_follow
        this.addBtn.active = !data.is_follow
        if (user_bio.account_id == oops.login.user_info.account_id) {
            this.removeBtn.active = false
            this.addBtn.active = false
        }
    }

    onClickAdd() {
        FarmModel.inst.reqUserFollow(this.data.user_bio.account_id, 1)
    }
    onClickRemove() {
        FarmModel.inst.reqUserFollow(this.data.user_bio.account_id, 0)
    }
    onClickBg() {
        oops.log.logView(`onClickBg ${JSON.stringify(this.data)}`)
        //请求进去农场
        let visit_bio = FarmModel.inst.visit_bio
        oops.log.logView(`visit_bio ${JSON.stringify(visit_bio)}`)
        oops.log.logView(`this.data.user_bio.account_id ${this.data.user_bio.account_id}`)
        if (visit_bio == null || visit_bio.account_id != this.data.user_bio.account_id) {
            if (this.data.user_bio.account_id == oops.login.user_info.account_id) {
                oops.message.dispatchEvent(InterEvt.go_to_my_farm)
                return
            }
            FarmModel.inst.reqFarmUserInfo(this.data.user_bio.account_id)
            CommonHelper.showWaiting()
        } else if (visit_bio.account_id == this.data.user_bio.account_id) {
            CommonHelper.toast("farm_already_in_this_farm", true)
            oops.log.logView(`isCanPickupOtherPlayer ${oops.ui.getUI<FarmView>(UIDef.Farm)?.isCanPickupOtherPlayer()}`)
            oops.log.logView(`this.canSteal.active ${this.canSteal.active}`)
            //说明土地状态发生了变化，需要重新请求
            if (oops.ui.getUI<FarmView>(UIDef.Farm)?.isCanPickupOtherPlayer() !== this.canSteal.active) {
                FarmModel.inst.reqFarmUserInfo(this.data.user_bio.account_id)
                CommonHelper.showWaiting()
            }
        }
    }
}


