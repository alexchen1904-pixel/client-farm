import { _decorator, Node, Toggle, Label, Sprite, instantiate, Prefab } from 'cc';
import { oops, BasePanel, UIDef, ListView, FarmModel, NetEvt, ShareModel } from "db://assets/GameFrame";
import { FarmTaskListItem } from './FarmTaskListItem';
const { ccclass, property } = _decorator;

@ccclass('FarmTaskPanel')
export class FarmTaskPanel extends BasePanel {

    @property(ListView)
    listView: ListView
    @property(Node)
    noData: Node

    protected onShow(args?: any) {
        this.listView.setUpdateDataFun(this.onUpdateItemData.bind(this))
        ShareModel.inst.reqGetTaskRecord()
    }

    private refreshTaskList() {
        if (!this.canUpdateList()) return
        let list = ShareModel.inst.farmTaskOnceList || []
        this.listView.initDatas(list)
        this.noData.active = list.length == 0
    }

    protected onInitEvent() {
        super.onInitEvent()
        this.on(NetEvt.push_task_promotion, this.reqTaskPromotion, this)
        this.on(NetEvt.req_get_promotion_task_reward, this.reqGetPromotionTaskReward, this)
    }

    private canUpdateList(): boolean {
        return this.node != null && this.node.isValid && this.listView != null
    }

    public reqTaskPromotion(evt, args) {
        this.refreshTaskList()
    }

    private reqGetPromotionTaskReward(evt, args) {
        if (!this.canUpdateList()) return
        oops.ui.showUI(UIDef.Reward, args)
        //刷新列表
        this.refreshTaskList()
        //请求背包数据
        oops.bag.reqBagpackData()
    }

    private onUpdateItemData(idx: number, data: any, item: Node) {
        const itemComp = item.getComponent(FarmTaskListItem);
        if (itemComp) {
            itemComp.updateItemData(idx, data);
        }
    }

}

