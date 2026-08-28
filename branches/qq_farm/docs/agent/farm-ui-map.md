# Farm UI 文件关系与 FarmView 分区

> 改 `FarmView.ts` 前先在此定位区块。重构后约 **800 行**（原 ~1600 行），逻辑已拆至 Bridge 模块。  
> 全量 TS 索引见 [`farm-flows/README.md`](farm-flows/README.md)；改 bug 流程见 [`farm-bug-fix-template.md`](farm-bug-fix-template.md)。

## 文件依赖图

```
FarmView（唯一 @ccclass，prefab 绑定）
├── onCreated → 构造四个 Bridge
├── onInitEvent → super + FarmViewNetwork.register()
├── onShow → 土地/拖拽/一键按钮初始化 → hideActionButtonsImmediately → checkGuide
├── FarmViewNetwork（网络/生命周期回调）
│   └── IFarmViewNetworkHost ← FarmView 实现
├── FarmViewSideUI（延迟侧栏：BroadCast / Invite / Rank）
│   └── IFarmViewSideUIHost ← FarmView 实现
├── FarmViewActions（按钮/Toggle：onClick* / onToggle*）
│   └── IFarmViewActionsHost ← FarmView 实现
├── FarmViewDrag（种子+镰刀拖拽、resetDragState）
│   └── IFarmViewDragHost ← FarmView 实现
├── FarmLand (×N) ── SeedAnimation / SeedlingAnimation / ShellAnimation / FertilizerAnimItem
├── SeedNode ── SeedItem
├── FarmMapScroll
├── TopCurrency
├── PlantTipsComp / PlantCDTips
├── FarmFertilizer
├── applyFarmlandPositions ← FarmLandLayout
└── 延迟加载 ── BroadCastView / InvitePanel / FarmRankView

FarmModel (GameFrame) ← 土地/拜访/排行/佣金等 req*
oops.bag ← 背包、施肥道具（与 BagModel 同实例，跨模块用 oops.bag）
ShareModel ← 任务、分享 channel_config
FlowModel ← 金币流水（GameHistoryView）
oops.login ← 用户信息、引导步骤、金币
oops.ui ← 打开子 Panel (UIDef.*)
oops.message ← InterEvt / NetEvt / EventMessage
```

## FarmView 生命周期

```
UIMgr.init()
  → onCreated()     new SideUI / Actions / Drag / Network
  → onInitEvent()   super.onInitEvent()（LanguageEvent）+ _network.register()
  → onUpdateLanguage()
start()
  → onShow()        initSoundAndLanguage → initLandConfig → _drag.initOnShow()
                    → initOneKeyGetBtnConfig → hideActionButtonsImmediately → checkGuide
                    （老号 checkGuide else → enterMyFarm；新号引导结束 farm_guide_closed → enterMyFarm）
hide()
  → onDispose()     _drag.dispose() + _sideUI.dispose() + releaseSpriteFrameCache(Farm)
```

## FarmView.ts 功能分区

> **行号仅供参考**：文件持续演进，定位方法请 **Grep 方法名**，勿依赖下表行号。

| 区块（约） | 关键方法 | 关联 |
| ------- | ----------------- | ---------------------- |
| prefab 绑定 | `@property` | prefab |
| 运行时状态 + Bridge | `req_*_map`、`last_selected_land` | 各 Bridge 读写 |
| **生命周期** | `onCreated`、`onInitEvent`、`onShow`、`onDispose` | 见上表 |
| Bridge 宿主 | `resetDragState`、`isPickAllPending`、`clearReconnectLocks` | Host 契约 |
| 首屏 | `initSoundAndLanguage`、`hideActionButtonsImmediately`、`checkGuide` | FarmGuide |
| 侧栏委托 | `tryOpenInvitePanel`、`scheduleFarmExtraUI` | → `FarmViewSideUI.ts` |
| 农场切换 | `hideActionButtonsImmediately`、`enterMyFarm`、`enterOtherFarm`、`updateFarmUI` | `is_my_farm` |
| 土地逻辑 | `onClickLand`、`onPickUpCallBack`、`showSelectOnLand`、`getSyncLandInfo` | FarmLand |
| 地图空白 | `onMapTapBlank`（`FarmMapScroll.onTapBlank`） | map-interaction |
| 开垦 UI | `updateOpenNode`、`updateLandInfo` | land-open-upgrade |
| 一键收割/偷取 | `updateOneKeyGetBtn`、`isCanPickupOtherPlayer`、`dealFarmPickOrStealAll` | Network 回调 |
| 重连刷新 | `refreshSeedPanelAfterReconnect`、`refreshSeedVisibilityAfterPush` | reconnect-visit |
| 金币飞行 | `resolveGoldFlyTarget`、`goldPos` | plant-harvest / guide |
| UI 点击委托 | 末尾 `onClick*` 一行委托 → `_actions` | → `FarmViewActions.ts` |

