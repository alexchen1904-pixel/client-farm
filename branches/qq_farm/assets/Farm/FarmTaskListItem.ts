import { _decorator, Label, Node, ProgressBar, Sprite } from 'cc';
import { ScrollViewItem } from '../GameFrame/Component/virtualList/ScrollViewItem';
import { Constant, oops, UIDef } from 'db://assets/GameFrame';
import { ShareModel } from '../GameFrame/Models/ShareModel';
import { FarmTaskNavigatePage, NativeHelper } from '../GameFrame/NativePlatform';
import { FarmView } from './FarmView';

const { ccclass, property } = _decorator;

/**
 * 农场推广任务列表单项（FarmTaskPanel ListView 子项）。
 *
 * - 数据：ShareModel.farmTaskOnceList 合并项（status / event_type / count / reward 等）
 * - 展示：updateItemData 刷新文案、进度、奖励图标
 * - 交互：prefab 按钮 customEventData 传入 status → onClickState
 *
 * status：0 未完成 / 1 可领取 / 2 已领取
 * 新增 event_type 须在 onClickState switch 补跳转，见 docs/agent/farm-flows/task-system.md
 */
@ccclass('FarmTaskListItem')
export class FarmTaskListItem extends ScrollViewItem {

    // ── Prefab 绑定 ──────────────────────────────────────────────

    @property(Label)
    content: Label;

    @property(Label)
    reward: Label;

    /** 未完成：「去完成」 */
    @property(Label)
    noCompleted: Label;

    /** 可领取：「领取」 */
    @property(Label)
    completed: Label;

    /** 已领取 */
    @property(Label)
    received: Label;

    /** 三态按钮节点：[0]未完成 [1]可领 [2]已领 */
    @property(Node)
    receivedNode: Node[] = [];

    @property(Sprite)
    rewardSprite: Sprite;

    @property(Label)
    progressLabel: Label;

    @property(Sprite)
    icon: Sprite;

    @property(ProgressBar)
    progressBar: ProgressBar;

    @property(Sprite)
    kuang: Sprite;

    /** 目标值角标（displayTarget > 1 时显示） */
    @property(Label)
    targetValue: Label;

    // ── 缓存 ─────────────────────────────────────────────────────

    private data: any;

    // ── ListView 刷新 ────────────────────────────────────────────

    public updateItemData(index: number, data: any) {
        this.data = data;
        const displayTarget = this.getTaskDisplayValue(data);
        const displayCount = this.getTaskDisplayCount(data);
        const titleKey = `farm_task_${data.event_type}`;
        this.content.string = oops.language.getFormat(titleKey, displayTarget);
        this.reward.string = 'x' + data.reward_prop_qty;

        // 列表项不会自动触发 Variable.updateLanguage，按状态直接刷新文案
        this.noCompleted.string = oops.language.getLangByID('farm_task_reward_go_complete');
        this.completed.string = oops.language.getLangByID('farm_task_reward_receive');
        this.received.string = oops.language.getLangByID('farm_task_reward_completed');
        this.receivedNode[0].active = data.status == 0;
        this.receivedNode[1].active = data.status == 1;
        this.receivedNode[2].active = data.status == 2;

        if (data.status == 2) {
            oops.res.loadSpriteFrame(this.kuang, 'texture/farmHall', 'T_touxiangkuang5', Constant.bundle_type.Farm);
        } else {
            oops.res.loadSpriteFrame(this.kuang, 'texture/farmHall', 'T_touxiangkuang3', Constant.bundle_type.Farm);
        }

        this.targetValue.string = String(displayTarget);
        this.targetValue.node.active = displayTarget > 1;

        // reward_prop_kind：1 种子 / 2 土地券 / 3 化肥
        if (data.reward_prop_kind == 1) {
            oops.res.loadSpriteFrame(this.rewardSprite, 'texture/farmSeed', 'farm_seed_' + data.reward_prop_id, Constant.bundle_type.Farm);
        } else if (data.reward_prop_kind == 2) {
            oops.res.loadSpriteFrame(this.rewardSprite, 'texture/farmHall', 'img_dikuai2', Constant.bundle_type.Farm);
        } else if (data.reward_prop_kind == 3) {
            oops.res.loadSpriteFrame(this.rewardSprite, 'texture/farmHall', 'img_Fertilizer', Constant.bundle_type.Farm);
        }
        this.progressLabel.string = '(' + displayCount + '/' + displayTarget + ')';

        oops.res.loadSpriteFrame(this.icon, 'texture/farmTask', 'task_icon_' + data.event_type, Constant.bundle_type.Farm);

        // 进度条用原始 count/target（金额类未 /100），与展示文案分离
        const targetForProgress = Number(data.target_value) || Number(data.config_target_value) || 1;
        this.progressBar.progress = Math.min(Number(data.count) / targetForProgress, 1);
    }

