# Farm 模块 — Agent 指南

本目录含 **57** 个 TS 文件，是农场玩法 UI 层。**改任何文件前先读本文 + `docs/agent/farm-ui-map.md`。**

修 Bug / 加功能时，用 `docs/agent/farm-bug-fix-template.md` 填空发给 AI（或 `@` 该文件 + 对应 flow 文档）。

## 文件分类

### 核心（改 UI 逻辑必看）


| 文件                            | 职责                                         |
| ----------------------------- | ------------------------------------------ |
| `FarmView.ts`                 | 主面板：土地点击、农场切换、一键锁、Bridge 宿主（~800 行）        |
| `FarmViewNetwork.ts`          | 网络/生命周期回调（`FarmViewNetwork.register()`）    |
| `IFarmViewNetworkHost.ts`     | FarmViewNetwork 访问 FarmView 的宿主契约          |
| `FarmViewSideUI.ts`           | 延迟侧栏 UI（BroadCast / FarmInvite / FarmRank） |
| `IFarmViewSideUIHost.ts`      | FarmViewSideUI 调度宿主契约                      |
| `FarmViewActions.ts`          | 按钮/Toggle 点击（`onClick`* / `onToggle*`）     |
| `IFarmViewActionsHost.ts`     | FarmViewActions 宿主契约                       |
| `FarmViewDrag.ts`             | 种子+镰刀拖拽、`resetDragState`、多指打断（单文件，勿再拆）     |
| `IFarmViewDragHost.ts`        | FarmViewDrag 宿主契约                          |
| `FarmLand.ts`                 | 单块土地：状态显示、点击、成熟动画、特效                       |
| `FarmLandLayout.ts`           | 土地槽位布局（`FARM_LAND_SLOT_COUNT`）             |
| `SeedNode.ts` / `SeedItem.ts` | 底部种子栏与拖拽                                   |
| `FarmMapScroll.ts`            | 地图缩放/拖拽/点击空白                               |
| `TopCurrency.ts`              | 顶部金币/等级（自己 vs 他人）                          |
| `FarmFertilizer.ts`           | 施肥按钮与 CD                                   |


### 延迟加载的子 UI（首屏后 0.5s 加载）


| 文件                 | UIDef      | 说明   |
| ------------------ | ---------- | ---- |
| `BroadCastView.ts` | BroadCast  | 广播   |
| `InvitePanel.ts`   | FarmInvite | 邀请面板 |
| `FarmRankView.ts`  | FarmRank   | 排行榜  |


通过 `FarmView.ensureFarmExtraUI()` / `scheduleFarmExtraUI()` 加载（实现于 `FarmViewSideUI.ts`）。任务跳转打开邀请需走 `tryOpenInvitePanel()`。

### 独立弹层（UIMgr 打开，不嵌在 FarmView 节点树）

`BuySeedView`、`FarmTaskPanel`、`FarmCommissionPanel`、`UpgradeLandView`、`FarmSellAllLandPanel`、`GameHistoryView`、`RewardView` 等 — 改按钮入口时查 `FarmViewActions.ts` 的 `onClick*` 方法（FarmView 上仍为 prefab 绑定入口）。

### 动画/特效组件

`SeedAnimation`、`SeedlingAnimation`、`ShellAnimation`、`FertilizerAnimItem`、`FertilizerDustEffect` — 由 `FarmLand` 或 `FarmView.aniNode` 驱动，改表现时勿破坏 `effectRoot` 注入链。

### 引导

`FarmGuideView.ts`、`GuideView.ts` — 通过 `InterEvt.*` 与 `FarmViewNetwork` 协作。引导期间会阻塞 `scheduleFarmExtraUI`。

## FarmView 生命周期（Bridge）

```
onCreated  → new FarmViewSideUI / Actions / Drag / Network
onInitEvent → super.onInitEvent() + _network.register()
onShow     → initLandConfig → _drag.initOnShow() → hideActionButtonsImmediately → checkGuide
             （老号 checkGuide else → enterMyFarm；引导结束 farm_guide_closed → enterMyFarm）
onDispose  → _drag.dispose() + _sideUI.dispose()
```