**prefab 绑定规则**：按钮/Toggle 仍绑 **`FarmView.onClick*`**，实现委托给 `FarmViewActions`（勿改 prefab 挂 Actions 组件）。

## FarmView 关键状态（Bridge 共享）

| 字段 | 用途 | 误改后果 |
|------|------|----------|
| `req_seed_map` | 播种去重 | 重复播种 |
| `req_pick_up_map` | 单块收割去重 | 重复收割 |
| `is_pick_all_pending` | 一键收/偷进行中 | 与播种回包乱序 |
| `is_req_upgrad_land` | 土地升级锁 | 重复升级 |
| `last_selected_land` | 选中地 + 种子栏（**他人点地不写**） | 种子栏上下文错乱 |

已迁入 Bridge 内部：`_seedDragInterrupted` 等 → `FarmViewDrag`；`_loaded`/`_loading` → `FarmViewSideUI`。

**`clearReconnectLocks`**（`FarmViewNetwork.handleNetConnect` 调用）：`req_seed_map.clear()` + `req_pick_up_map.clear()` + `clearPickAllPending()` — 断线丢包时防锁死。



| Bridge 文件            | 行数   | 职责                                       |
| -------------------- | ---- | ---------------------------------------- |
| `FarmViewNetwork.ts` | ~300 | `C2SFarm*` / `S2CFarm*` / `handle*`      |
| `FarmViewSideUI.ts`  | ~120 | 延迟侧栏、`updateExtraSidePanels`             |
| `FarmViewActions.ts` | ~190 | 按钮/Toggle（prefab 仍绑 `FarmView.onClick*`） |
| `FarmViewDrag.ts`    | ~265 | 种子+镰刀拖拽、多指打断、`tryReqFarmSow`             |


宿主契约：`IFarmViewNetworkHost.ts` 等四个 `IFarmView*Host.ts`。

## 子 Panel 入口对照


| FarmView 方法（prefab 绑定） | UIDef / 目标                                              |
| ---------------------- | ------------------------------------------------------- |
| `onClickHome`          | 回自己农场 → `reqFarmUserInfo(自己 uid)` + `enterMyFarm`           |
| `onClickOneKeyGet`     | 一键收割/偷取 → `FarmViewActions` → `reqFarmPickAll` / `reqFarmStealAll` |
| `onClickRecharge`      | 充值 → `NativeHelper.navigateToPage(jump_to_recharge)`（H5 无跳转） |
| `onToggleSound` / `onToggleLanguage` | 设置项 Toggle（FarmViewActions）              |
| `onClickOpen`          | 开垦：有土地卷(1201)时 `FarmLevelUp`，否则 `reqFarmOpenUp`         |
| `onClickLandUpgrade`   | 升级土地：有卷时 `FarmLevelUp`，否则 `reqFarmUpgradeLand`（含作物提示）   |
| `onClickLandShop`      | FarmSellAllLand（卖地/本金保护，非种子商店）                          |
| `onClickFertilizer`    | 施肥（FarmFertilizer + BagModel）                           |
| `onClickWarehouse`     | FarmSeedShopView（种子商店/简介；BuySeedView 由商店内二次打开）          |
| `onClickTask`          | FarmTaskPanel                                           |
| `onClickUpgrade`       | UpgradeLandView（`UIDef.UpgradeLand`）                    |
| `onClickCommission`    | FarmCommissionPanel                                     |
| `onClickHistory`       | GameHistoryView                                         |
| `onClickReward`        | **FarmPlayerRewardsPanel**（`UIDef.FarmRewardPanel`，基金页） |
| `onClickRaiders`       | FarmStrategyView（静态攻略 Tab）                              |
| `tryOpenInvitePanel`   | FarmInvite / InvitePanel（任务 `team_login_count`）         |
| `tryOpenRankPanel`     | FarmRank（任务 `steal`）                                    |


## FarmView.onInitEvent 注册表

> Bridge 在 `onCreated()` 构造；`onInitEvent()` 仅 `super.onInitEvent()` + `FarmViewNetwork.register()`。


