import { _decorator, Label, Sprite } from 'cc';
import { ScrollViewItem } from '../../GameFrame/Component/virtualList/ScrollViewItem';
import {oops, BasePanel, UIDef} from "../../GameFrame/Oops";
const { ccclass, property } = _decorator;

@ccclass('<%Name%>')
export class <%Name%> extends ScrollViewItem {
    start() {
        
    }

    update(deltaTime: number) {
        
    }

    private index: number = 0;
    private data: {}
    public onUpdateData(index: number, data) {
        this.index = index;
        this.data = data;
    }
}