改网络回调 → `FarmViewNetwork.ts`；改拖拽 → `FarmViewDrag.ts`；改按钮 → `FarmViewActions.ts`；改侧栏 → `FarmViewSideUI.ts`。

## FarmView 关键状态字段


| 字段                    | 用途          | 误改后果            |
| --------------------- | ----------- | --------------- |
| `req_seed_map`        | 播种请求去重      | 重复播种请求          |
| `req_pick_up_map`     | 收割请求去重      | 重复收割/刷奖励        |
| `is_pick_all_pending` | 一键收割/偷取进行中  | 与播种回包乱序         |
| `is_req_upgrad_land`  | 土地升级请求锁     | 重复升级            |
| `last_selected_land`  | 选中土地/种子栏上下文 | Network、Drag 读写 |


以下字段已迁入 Bridge 内部，不在 `FarmView.ts`：


| 原字段                                                        | 现位置                 |
| ---------------------------------------------------------- | ------------------- |
| `_seedDragInterrupted`、`_pickUpTouchId`、`_seedDragTouchId` | `FarmViewDrag.ts`   |
| `_farmExtraUILoaded`、`_farmExtraUILoading`                 | `FarmViewSideUI.ts` |


## 内部事件（InterEvt，Farm 相关）


| 事件                           | dispatch 来源                            | listen                                             |
| ---------------------------- | -------------------------------------- | -------------------------------------------------- |
| `plant_mature`               | `FarmLand`                             | `FarmViewNetwork.handlePlantMature`                |
| `go_to_my_farm`              | `FarmRankItem`                         | `FarmViewNetwork.handleGoToMyFarm` → `onClickHome` |
| `farm_guide_closed`          | `GuideView`                            | `FarmViewNetwork.handleFarmGuideClosed`            |
| `update_gold` / `update_exp` | `ShellAnimation` / `SeedlingAnimation` | 货币栏刷新链                                             |


引导专用：`open_land`、`click_land_*`、`sow_seed_success`、`pick_up_success` 等 — 见 `GuideView.ts`。

## 改代码原则

1. **FarmView 按区块改**：先查 `docs/agent/farm-ui-map.md` 定位行号；Bridge 逻辑进对应 `FarmView*.ts`
2. **土地逻辑**：View 编排，`FarmLand` 表现，`FarmModel` 数据 — 不要三层混写
3. **他人农场偷取**：`FarmViewNetwork.C2SFarmPick` 中 `!is_my_farm` 走 `updateLandInfo`；拖拽/点击收割校验在 `FarmViewDrag` / `onPickUpCallBack`
4. **新按钮**：`FarmViewActions.ts` 加逻辑 + `updateFarmUI()` 补显隐；新 **NetEvt** 在 `FarmViewNetwork.register()` 注册

## 业务流程文档


| 场景               | 文档                                                             |
| ---------------- | -------------------------------------------------------------- |
| 播种/收割/一键         | `docs/agent/farm-flows/plant-harvest.md`                       |
| 施肥               | `docs/agent/farm-flows/fertilizer.md`                          |
| 开垦/土地升级          | `docs/agent/farm-flows/land-open-upgrade.md`                   |
| 卖地/本金保护          | `docs/agent/farm-flows/sell-land.md`                           |
| 种子商店/种子栏         | `docs/agent/farm-flows/seed-shop.md`                           |
| 点地/地图/提示         | `docs/agent/farm-flows/map-interaction.md`                     |
| 顶栏/回家/设置         | `docs/agent/farm-flows/farm-hud.md`                            |
| 广播/分享/历史/基金      | `broadcast` / `farm-share` / `game-history` / `player-rewards` |
| 奖励弹窗             | `docs/agent/farm-flows/reward-popup.md`                        |
| 邀请侧栏/任务跳转        | `docs/agent/farm-flows/invite-panel.md`                        |
| 佣金/提现/团队成员       | `docs/agent/farm-flows/commission.md`                          |
| 任务/event_type 跳转 | `docs/agent/farm-flows/task-system.md`                         |
| 排行榜/关注/拜访        | `docs/agent/farm-flows/rank-follow.md`                         |
| 新手引导             | `docs/agent/farm-flows/guide.md`                               |
| 重连/拜访恢复          | `docs/agent/farm-flows/reconnect-visit.md`                     |


