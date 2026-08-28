# 开垦与土地升级流程

> 两条相关但入口不同的链路：**开垦**（`unopen` → 空地）、**升级**（提升 `level`）。仅**自己农场**可操作。

## 概念

| 概念 | 配置 | Model 方法 |
|------|------|------------|
| 下一块待开垦 | `oops.config.getLandOpenCfg(id)` | `getOpenLandId(my_lands)` — 找 `state == unopen` |
| 建议升级地块 | `oops.config.getLandTypeCfg(level)` | `getUpgradeLandInfo(my_lands)` — level 最小，同 level 取 id 最小 |
| 土地卷 | 道具 **1201** | 有卷时走 `FarmLevelUp` 面板批量开垦 |

---

## 1. 开垦（单块）

### 入口 A：`openNode` 区域 — `onClickOpen`

### 入口 B：底部按钮 — `onClickLandUpgrade`（无待开垦地时逻辑不同，见 §2）

```
FarmViewActions.onClickOpen / onClickLandUpgrade（前半段）
  → getOpenLandId(my_lands) > 0 ?
       有土地卷(1201) → showUI(UIDef.FarmLevelUp, { cur_open_id })
       金币不足 → toast + 充值引导
       否则 → FarmModel.inst.reqFarmOpenUp(cur_open_id)
```

**关联文件**：`FarmViewActions.ts`、`FarmView.ts`（`updateOpenNode` 定位 `openNode`）

### 回包

```
FarmModel c2s req_farm_open_up
  → applyOpenedLandState(land)：state=empty, level=1, food_id=0
  → decGold / setExp / toast
  → dispatch NetEvt.req_farm_open_up

FarmViewNetwork.C2SFarmOpenUp
  → **Model 失败不 dispatch**，本 handler 不执行（用户无 Network 层反馈）
  → dispatch 后 checkErrorCodeOK 不通过 → **静默 return**
  → 成功：getSyncLandInfo(land) 有缓存则 updateLandInfo，否则 onOpenLand()
  → updateOpenNode(my_lands)
  → updateOneKeyGetBtn()
```

**关联文件**：`FarmViewNetwork.ts`（`C2SFarmOpenUp`）、`FarmLand.ts`（`onOpenLand`）、`FarmView.ts`（`getSyncLandInfo`、`updateOpenNode`）

**陷阱**：
- Model 与 View **双重更新**：c2s 已改 `my_lands`，View 用 `getSyncLandInfo` 对齐场景节点
- **`req_farm_open_up` / batch Model 失败不 dispatch**，Network 静默路径不会跑
- **`onClickOpen`**：`getOpenLandId<=0` 时**完全静默**（无 toast）；`land_open_cfg==null` 仅 log
- 引导开垦走 `InterEvt.open_land` → `FarmGuideView.onOpenLand`，非按钮直连（见 `guide.md`）

---

## 2. 批量开垦（土地卷）

```
有道具 1201 时 onClickOpen / onClickLandUpgrade
  → UIDef.FarmLevelUp（FarmLevelUpView）
  → 用户点关闭 → FarmModel.reqFarmOpenUpBatch()

FarmModel c2s req_farm_open_up_batch
  → 按 open_ids 批量 applyOpenedLandState
  → decProp 1201（ticket_used）
  → dispatch NetEvt

FarmViewNetwork.C2SFarmOpenUpBatch
  → 失败：静默 return
  → 成功：updateLandInfo(my_lands) 全量刷新
  → updateOpenNode(my_lands)
  → oops.bag.reqBagpackData()
```

**关联文件**：`FarmLevelUpView.ts`、`FarmViewNetwork.ts`（`C2SFarmOpenUpBatch`）

---

## 3. 土地升级

### 入口 A：底部 — `onClickLandUpgrade`（无待开垦地时）

```
is_req_upgrad_land 为 true → 直接 return（防重复点击）

getUpgradeLandInfo(my_lands)
  → null → toast upgrade_land_max
  → 有地：校验金币 getLandTypeCfg(level).upgrade_score
  → 地上有作物(food_id!=0 且 state!=empty) → 二次确认 upgrade_land_plant_tips
  → is_req_upgrad_land = true
  → FarmModel.reqFarmUpgradeLand(id)
```

### 入口 B：升级面板 — `onClickUpgrade` → `UpgradeLandView`

