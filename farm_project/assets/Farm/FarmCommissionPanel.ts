import { _decorator, Node, Toggle, } from 'cc';
import { oops, BasePanel, NetEvt, SoundNamePref, FarmModel } from "db://assets/GameFrame";
import { FarmMyCommissionNode } from 'db://assets/Farm/FarmMyCommissionNode';
import { FarmMembersNode } from 'db://assets/Farm/FarmMembersNode';
import { FarmInstructionsNode } from 'db://assets/Farm/FarmInstructionsNode';
const { ccclass, property } = _decorator;

@ccclass('FarmCommissionPanel')
export class FarmCommissionPanel extends BasePanel {

    @property({ type: [Toggle] })
    tabToggles: Toggle[] = []
    @property(Node)
    contentNodeList: Node[] = []
    @property(FarmMyCommissionNode)
    myCommissionNode: FarmMyCommissionNode
    @property(FarmMembersNode)
    teamMemberCommissionNode: FarmMembersNode
    @property(FarmInstructionsNode)
    instructionsNode: FarmInstructionsNode

    private currentIndex: number = 0 // 当前选中的索引

    protected onShow(args?: any) {
        if (!this.contentNodeList?.length) {
            return
        }
        if (!this.tabToggles?.length) {
            return
        }
        this.contentNodeList.forEach((v, index) => {
            v.active = false
        })
        this.tabToggles.forEach((v, index) => {
            v.isChecked = false
        })

        // 默认选中第一个
        this.currentIndex = 0
        this.contentNodeList[this.currentIndex].active = true
        this.tabToggles[this.currentIndex].isChecked = true
        FarmModel.inst.reqCommissionOverview()
    }

    protected onInitEvent() {
        super.onInitEvent()
        this.on(NetEvt.req_commission_overview, this.reqCommissionOverview, this)
        this.on(NetEvt.req_commission_team_members, this.reqCommissionTeamMembers, this)
        this.on(NetEvt.req_commission_config, this.reqCommissionConfig, this)
        this.on(NetEvt.req_commission_withdraw, this.reqCommissionWithdraw, this)
    }

    public reqCommissionOverview(evt, args) {
        this.myCommissionNode.updateData(args)
    }

    public reqCommissionTeamMembers(evt, args) {
        this.teamMemberCommissionNode.is_req_data = false//重置请求状态
        this.teamMemberCommissionNode.updateData()
    }

    public reqCommissionConfig(evt, args) {
        this.instructionsNode.updateData(args)
    }
    public onTabToggle(toggle: Toggle | null, customData: any) {
        if (toggle != null && !toggle.isChecked) {
            return
        }
        const index = Number(customData)
        if (index === this.currentIndex) {
            return
        }
        if (
            this.currentIndex != null &&
            this.currentIndex >= 0 &&
            this.currentIndex < this.contentNodeList.length
        ) {
            const prev = this.contentNodeList[this.currentIndex]
            if (prev?.isValid) {
                prev.active = false
            }
        }
        if (index >= 0 && index < this.contentNodeList.length) {
            const next = this.contentNodeList[index]
            if (next?.isValid) {
                next.active = true
            }
        }
        this.currentIndex = index
        oops.audio.playEffect(SoundNamePref.tab_switch2)

        if (index == 0) {
            FarmModel.inst.reqCommissionOverview()
        } else if (index == 1) {
            this.teamMemberCommissionNode.reqMembersData()
        } else if (index == 2) {
            FarmModel.inst.reqCommissionConfig()
        }
    }

    public reqCommissionWithdraw(evt, args) {
        oops.log.logView("reqCommissionWithdraw " + JSON.stringify(args))
        if (oops.net.checkErrorCodeOK(args.error_code)) {
            FarmModel.inst.reqCommissionOverview()
        }
        this.myCommissionNode.is_withdrawable = false;
    }
}


