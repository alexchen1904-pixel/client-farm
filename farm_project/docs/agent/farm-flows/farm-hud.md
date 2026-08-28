# 顶部 HUD 与设置（TopCurrency + 回家 + 充值）

> 农场顶栏：自己/他人信息、金币经验、等级升级弹窗、音效语言、回自己农场、App 内充值。

## TopCurrency

```
start → enter() 监听 InterEvt.update_gold / update_exp / NetEvt.c2s_login
refreshMyInfo() — 自己农场顶栏（nameLabel, goldLabel, icon, levelProgress）
showPlayerInfo(visit_bio) — 拜访他人（playerNameLabel, playerIcon, playerLevelProgress）
  → level 用 GameUtil.getFarmLevel(data.exp) 计算，非直接用 visit_bio.farm_level

enterMyFarm → topCurrency.refreshMyInfo()
enterOtherFarm → topCurrency.showPlayerInfo(visit_bio)
```

**关联文件**：`TopCurrency.ts`、`FarmView.ts`（`enterMyFarm` / `enterOtherFarm`）

### enterMyFarm 完整链路

```
checkGuide else / farm_guide_closed / onClickHome / push_farm_info(自己 uid) 等触发
  → 本地先设 cur_uid = login.uid、is_my_farm = true、setStealLeftQuota(null)（不等 push）
  → plantTips.hideTips()
  → topCurrency.refreshMyInfo()
  → FarmViewSideUI.retryInviteSelfHead()（重试侧栏本人头像）
  → updateOpenNode(my_lands) + updateLandInfo(my_lands)
  → updatePlantCountDown() + updateFarmUI() + updateOneKeyGetBtn()
```

### updateFarmUI 切换农场时

```
resetDragState()（侧栏/排行在 FarmView 外，多指打断可能收不到 TOUCH_END）
hide seedNode / selectNode / pickUpUI
homeBtn / btnList* / landShopBtn / playerInfo 按 is_my_farm 显隐
_sideUI.updateExtraSidePanels()（拜访他人隐藏 Invite）
```

### 农场等级提升弹窗

```
TopCurrency.updateExp()
  → curLevel > lastFarmLevel → showUI(UIDef.FarmLevelUp)  // 无 cur_open_id 参数

FarmLevelUpView.onShow（无 cur_open_id）
  → 代理升级奖励文案 farm_agent_upgrade_reward
  → 显示 daily_steal_limit 等
  → btnClose 可关
```

**与开垦土地卷区分**：带 `args.cur_open_id` 时走批量开垦（见 `land-open-upgrade.md`）。

## 回家 — `onClickHome`

```
FarmViewActions.onClickHome()
  → clearReconnectVisitRestore()
  → enterMyFarm()（见上 enterMyFarm 完整链路）
  → visit_bio = null, setStealLeftQuota(null)
```

排行榜点自己也会 `InterEvt.go_to_my_farm` → 同上（见 rank-follow.md）。

**陷阱**：仅清本地拜访态，不主动 `reqFarmUserInfo`；依赖 `enterMyFarm` 刷新 `my_lands`（不等待 push）

## 音效 / 语言 Toggle

```
FarmView.onShow：languageToggle.node.active = DEBUG（仅 DEBUG 构建可见）

FarmViewActions.onToggleSound → oops.audio.switchMusic/Effect + save()
FarmViewActions.onToggleLanguage → checked=en / unchecked=zh
```

改文案/语言包见 `docs/agent/testing/farmview-bridge-regression.md` 语言用例。

## 充值 — `onClickRecharge`

```
FarmViewActions.onClickRecharge()
  → 非 App WebView（!NativeHelper.isApk()）直接 return
  → NativeHelper.navigateToPage(jump_to_recharge)
```

开垦/升级金币不足时 `showRechargeView` 回调也会调 `onClickRecharge`。

## 他人农场 HUD

```
updateFarmUI()
  homeBtn = !is_my_farm
  playerInfo = !is_my_farm
  btnList1/2/3 = is_my_farm
  landShopBtn = is_my_farm && can_sell_land
```

## 其他 HUD 按钮（分散在各 flow）

| prefab 绑定 | 实际 Panel / 行为 | 文档 |
|-------------|-------------------|------|
| `onClickWarehouse` | FarmSeedShop | seed-shop.md |
| `onClickTask` | FarmTask | task-system.md |
| `onClickCommission` | FarmCommission | commission.md |
| `onClickHistory` | GameHistory | game-history.md |
| `onClickReward` | **FarmRewardPanel（基金页）**，非 RewardView | player-rewards.md |
| `onClickRaiders` | FarmStrategy 静态 Tab | farm-strategy.md |
| `onClickUpgrade` | UpgradeLand | land-open-upgrade.md |

## 改此流程时的 Grep 关键词

```
TopCurrency | refreshMyInfo | showPlayerInfo | updateExp | updateGold
FarmLevelUp | onClickHome | enterMyFarm | updateFarmUI | retryInviteSelfHead
onToggleSound | onToggleLanguage | onClickRecharge
go_to_my_farm | visit_bio | steal_left_quota | getFarmLevel
```

## 建议手测

1. 自己农场：金币/经验变化顶栏刷新；升级弹 FarmLevelUp（代理奖励）
2. 拜访他人：顶栏切 playerInfo；点 home 回自己农场
3. 音效/语言 Toggle 重启后仍生效
4. H5 点充值无反应（预期）；App 内跳转充值页