```
按 Tab 展示各等级土地说明（land_id = tabIndex + 2）
onClickUpgrade：
  → 校验 cur_upgade_land.level == land_id - 1（当前应升级档位）
  → 金币不足 → toast + showRechargeView（确认后 close）
  → 地上有作物 → showMessageBoxBtn2 二次确认
  → **无论有无作物，`this.close()` 在 if/else 外立即执行**（确认框未点面板已关，与 FarmViewActions 路径行为不同）
  → 无作物时直接 reqFarmUpgradeLand
  → **未设置 is_req_upgrad_land**
  → **`upgradeBtnMask`**：非当前应升级档位 Tab 时遮罩禁用（`switchTab`）
  → 面板 **`tips` 展示价用 `upgrade_score * 0.9`**，实际校验/扣款用完整 **`upgrade_score`**
```

**关联文件**：`FarmViewActions.ts`（`onClickLandUpgrade`）、`UpgradeLandView.ts`、`FarmModel.ts`（`getUpgradeLandInfo`、`reqFarmUpgradeLand`）

**陷阱**：
- **`is_req_upgrad_land` 仅在 FarmViewActions 路径设置**；`UpgradeLandView` 无此锁，快速连点可能重复请求
- **`UpgradeLandView.onClickUpgrade` 有作物时弹确认框但面板立即 close**；用户须在已关面板外等待回包，勿与 Actions 路径 UX 混淆
- 失败回包在 `C2SFarmUpgradeLand` 里 `is_req_upgrad_land = false`；成功同样解锁
- 升级成功 Model 清空 `food_id`、设 `state=empty`、`level=data.level`；View 调 `land.onUpgradeLand()` 停计时器、换贴图

### 回包

```
FarmModel c2s req_farm_upgrade_land
  → 更新 my_lands 对应项 level/state/food_id
  → decGold / setExp / toast farm_tips_upland
  → dispatch（失败也 dispatch）

FarmViewNetwork.C2SFarmUpgradeLand
  → is_req_upgrad_land = false
  → land.onUpgradeLand()
  → 隐藏该地上的 plantTips / plantCDTips
  → updateOneKeyGetBtn()
  → **失败**：`getLangByID(error_code_*)` 只取字符串，**不 toast**（与 Actions 路径 toast 不同）
```

**关联文件**：`FarmViewNetwork.ts`（`C2SFarmUpgradeLand`）、`FarmLand.ts`（`onUpgradeLand`）

---

## 4. UI 联动

| 方法 | 时机 |
|------|------|
| `updateOpenNode(land_infos)` | 有待开垦地时显示 `openNode` + 价格；`enterMyFarm` 时刷新 |
| `enterOtherFarm` | `openNode.active = false` |
| `updateFarmUI` | 他人农场隐藏 `btnList*`（含开垦/升级入口） |
| `updateOneKeyGetBtn` | 开垦/升级后收割按钮状态 |

---

## 5. 与卖地、历史记录

- **卖地**：`FarmSellAllLandPanel` → `req_farm_sell_all_land`（另一链路，勿与升级混）
- **历史文案**：`HistoryItem` 模板 `farm.flow.upgrade_land` / 开垦相关 key

---

## 改此流程时的 Grep 关键词

```
reqFarmOpenUp | req_farm_open_up | C2SFarmOpenUp
reqFarmOpenUpBatch | req_farm_open_up_batch | FarmLevelUp
reqFarmUpgradeLand | req_farm_upgrade_land | C2SFarmUpgradeLand
getOpenLandId | getUpgradeLandInfo | applyOpenedLandState
is_req_upgrad_land | updateOpenNode | onOpenLand | onUpgradeLand
getPropNum\(1201\) | UIDef.UpgradeLand | UIDef.FarmLevelUp
```

## 建议手测

1. 金币开垦：openNode 显示正确 → 开垦后贴图变空地 → openNode 跳下一块
2. 土地卷：弹 FarmLevelUp → 关闭后批量开垦 + 卷数量减少
3. 升级：有作物时弹确认 → 升级后 level 贴图变、作物清除、倒计时停
4. 升级失败（金币不足）→ `is_req_upgrad_land` 已释放，可再次点击
5. 拜访他人农场：开垦/升级入口不可见
6. 引导步骤中的开垦（若改引导）：`guide.md` + `InterEvt.open_land`
