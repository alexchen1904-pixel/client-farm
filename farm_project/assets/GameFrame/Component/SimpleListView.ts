import { _decorator, ScrollView, instantiate, Node, UITransform, macro } from 'cc';
import {Variable} from "db://assets/GameFrame/Variable";
//import {DoublyLinkedList} from "./virtualList/DoublyLinkedList"
const { ccclass, property, requireComponent } = _decorator;
type UpdateItemFunc = (idx: number, data, item: Node) => void;
//非重用的scrollview 依赖scrollview
@requireComponent(ScrollView)
export class SimpleListView {
    //@property(ScrollView)
    //private scrollView: ScrollView = null;
    //
    // private cacheNodeList: DoublyLinkedList<Node> = new DoublyLinkedList()
    // private useNodeList : DoublyLinkedList<Node> = new DoublyLinkedList()

    // private clearNodes() {
    //     while(this.useNodeList.size() > 0) {
    //         var item = this.useNodeList.popLast()
    //         item.active = false
    //         this.cacheNodeList.tailAppend(item)
    //     }
    // }
    private content: Node
    private tempNode: Node
    private edibox_string
    private onUpdateItemFunc: UpdateItemFunc
    public is_refresy_delay: boolean = false
    public init(content: Node, tempNode: Node, onUpdateItem: UpdateItemFunc) {
        this.content = content
        this.tempNode = tempNode
        this.onUpdateItemFunc = onUpdateItem
    }
    private is_schedule = false
    public setRefreshDelay(b) {
        this.is_refresy_delay = b
        if(this.is_refresy_delay && !this.is_schedule) {
            this.is_schedule = true
            this.content.getComponent(UITransform).schedule(this.update.bind(this), 0, macro.REPEAT_FOREVER)
        }
    }
    private datas: any[]
    private refresh_idx = 0
    private data_len
    private childCount
    public updateListData(datas: any[]) {
        this.datas = datas
        let childCount = this.content.children.length
        this.childCount = childCount
        let data_len = datas.length
        this.data_len = data_len
        if(this.is_refresy_delay) {
            this.refresh_idx = 0
            //隐藏多余的组件
            if(data_len < childCount) {
                for(let i = data_len; i < childCount; i++) {
                    this.content.children[i].active = false
                }
            }
            return
        }
        for(let i = 0; i < data_len; i++) {
            let itemGo: Node
            if( i < childCount) {
                itemGo = this.content.children[i]
            }else {
                itemGo = instantiate(this.tempNode)
                let variable = itemGo.getComponent(Variable)
                if (variable != null) {
                    variable.updateLanguage()
                }
            }
            itemGo.setParent(this.content)
            itemGo.active = true
            if(this.onUpdateItemFunc != null) {
                this.onUpdateItemFunc(i, datas[i], itemGo)
            }
        }
        //隐藏多余的组件
        if(data_len < childCount) {
            for(let i = data_len; i < childCount; i++) {
                this.content.children[i].active = false
            }
        }
    }

    protected update() {
        if(this.is_refresy_delay && this.refresh_idx < this.data_len) {
            let itemGo: Node
            let i = this.refresh_idx
            if( i < this.childCount) {
                itemGo = this.content.children[i]
            }else {
                itemGo = instantiate(this.tempNode)
                let variable = itemGo.getComponent(Variable)
                if (variable != null) {
                    variable.updateLanguage()
                }
            }
            itemGo.setParent(this.content)
            itemGo.active = true
            if(this.onUpdateItemFunc != null) {
                this.onUpdateItemFunc(i, this.datas[i], itemGo)
            }
            this.refresh_idx = this.refresh_idx + 1
        }
    }

    public updateData(data_idx: number) {
        let itemGo = this.content.children[data_idx]
        if(this.onUpdateItemFunc != null) {
            this.onUpdateItemFunc(data_idx, this.datas[data_idx], itemGo)
        }
    }

    public getListData() {
        return this.datas;
    }

    //隐藏idx以后的item
    public hideNode(idx) {
        let childCount = this.content.children.length
        if (idx < childCount) {
            for(let i = idx; i < childCount; i++) {
                this.content.children[i].active = false
            }
        }
    }

    public reloadDatas() {
        this.updateListData(this.datas)
    }
}