    // ── 点击（prefab customEventData = status） ─────────────────

    public onClickState(_event: any, customEventData: string) {
        const status = Number(customEventData);
        oops.log.logView('CustomEventData = ' + status + ' event_type: ' + this.data.event_type);
        if (status == 1) {
            ShareModel.inst.reqGetPromotionTaskReward(this.data.task_id);
        } else if (status == 0) {
            switch (this.data.event_type) {
                // 邀请分享 / 邀请充值人数 / 下级累积充值 / 团队累积充值 → 分享面板
                case 'invite_share':
                case 'invite_recharge_count':
                case 'invite_recharge_amount':
                case 'team_recharge_amount':
                    oops.ui.showUI(UIDef.FarmShare);
                    break;
                case 'steal':
                    oops.ui.getUI<FarmView>(UIDef.Farm)?.tryOpenRankPanel();
                    break;
                case 'team_login_count':
                    oops.ui.getUI<FarmView>(UIDef.Farm)?.tryOpenInvitePanel();
                    break;
                case 'bind_phone':
                    this.navigateToTaskPage(FarmTaskNavigatePage.bind_phone);
                    break;
                case 'bind_bank':
                    this.navigateToTaskPage(FarmTaskNavigatePage.bind_bank);
                    break;
                case 'set_avatar':
                    this.navigateToTaskPage(FarmTaskNavigatePage.set_avatar);
                    break;
                case 'follow_anchor':
                    this.navigateToTaskPage(FarmTaskNavigatePage.follow_anchor);
                    break;
                case 'join_club':
                    this.navigateToTaskPage(FarmTaskNavigatePage.join_club);
                    break;
                case 'recharge_self_amount':
                    this.navigateToTaskPage(FarmTaskNavigatePage.recharge_self_amount);
                    break;
            }
            oops.ui.hideUI(UIDef.FarmTask);
        }
    }

    // ── 展示换算 ─────────────────────────────────────────────────

    /** event_type 含 recharge 且非 _count 人数计数 → 金额类，显示 /100 */
    private isRechargeAmountEvent(eventType: string): boolean {
        return !!eventType?.includes('recharge') && !eventType?.includes('_count');
    }

    /** 任务目标展示值（recharge 金额类配置为分） */
    private getTaskDisplayValue(data: any): number {
        const raw = Number(data.config_target_value ?? data.target_value);
        if (this.isRechargeAmountEvent(data.event_type)) {
            return raw / 100;
        }
        return Number(data.target_value) || raw;
    }

    /** 任务当前进度展示值（recharge 金额类 count 为分） */
    private getTaskDisplayCount(data: any): number {
        const raw = Number(data.count) || 0;
        if (this.isRechargeAmountEvent(data.event_type)) {
            return raw / 100;
        }
        return raw;
    }

    // ── Native 跳转 ──────────────────────────────────────────────

    private navigateToTaskPage(pageType: string) {
        //club
        if (oops.login.account_type == Constant.account_type.club) {
            location.href = "gjavaobjectgclub://navigateToPage?NativeNavigatePage=" + pageType;
            return;
        }

        //live
        if (NativeHelper.isApk()) {
            NativeHelper.navigateToPage(pageType);
            return;
        }

        oops.log.logView(`navigateToPage skipped (not in app webview): ${pageType}`);

    }
}
