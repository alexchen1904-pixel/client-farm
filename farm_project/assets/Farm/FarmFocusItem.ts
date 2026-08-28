import { _decorator } from 'cc';
import { FarmRankItem } from './FarmRankItem';
import { FarmModel, oops } from '../GameFrame';
const { ccclass, property } = _decorator;

@ccclass('FarmFocusItem')
export class FarmFocusItem extends FarmRankItem {

    onClickAdd() {
        oops.log.logView("onClickAdd")
        let follow_list = FarmModel.inst.follow_list
        if (follow_list != null) {
            for (let i = 0; i < follow_list.length; i++) {
                if (follow_list[i].user_bio.account_id == this.data.user_bio.account_id) {
                    follow_list[i].is_follow = true
                    this.data.is_follow = true
                    break
                }
            }
        }
        this.removeBtn.active = this.data.is_follow
        this.addBtn.active = !this.data.is_follow
    }
    onClickRemove() {
        oops.log.logView("onClickRemove")
        let follow_list = FarmModel.inst.follow_list
        if (follow_list != null) {
            for (let i = 0; i < follow_list.length; i++) {
                if (follow_list[i].user_bio.account_id == this.data.user_bio.account_id) {
                    follow_list[i].is_follow = false
                    this.data.is_follow = false
                    break
                }
            }
        }
        this.removeBtn.active = this.data.is_follow
        this.addBtn.active = !this.data.is_follow
    }
}


