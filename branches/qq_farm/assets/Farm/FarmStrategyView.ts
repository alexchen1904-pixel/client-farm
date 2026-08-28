import { _decorator, Node, ToggleContainer, Toggle, Label } from 'cc';
import { BasePanel } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

@ccclass('FarmStrategyView')
export class FarmStrategyView extends BasePanel {
    @property(Node)
    itemNodeList: Node[] = [];
    @property(ToggleContainer)
    toggleGroup: ToggleContainer;
    @property(Label)
    tgLabel: Label;

    private curIndex: number = 0;

    onToggleChanged(toggle: Toggle, customData: any) {
        let index = this.toggleGroup.toggleItems.indexOf(toggle)
        if (index === this.curIndex)
            return
        this.itemNodeList[this.curIndex].active = false;
        this.itemNodeList[index].active = true;
        this.curIndex = index;
    }
}