功能速查：[docs/agent/farm-flows/README.md](../../docs/agent/farm-flows/README.md)

## 已知陷阱（持续追加）

- 任务跳 Invite 必须 `tryOpenInvitePanel()`，不能直接 `showUI(FarmInvite)` 后期望已展开
- 引导期间 `onShow` 不 `enterMyFarm`，先 `hideActionButtonsImmediately`；`farm_guide_closed` 后 `enterMyFarm` + `scheduleFarmExtraUI`
- 拜访他人时 `InvitePanel.setSideEntryVisible(false)`，改 `updateFarmUI` 勿漏 `updateExtraSidePanels`
- 佣金与邀请是两套协议：`req_commission_*` vs `req_farm_team_panel`，改团队相关先确认改哪条链路
- 佣金 NetEvt 只在 `FarmCommissionPanel` / `FarmCommissionDetailPanel` 注册，不在 FarmView
- 任务数据在 **ShareModel.farmTaskOnceList**，不是 FarmModel
- `sow`/`sow_lucky` 任务点「去完成」无跳转，新增 event_type 必须改 `FarmTaskListItem` switch
- 关注 Tab（FarmFocusItem）取关只改本地，关面板/切 Tab 才 `reqUserFollowBatch(0)`
- `req_farm_user_info` 同时被 FarmRankView 和 FarmView 监听，改拜访需查两处
- `UpgradeLandView` 升级路径**未设置** `is_req_upgrad_land`，与 `FarmViewActions.onClickLandUpgrade` 行为不一致，快速连点可能重复请求
- `BuySeedView` 无购买协议，仅种子简介；实际扣金币在 `reqFarmSow`（见 seed-shop flow）
- 卖地 NetEvt 在 `FarmSellAllLandPanel` 注册，Farm 场景刷新在 `FarmViewNetwork.C2SFarmSellAllLand`
- 历史流水用 **FlowModel**，不是 FarmModel；NetEvt 在 GameHistoryView 注册
- `UIDef.Reward`（RewardView）与 `UIDef.FarmRewardPanel`（基金页）是两套 Panel，勿混
- 他人农场点地会 `pickUpUI.active=true`，影响一键偷取按钮显隐（map-interaction）
- 重连拜访态：`push_farm_info` 推自己 uid 时若 `isReconnectingVisit()` 不能 `enterMyFarm`
- 重连清锁：`handleNetConnect` → `clearReconnectLocks()` 清 `req_seed_map` / `req_pick_up_map` / `is_pick_all_pending`（见 reconnect-visit.md）
- **`InviteItem.setHead(avatar)`**：已调用 `GameUtil.set_head_img(avatar ?? "")`；**服务端 avatar 为空时显示默认头像**
- **奖励弹窗**：`CommonHelper.showReward(gold)` / `showUI(Reward, { gold?, reward? })`；**无 `showRewards` API**（已删）。道具用 `args.reward[0]`（见 `farm-flows/reward-popup.md`）
- 拜访 `**req_farm_user_info` 成功不切换场景**，等 `push_farm_info`；Rank 拜访失败只 hideWaiting
- 广播 `**sync_broadcast_info` 在 BroadCastView 注册前会丢**
- 分享 **URL 依赖 `req_customer_service_config`**；`FarmShareView` 监听 `NetEvt.req_customer_service_config` 回包刷新二维码；`onShow` 无 URL 时会补请求
- 佣金 `**is_withdrawable`：true=提现请求进行中**（命名反直觉）
- 他人农场 **点任意地 pickUpUI 都会亮**，一键偷取显隐与之相关
- 引导 **id 5 `next=0` 时 btnNext 隐藏；误点遮罩不会 close 整个 GuideView**（应等 `plant_mature`）