| NetEvt / Event                 | Handler（FarmViewNetwork） | 业务      |
| ------------------------------ | ------------------------ | ------- |
| `req_farm_open_up`             | C2SFarmOpenUp            | 单块开垦    |
| `req_farm_open_up_batch`       | C2SFarmOpenUpBatch       | 批量开垦    |
| `req_farm_upgrade_land`        | C2SFarmUpgradeLand       | 土地升级    |
| `req_farm_sow`                 | C2SFarmSow               | 播种      |
| `req_farm_pick`                | C2SFarmPick              | 单块收割/偷取 |
| `req_farm_pick_all`            | C2SFarmPickAll           | 一键收割    |
| `req_farm_steal_all`           | C2SFarmStealAll          | 一键偷取    |
| `req_farm_use_fertilizer`      | C2SFarmUseFertilizer     | 施肥      |
| `req_farm_sell_all_land`       | C2SFarmSellAllLand       | 卖地      |
| `req_farm_user_info`           | C2SVistUserInfo          | 拜访用户信息  |
| `push_farm_info`               | S2CFarmInfo              | 农场切换推送  |
| `push_farm_seed_visibility`    | S2CFarmSeedVisibility    | 种子可见性   |
| `req_backpack_data`            | C2SBackpackData          | 背包刷新    |
| `InterEvt.plant_mature`        | handlePlantMature        | 作物成熟    |
| `InterEvt.go_to_my_farm`       | handleGoToMyFarm         | 回自己农场   |
| `InterEvt.farm_guide_closed`   | handleFarmGuideClosed    | 引导结束    |
| `EventMessage.GAME_ENTER/EXIT` | handleGameEnter/Exit     | 前后台     |
| `NetEvt.net_connect`           | handleNetConnect         | 重连      |


> **子 Panel 自注册**：下列 NetEvt **不在** `FarmViewNetwork.register()`。Panel `hide→destroy` 时由 `GameComponent.onDestroy` 自动 off。

### 子 Panel / 侧栏 NetEvt 注册速查

| Panel / 侧栏 | 文件 | NetEvt / InterEvt | Handler（摘要） |
|--------------|------|-------------------|----------------|
| **FarmCommissionPanel** | `FarmCommissionPanel.ts` | `req_commission_overview` | 刷新我的佣金 |
| | | `req_commission_team_members` | 成员列表分页 |
| | | `req_commission_config` | 佣金比例配置 |
| | | `req_commission_withdraw` | 提现回包 |
| **FarmCommissionDetailPanel** | `FarmCommissionDetailPanel.ts` | `req_commission_daily_list` | 日明细列表 |
| **FarmTaskPanel** | `FarmTaskPanel.ts` | `push_task_promotion` | 任务列表（含 log 拉取复用） |
| | | `req_get_promotion_task_reward` | 领取奖励 |
| **GameHistoryView** | `GameHistoryView.ts` | `req_money_flow` / `req_money_flow_failed` | 流水列表 / 失败 |
| **FarmPlayerRewardsPanel** | `FarmPlayerRewardsPanel.ts` | `req_farm_fund_page` / `req_farm_fund_page_like` | 基金页 / 点赞 |
| **FarmShareView** | `FarmShareView.ts` | `req_customer_service_config` | 刷新分享 URL/二维码 |
| **FarmSellAllLandPanel** | `FarmSellAllLandPanel.ts` | `req_farm_sell_all_land` / `req_farm_sell_all_land_info` | 卖地结果 / 预览信息 |
| **InvitePanel** | `InvitePanel.ts` | `req_farm_team_panel` | 团队预览 |
| **FarmRankView** | `FarmRankView.ts` | `req_get_farm_rank` | 排行榜 |
| | | `req_follow_list` | 关注列表 |
| | | `req_user_follow` / `req_user_follow_batch` | 关注/取关 |
| | | `req_farm_user_info` | 从排行拜访 |
| | | `net_connect` | 侧栏内重连 |
| **BroadCastView** | `BroadCastView.ts` | `sync_broadcast_info` | 跑马灯推送 |
| **FarmGuideView** | `FarmGuideView.ts` | `InterEvt.open_land` … `click_land_steal` 等 | 引导假数据 UI |
| | | `sow_seed_success` / `update_gold` | 跳步 / 假金币 |
| **GuideView** | `GuideView.ts` | `InterEvt.sow_seed_success` … `guide_steal_success` | 遮罩跳步 |

**无 NetEvt 注册**（纯 UI / onShow 拉数）：`UpgradeLandView`、`FarmLevelUpView`、`BuySeedView`、`FarmSeedShopView`（空 `onInitEvent`）、`FarmStrategyView`、`RewardView`（仅 callback）。

**重复监听**：`req_farm_sell_all_land` 同时注册在 **FarmViewNetwork**（刷新场景土地）与 **FarmSellAllLandPanel**（关 Panel）；改卖地回包须两边都看。

## 延迟加载侧栏（BroadCast / Invite / Rank）


