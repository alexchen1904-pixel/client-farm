import { _decorator, Component, Node } from 'cc';
import { oops, BasePanel, UIDef } from "db://assets/GameFrame";
import { SimpleListView } from "db://assets/GameFrame/Component/SimpleListView";
import { FarmSeedShopItem } from "db://assets/Farm/FarmSeedShopItem";
const { ccclass, property } = _decorator;

@ccclass('FarmSeedShopView')
export class FarmSeedShopView extends BasePanel {
    @property(Node)
    content: Node
    @property(Node)
    item: Node

    private seedListView: SimpleListView
    protected onShow(args?: any) {
        this.seedListView = new SimpleListView()
        this.seedListView.init(this.content, this.item, this.onItemUpdateData.bind(this))
        let seed_config = oops.config.seed_config.config
        //筛选一下seed_config，只保留can_buy为1的种子
        seed_config = seed_config.filter(item => item.can_buy == 1)
        // oops.log.logView("seed_config: " + seed_config)
        this.seedListView.updateListData(seed_config)
    }

    protected onInitEvent() {

    }

    private onItemUpdateData(index: number, data: any, item: Node) {
        let itemComp = item.getComponent(FarmSeedShopItem)
        itemComp.onUpdateData(index, data)
    }
}


