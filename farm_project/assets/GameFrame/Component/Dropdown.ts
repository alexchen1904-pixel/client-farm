import { oops } from "../Oops";
import { Component, Label, _decorator, Node, EventTouch } from "cc";
import {FormatUtil} from "db://assets/GameFrame/Utils/FormatUtil";
import {SoundNamePref} from "db://assets/GameFrame/SoundNamePref";
import {StringUtil} from "db://assets/GameFrame/Utils/StringUtil";
import {ListView} from "db://assets/GameFrame/Component/ListView";
import {DropdownItem} from "db://assets/GameFrame/Component/DropdownItem";

const { ccclass, property } = _decorator;

type SelectFunc = (idx: number) => void;
type UpdateFunc = (idx: number, data: any, item: Node) => void;

@ccclass("Dropdown")
export class Dropdown extends Component {
    @property(Label)
    label: Label = null!;
    @property(Node)
    arrow: Node = null!;
    @property(Node)
    dropdownList: Node = null!;
    @property(Node)
    dropdownListItems: Node[] = [];
    @property({tooltip: "下拉列表是否为滑动列表"})
    isListScroll: boolean = false;

    private isSelected: boolean = false;
    // private dropdown: Node = null!;
    private select_idx: number = 0;
    private names: string[] = []
    private on_select_cb: SelectFunc = null!;
    private listView: ListView = null;
    public onUpdateDataFun: UpdateFunc = null;
    private isConvert: boolean = false;

    onClickClose() {
        this.isSelected = false;
        this.refreshUI();
    }
    public init(select_idx: number, on_select_cb: SelectFunc, names?: string[]): void
    public init(select_idx: number, on_select_cb: SelectFunc, names?: string[], isConvert?: boolean | null): void
    public init(select_idx: number, on_select_cb: SelectFunc, names?: string[], onUpdateFun?: UpdateFunc | boolean | null): void
    public init(select_idx: number, on_select_cb: SelectFunc, names?: string[], onUpdateFun?: UpdateFunc | boolean | null, isConvert?: boolean | null) {
        this.select_idx = select_idx;
        this.on_select_cb = on_select_cb;
        if (isConvert === undefined) {
            if (onUpdateFun) {
                if (typeof onUpdateFun === "boolean") {
                    this.isConvert = onUpdateFun as boolean;
                }
                else {
                    this.onUpdateDataFun = onUpdateFun as UpdateFunc;
                }
            }
        }
        else {
            this.isConvert = isConvert;
            this.onUpdateDataFun = onUpdateFun as UpdateFunc;
        }
        // this.isConvert = isConvert;
        if (names != null) {
            this.updateNames(names);
        }
        // this.dropdown = this.dropdownListItems[select_idx];
        // this.dropdown.active = true;
        this.dropdownList.on(Node.EventType.TOUCH_END, this.onClickClose, this)
        if (this.isListScroll) {
            this.listView = this.dropdownList.getComponent(ListView)
            this.listView.setUpdateDataFun(this.onUpdateData.bind(this))
            this.listView.initDatas(names)
        }
        else {
            this.dropdownListItems.forEach((item, idx) => {
                item.on(Node.EventType.TOUCH_END, this.onTouchEnd, this)
                item.getChildByName("check").active = idx == this.select_idx;
            })
        }

        this.refreshUI(true)
    }

    private refreshUI(isInit: boolean = false) {
        if (this.arrow != null) {
            if (this.isSelected) {
                this.arrow.setRotationFromEuler(0, 0, 180)
            }
            else {
                this.arrow.setRotationFromEuler(0, 0, 0)
            }
        }

        this.dropdownList.active = this.isSelected;
        if (this.names.length > 0) {
            if (this.isConvert)
                this.label.string = StringUtil.numberToThousand(parseInt(this.names[this.select_idx]));
            else
                this.label.string = this.names[this.select_idx];
        }
        if (this.isListScroll) {
            if (!isInit)
                this.listView.reloadDatas()
        }
        else {
            this.dropdownListItems.forEach((item, idx) => {
                item.getChildByName("check").active = idx == this.select_idx;
            })
        }
    }

    private updateNames(names: string[]) {
        this.names = names;
        if (!this.isListScroll) {
            for (let i = 0; i < this.names.length; i++) {
                let item = this.dropdownListItems[i];
                if (this.isConvert)
                    item.getChildByName("label").getComponent(Label).string = StringUtil.numberToThousand(parseInt(this.names[i]));
                else
                    item.getChildByName("label").getComponent(Label).string = this.names[i];
            }
        }
        if (this.isConvert)
            this.label.string = StringUtil.numberToThousand(parseInt(this.names[this.select_idx]));
        else
            this.label.string = this.names[this.select_idx];
    }

    private onTouchEnd(event: EventTouch) {
        let pre_selected_idx = this.select_idx;
        this.isSelected = false;
        let idx = this.dropdownListItems.indexOf(event.currentTarget);
        this.select_idx = idx;
        this.refreshUI();
        if (pre_selected_idx != idx) {
            // this.label.string = this.names[idx];
            this.on_select_cb(idx);
        }
        oops.audio.playEffect(SoundNamePref.btn_click)
    }

    onClickDropGo() {
        this.isSelected = !this.isSelected;
        this.refreshUI();
    }

    onDestroy() {
        // this.dropdownListItems.forEach((item, idx) => {
        //     item.off(Node.EventType.TOUCH_END, this.onTouchEnd, this)
        // })
    }

    public getSelectName(): string {
        return this.names[this.select_idx];
    }

    private onUpdateData(idx: number, data: any, item: Node) {
        let comp = item.getComponent(DropdownItem)
        comp.onSelectCB = this.onSelectItem.bind(this)

        if (this.onUpdateDataFun != null)
            this.onUpdateDataFun(idx, data, item);

    }

    private onSelectItem(idx: number) {
        let pre_selected_idx = this.select_idx;
        this.isSelected = false;
        this.select_idx = idx;
        this.refreshUI();
        if (pre_selected_idx != idx) {
            this.on_select_cb(idx);
        }
        oops.audio.playEffect(SoundNamePref.btn_click)
    }

}