# 邀请侧栏（InvitePanel）流程

> 侧栏 UI 与 FarmView 延迟加载、任务跳转、团队数据强相关。改邀请/任务入口必看本文。

## 架构概览

```
FarmView（首屏后延迟 0.5s）
  └── FarmViewSideUI.showFarmExtraUI()
        ├── UIDef.BroadCast
        ├── UIDef.FarmInvite  → InvitePanel
        └── UIDef.FarmRank    → FarmRankView

InvitePanel（右侧滑出侧栏，与 FarmRankView 同侧）
  ├── InviteItem × 4（自己 + 最多 3 名团队成员预览）→ 分享见 [farm-share.md](farm-share.md)
  ├── 任务按钮 → UIDef.FarmTask
  └── 展开时 → FarmModel.reqFarmTeamPanel()

BroadCastView — 全服跑马灯，见 [broadcast.md](broadcast.md)（同 batch 延迟加载）
```

## 1. 延迟加载（首屏不出现侧栏）

```
FarmView.onShow
  → hideActionButtonsImmediately()
  → checkGuide()
       引导中 isGuideStep(1)：showUI(FarmGuide)，不 enterMyFarm / 不 scheduleFarmExtraUI
       非引导：enterMyFarm() + scheduleFarmExtraUI()
  → scheduleOnce(0) → scheduleOnce(0.5s) → FarmViewSideUI.showFarmExtraUI()
       showUI(BroadCast / FarmInvite / FarmRank)
       finish → updateExtraSidePanels()
```

**关联文件**：`FarmViewSideUI.ts`、`FarmView.ts`（侧栏委托、updateFarmUI）

**陷阱**：
- `_loaded` / `_loading` 防重复加载（非 `_farmExtraUILoaded`）
- `ensureFarmExtraUI(callback)` 会 `++_scheduleToken` 取消 pending 延迟，立即加载 — 任务跳转必须用此 API
- 引导结束 `FarmViewNetwork.handleFarmGuideClosed` → `enterMyFarm()` + `scheduleFarmExtraUI()`
- **`FarmView.onDispose` → `_sideUI.dispose()`** 会 hide Rank/Invite/BroadCast（关农场 Panel 时侧栏一并销毁）

## 2. 侧栏展开/收起

```
用户点 InviteBtn
  → InvitePanel.onClickInvite()
  → showAction("show" | "hide")
  → openPanel() / closePanel()
       openPanel: slideBg 滑入 + FarmModel.reqFarmTeamPanel()
       closePanel: slideBg 滑出 + applyCollapsedState()

程序打开（任务跳转）
  → FarmView.tryOpenInvitePanel()
  → ensureFarmExtraUI(() => InvitePanel.tryOpenPanel())
```

**关联文件**：`InvitePanel.ts`（39–195）、`FarmView.ts`（tryOpenInvitePanel 委托）

**陷阱**：
- `_isTweening` 动画中忽略重复点击
- 默认 `applyCollapsedState()`：bgNode 在屏幕外，只显示 inviteBtn
- prefab 节点：`main`、`mask`、`bgNode`、`inviteBtn`
- **`onClickTask` / `InviteItem.onClickHead`** 用 `CommonHelper.showUIWithWaiting` 开 FarmTask / FarmShare（带 Loading 遮罩）
- `openPanel`：`slideBg` tween 滑入 + `reqFarmTeamPanel`；`closePanel` 反向 tween + `applyCollapsedState`

## 3. 团队数据回包

```
FarmModel.reqFarmTeamPanel()
  → NetEvt.req_farm_team_panel
  → InvitePanel.reqFarmTeamPanel(evt, args)
       setSelfInfo(args.self_info)
       setTaskTipActive(claimable_fertilizer_total > 0)  // 任务红点
       team_preview 取前 3，按 farm_level 排序
       itemNodeList[1..3].setOther() + setHead/setDes
```

**关联文件**：`InvitePanel.ts`（201–232）、`FarmModel.ts`（reqFarmTeamPanel）

**陷阱**：
- `itemNodeList[0]` 固定为自己（My Team）
- **`InviteItem.setHead(avatar, face_id)`** 已调用 `GameUtil.set_head_img(sprite, avatar ?? "", face_id)`；**服务端 `team_preview.avatar` 为空时显示默认头像**，非「故意丢弃 avatar」
- `setSelfInfo` 合并 `args.avatar` 与 `oops.login.user_info.img_url` fallback；`enterMyFarm` → `FarmViewSideUI.retryInviteSelfHead()` 重试本人头像
- `setTaskTipActive` 控制 **`taskBtn.active`**（有可领化肥任务才显示）；`openPanel` 会 `redPoint.active=false`（与 taskBtn 红点独立）
- `onClickTask`：先 `showUI(FarmTask)` 再 `showAction("hide")` 收起侧栏

## 4. 拜访他人农场时隐藏

```
FarmView.updateFarmUI() → FarmViewSideUI.updateExtraSidePanels()
  → InvitePanel.setSideEntryVisible(FarmModel.inst.is_my_farm)

setSideEntryVisible(false):
  → 若展开中先 hide
  → node.active = false

setSideEntryVisible(true):
  → node.active = true
  → 未展开则 applyCollapsedState()
```

**关联文件**：`FarmView.ts`（updateFarmUI）、`FarmViewSideUI.ts`（updateExtraSidePanels）、`InvitePanel.ts`（47–61）

**陷阱**：改 `updateFarmUI` 时别忘了 `updateExtraSidePanels`；**仅 Invite 隐藏，FarmRank 拜访他人仍可见**

## 5. 任务系统跳转入口

| event_type | 跳转行为 |
|------------|----------|
| `team_login_count` | `FarmView.tryOpenInvitePanel()` |
| `invite_share` / `invite_recharge_count` / `invite_recharge_amount` / `team_recharge_amount` | `UIDef.FarmShare` |
| `steal` | `FarmView.tryOpenRankPanel()` |

**关联文件**：`FarmTaskListItem.ts`（112–164）、`FarmTaskPanel.ts`

```
FarmTaskListItem.onClickState(status=0)
  → switch(event_type) 跳转
  → oops.ui.hideUI(UIDef.FarmTask)
```

## 6. InviteItem 点击

```
InviteItem.onClickHead()
  → oops.ui.showUI(UIDef.FarmShare)
  → hidePanelFn()  // 收起 InvitePanel
```

**关联文件**：`InviteItem.ts`、`FarmShareView.ts`

## 7. 与佣金/团队的关系

- **InvitePanel**：团队预览（`req_farm_team_panel`），轻量侧栏
- **FarmCommissionPanel**：佣金总览（`req_commission_*`），独立弹层
- **FarmShareView**：分享/邀请落地页

改「团队」相关 UI 时先确认改的是侧栏预览还是佣金面板，协议不同。

## 改此流程时的 Grep 关键词

```
tryOpenInvitePanel | ensureFarmExtraUI | scheduleFarmExtraUI
InvitePanel | FarmInvite | req_farm_team_panel | reqFarmTeamPanel
setSideEntryVisible | updateExtraSidePanels
team_login_count | FarmShare
```

## 建议测试

1. 首进农场：0.5s 后侧栏按钮出现，默认收起
2. 点 Invite 展开 → 团队列表加载 → 收起动画正常
3. 任务 `team_login_count` → 自动滑出 InvitePanel
4. 拜访他人农场：Invite 侧栏隐藏
5. 引导结束后：侧栏正常延迟加载
6. 引导进行中：不应与 FarmGuide 的 FarmRank 引导冲突
