import {_decorator, ToggleContainer, Toggle, Label} from "cc"
const { ccclass, property, menu } = _decorator;

@ccclass('ToggleGroup')
@menu("ui/ToggleGroup")
export class ToggleGroup extends ToggleContainer {
    @property(Label)
    commonLabel: Label[] = []
    @property(Label)
    toggleLabel: Label[] = []

    private _selectedIndex: number = 0 // 选中的索引
    public onClickToggleCb: () => void;

    onLoad() {
        for (const toggleItem of this.toggleItems) {
            if (toggleItem.isChecked) {
                this._selectedIndex = this.toggleItems.indexOf(toggleItem)
                break
            }
        }
    }

    get selectedIndex() {
        return this._selectedIndex
    }
    set selectedIndex(value: number) {
        if (this._selectedIndex == value) {
            return
        }
        this._selectedIndex = value
        this.toggleItems[value].isChecked = true
    }

    onClickToggle(toggle: Toggle, customData: any) {
        let index = this.toggleItems.indexOf(toggle)
        if (index > -1 && this._selectedIndex !== index) {
            if (toggle.isChecked) {
                this._selectedIndex = index
            }
            else {
                this._selectedIndex = -1
            }
        }
        if (this.onClickToggleCb != null) {
            this.onClickToggleCb()
        }
    }

    updateToggleLabel(index: number, label: string) {
        if (this.toggleLabel[index] != null) {
            this.toggleLabel[index].string = label
        }
        if (this.commonLabel[index] != null) {
            this.commonLabel[index].string = label
        }
    }
}