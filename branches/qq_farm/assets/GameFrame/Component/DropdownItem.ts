import { _decorator, Label, Node } from 'cc';
import { ScrollViewItem } from '../../GameFrame/Component/virtualList/ScrollViewItem';
const { ccclass, property } = _decorator;

@ccclass('DropdownItem')
export class DropdownItem extends ScrollViewItem {

    public onSelectCB: (index: number) => void = null;

    protected index: number = 0;
    private data: {}
    public onRefreshData(index: number, data: any, select_id: number) {
        this.index = index;
        this.data = data;
    }

    onClickItem() {
        if (this.onSelectCB != null) {
            this.onSelectCB(this.index)
        }
    }
}