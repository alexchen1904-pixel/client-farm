import { _decorator, Component, EditBox, instantiate, Label, Node, Prefab, Sprite, spriteAssembler } from 'cc';
import { FarmModel } from '../GameFrame/Models/FarmModel';
import { ListView } from '../GameFrame/Component/ListView';
import { FarmMemberListItem } from './FarmMemberListItem';
import { oops } from '../GameFrame/Oops';
import { SelectDateView } from './SelectDateView';
import { Constant } from '../GameFrame/Constant';
import { EarnMoneySelectDateViewType, getCurrentDateFormatted } from './DateDefines';
const { ccclass, property } = _decorator;

//加枚举值
enum SortType {
    Commission = 0,
    Time = 1,

}
enum SortOrder {
    Desc = 0,
    Asc = 1,
}

@ccclass('FarmMembersNode')
export class FarmMembersNode extends Component {
    @property(ListView)
    listView: ListView
    @property(Label)
    selectDateLabel: Label
    @property(Node)
    noDataNode: Node
    @property(Sprite)
    joinTimeIcon: Sprite
    @property(Sprite)
    commissionIcon: Sprite

    public is_req_data: boolean = false;
    private today_date: string = null;
    private search_id: number = null;
    private cur_sort_type: number = SortType.Commission;
    private sort_type: number = SortType.Commission;
    private sort_order: number = SortOrder.Desc;
    private is_initialized: boolean = false;

    protected onLoad(): void {
        this.today_date = getCurrentDateFormatted()
        this.selectDateLabel.string = this.today_date
        this.listView.setUpdateDataFun(this.onUpdateItemData.bind(this))
        this.listView.pullUp(this.onMembersPullUp, this)
        oops.res.loadSpriteFrame(this.joinTimeIcon, "texture/farmHall", "icon_paixu", Constant.bundle_type.Farm)
        oops.res.loadSpriteFrame(this.commissionIcon, "texture/farmHall", "icons_jiangxu", Constant.bundle_type.Farm)
        this.is_initialized = true;
    }

    private onUpdateItemData(idx: number, data: any, item: Node) {
        const itemComp = item.getComponent(FarmMemberListItem);
        if (itemComp) {
            itemComp.updateItemData(idx, data);
        }
    }

    public updateData() {
        this.noDataNode.active = FarmModel.inst.farm_members_list.length == 0
        this.listView.initDatas(FarmModel.inst.farm_members_list)
    }

    onMembersPullUp() {
        if (this.is_req_data) {
            return;
        }
        if (FarmModel.inst.cur_page_farm_members == null || FarmModel.inst.cur_page_farm_members.has_more == 0) {
            return
        }
        this.reqMembersData(FarmModel.inst.cur_page_farm_members.idx)
    }

    onWebEditEnd(editBox: EditBox, customEventData: any) {
        const raw = editBox.string?.trim() ?? ""
        if (raw === "") {
            this.search_id = null
        } else {
            const id = parseInt(raw, 10)
            this.search_id = Number.isFinite(id) ? id : null
        }
        this.reqMembersData()
    }

    onClickDate() {
        oops.res.load(Constant.bundle_type.Farm, "ui/SelectDateView", (err, prefab: Prefab) => {
            if (prefab) {
                let node = instantiate(prefab)
                node.parent = this.node;
                node.getComponent(SelectDateView).setScrollType(EarnMoneySelectDateViewType.YMD, this.today_date);
                node.getComponent(SelectDateView).setConfirmFun((selectDate: string) => {
                    oops.log.logView("回传选中的时间========" + selectDate)
                    this.today_date = selectDate
                    this.selectDateLabel.string = this.today_date
                    this.reqMembersData()
                })
            }
        })
    }

    onClickSortTime() {
        if (this.cur_sort_type == SortType.Commission) {
            this.sort_order = SortOrder.Desc
            this.sort_type = SortType.Time
            this.cur_sort_type = this.sort_type

            oops.res.loadSpriteFrame(this.joinTimeIcon, "texture/farmHall", "icons_jiangxu", Constant.bundle_type.Farm)
            oops.res.loadSpriteFrame(this.commissionIcon, "texture/farmHall", "icon_paixu", Constant.bundle_type.Farm)

        } else if (this.cur_sort_type == SortType.Time) {
            if (this.sort_order == SortOrder.Desc) {
                this.sort_order = SortOrder.Asc
                oops.res.loadSpriteFrame(this.joinTimeIcon, "texture/farmHall", "icons_shenxu", Constant.bundle_type.Farm)
            } else {
                this.sort_order = SortOrder.Desc
                oops.res.loadSpriteFrame(this.joinTimeIcon, "texture/farmHall", "icons_jiangxu", Constant.bundle_type.Farm)
            }
        }
        this.reqMembersData()
    }

    onClickSortCommission() {
        if (this.cur_sort_type == SortType.Time) {
            this.sort_order = SortOrder.Desc
            this.sort_type = SortType.Commission
            this.cur_sort_type = this.sort_type

            oops.res.loadSpriteFrame(this.joinTimeIcon, "texture/farmHall", "icon_paixu", Constant.bundle_type.Farm)
            oops.res.loadSpriteFrame(this.commissionIcon, "texture/farmHall", "icons_jiangxu", Constant.bundle_type.Farm)

        } else if (this.cur_sort_type == SortType.Commission) {
            if (this.sort_order == SortOrder.Desc) {
                this.sort_order = SortOrder.Asc
                oops.res.loadSpriteFrame(this.commissionIcon, "texture/farmHall", "icons_shenxu", Constant.bundle_type.Farm)
            } else {
                this.sort_order = SortOrder.Desc
                oops.res.loadSpriteFrame(this.commissionIcon, "texture/farmHall", "icons_jiangxu", Constant.bundle_type.Farm)
            }
        }
        this.reqMembersData()
    }

    public reqMembersData(idx: number = 0) {
        if (!this.is_initialized) {
            return
        }
        if (this.is_req_data && idx > 0) {
            return
        }
        oops.log.logView("reqMembersData " + idx)
        FarmModel.inst.reqCommissionTeamMembers(idx, FarmModel.inst.farm_members_page_size, this.search_id, this.today_date, this.sort_type, this.sort_order)
        this.is_req_data = true
    }

}