| 组件              | 加载时机              | 关键 API                                    |
| --------------- | ----------------- | ----------------------------------------- |
| `InvitePanel`   | `showFarmExtraUI` | `tryOpenPanel()`, `setSideEntryVisible()` |
| `FarmRankView`  | 同上                | `tryOpenPanel(is_guide?)`                 |
| `BroadCastView` | 同上                | —                                         |


```
FarmView.scheduleFarmExtraUI()  // 首屏 +0.5s → FarmViewSideUI
FarmView.ensureFarmExtraUI(cb)  // 任务跳转，立即加载
FarmViewSideUI.updateExtraSidePanels() // 拜访他人时隐藏 Invite（经 updateFarmUI）
FarmView.tryOpenInvitePanel()   // 任务 team_login_count 入口
FarmView.tryOpenRankPanel()     // 任务 steal 入口
```

详见 `docs/agent/farm-flows/invite-panel.md`。

## 独立 Panel 文件速查


| 功能      | 主要文件                                                                                                                             |
| ------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 种子商店    | FarmSeedShopView.ts、BuySeedView.ts — 见 `farm-flows/seed-shop.md`                                                                 |
| 开垦/升级弹层 | FarmLevelUpView.ts — 见 `farm-flows/land-open-upgrade.md`                                                                         |
| 升级土地面板  | UpgradeLandView.ts — 见 `farm-flows/land-open-upgrade.md`                                                                         |
| 施肥      | FarmFertilizer.ts, `FarmViewActions.onClickFertilizer` — 见 `farm-flows/fertilizer.md`                                            |
| 卖地      | FarmSellAllLandPanel.ts — 见 `farm-flows/sell-land.md`                                                                            |
| 任务      | FarmTaskPanel.ts, FarmTaskListItem.ts — 见 `farm-flows/task-system.md`                                                            |
| 佣金      | FarmCommissionPanel.ts, FarmCommissionDetailPanel.ts, FarmMyCommissionNode.ts, FarmMembersNode.ts — 见 `farm-flows/commission.md` |
| 排行      | FarmRankView.ts, FarmRankItem.ts, FarmFocusItem.ts — 见 `farm-flows/rank-follow.md`                                               |
| 邀请      | InvitePanel.ts, InviteItem.ts                                                                                                    |
| 引导      | FarmGuideView.ts, GuideView.ts                                                                                                   |
| 历史      | GameHistoryView.ts, HistoryItem.ts — 见 `farm-flows/game-history.md`                                                              |
| 基金/点赞   | FarmPlayerRewardsPanel.ts — 见 `farm-flows/player-rewards.md`                                                                     |
| 奖励弹窗    | RewardView.ts — 见 `farm-flows/reward-popup.md`                                                                                   |
| 分享      | FarmShareView.ts — 见 `farm-flows/farm-share.md`                                                                                  |
| 攻略      | FarmStrategyView.ts — 见 `farm-flows/farm-strategy.md`                                                                            |
| 广播      | BroadCastView.ts — 见 `farm-flows/broadcast.md`                                                                                   |
| 顶栏      | TopCurrency.ts — 见 `farm-flows/farm-hud.md`                                                                                      |
| 地图      | FarmMapScroll.ts, PlantTipsComp, PlantCDTips — 见 `farm-flows/map-interaction.md`                                                 |
| 收割准入    | FarmPickupUtil.ts（`canPickupMatureLand`）— 见 `farm-flows/plant-harvest.md` §3                                                    |

## 共享 UI 组件（无独立 flow，改历史/佣金日期时读）

| 文件 | 被谁用 | 职责 |
|------|--------|------|
| `SelectDateView.ts` + `LoopScroll.ts` + `DateDefines.ts` | GameHistoryView、FarmMembersNode、FarmCommissionDetailPanel | 年月日滚轮选日期 |
| `SelectType.ts` | GameHistoryView | 流水类型 Tab（全部/收入/支出） |
| `FarmInstructionsNode.ts` | FarmCommissionPanel | 佣金说明文案区 |
| `FarmSeedShopItem.ts` | FarmSeedShopView | 商店列表项 |
| `FarmMemberListItem.ts` / `FarmCommissionDetailListItem.ts` | FarmMembersNode / FarmCommissionDetailPanel | 列表项 |
| `SeedAnimation` / `SeedlingAnimation` / `ShellAnimation` | FarmLand | 播种/成长/收割飘字（`effectRoot` 注入链） |
| `FertilizerAnimItem` / `FertilizerDustEffect` | FarmLand / FarmView | 施肥特效 |

跨模块：`GameUtil.set_head_img` → [`flows/remote-image.md`](flows/remote-image.md)；进农场预加载 → [`flows/login-entry.md`](flows/login-entry.md)（`FarmEnterPreloader`）。
