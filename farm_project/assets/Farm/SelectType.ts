import { _decorator, Component, Node } from 'cc';
import { ToggleGroup } from "db://assets/GameFrame/Component/ToggleGroup";
const { ccclass, property } = _decorator;

@ccclass('SelectType')
export class SelectType extends Component {
    @property(ToggleGroup)
    dateGroup: ToggleGroup;

    private currentIndex: number = 0;
    private isRefreshData: boolean = true;

    onSelectType: (index: number, start?: Date, end?: Date) => void;

    onLoad() {
        this.dateGroup.onClickToggleCb = this.onClickToggle.bind(this);
    }

    onClickClose() {
        this.node.active = false
    }

    onCloseCustom() {
        this.isRefreshData = false
        this.dateGroup.selectedIndex = this.currentIndex
        this.isRefreshData = true
    }

    private onClickToggle() {
        if (!this.isRefreshData) {
            return;
        }
        this.currentIndex = this.dateGroup.selectedIndex
        if (this.onSelectType) {
            this.onSelectType(this.currentIndex);
        }
    }

    show() {
        this.node.active = true
        this.isRefreshData = true;
    }
}


