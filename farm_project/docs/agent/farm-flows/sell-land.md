# 卖地（FarmSellAllLandPanel）

> **一键出售全部土地**（本金保护机制），不是种子商店。入口按钮文案易误解为「土地商店」，实际为资产变现。

## 入口与显隐

```
FarmView.onClickLandShop（prefab 绑定）
  → FarmViewActions.onClickLandShop()
  → CommonHelper.showUIWithWaiting(UIDef.FarmSellAllLand)

FarmView.updateFarmUI()
  → landShopBtn.active = is_my_farm && oops.login.user_info.can_sell_land
```

**关联文件**：`FarmViewActions.ts`、`FarmView.ts`（`updateFarmUI`、`landShopBtn`）

**权限字段**：

- `user_info.can_sell_land` — 服务端 `push_farm_seed_visibility` 推送（见 `FarmModel` s2c）
- 面板内 `data.can_sell` — `req_farm_sell_all_land_info` 回包，与上者**同时**为 1 才可点

## 1. 打开面板拉预览

```
FarmSellAllLandPanel.onShow
  → sellAllLandButton 先隐藏
  → FarmModel.reqFarmSellAllLandInfo()

回包 NetEvt.req_farm_sell_all_land_info
  → onReqFarmSellAllLandInfo
       失败 → toast farm_sell_all_land_info_failed + close()
       成功 → 展示 sell_total_value / total_land_cost / capital_protect_* 等
            → 按钮 grayscale / interactable 按 can_sell && can_sell_land
            → sellAllLandButton.active = true
```

**关联文件**：`FarmSellAllLandPanel.ts`（事件在 Panel 内 `onInitEvent` 注册，**不在 FarmViewNetwork**）

## 2. 确认出售

```
onClickSellAllLand
  → isClickSell 防连点
  → MessageBox 二次确认 farm_sell_all_land_tips
  → isClickSell = true
  → FarmModel.reqFarmSellAllLand()

FarmModel c2s req_farm_sell_all_land（成功）
  → updateLandInfo 批量写 my_lands
  → addGold / setExp
  → dispatch NetEvt

FarmSellAllLandPanel.onReqFarmSellAllLand
  成功 → toast farm_sell_all_land_success + close()
  失败 → MessageBox farm_sell_all_land_failed_protection_exceeded

FarmViewNetwork.C2SFarmSellAllLand（Farm 主场景同步表现）
  → 失败：checkErrorCodeOK 不通过时 **静默 return**（场景土地不刷新；Panel 层已弹失败框）
  → 成功：每块 land.onSellLand()
  → 按 land 匹配 hide 对应 plantCDTips / plantTips（非笼统 hideTips）
  → last_selected_land = null
  → updateOneKeyGetBtn()
```

**关联文件**：`FarmModel.ts`、`FarmSellAllLandPanel.ts`、`FarmViewNetwork.ts`、`FarmLand.ts`（`onSellLand`）

**陷阱**：

- Model 与 FarmView **双处**更新土地：Panel 关后场景需靠 Network 回调刷新 `FarmLand`
- **`onReqFarmSellAllLandInfo` 成功回包会 `isClickSell = false`**；**出售失败**（`onReqFarmSellAllLand` 失败分支）**不重置 `isClickSell`**，需关面板重开或等 info 成功回包
- **Network 失败 vs Panel 失败**：本金保护失败时 Panel 弹 MessageBox，但 `C2SFarmSellAllLand` 静默 return，场景不变
- `seedNameLabel` 在 prefab 有绑定但 handler 未赋值（可能废弃字段）
- 与 `land-open-upgrade.md` 开垦/升级是不同协议，勿混 `req_farm_open_up`

## 3. 规则说明

```
onClickRule → UIDef.FarmRulePanel
```

## 4. 历史记录

`HistoryItem` 会展示卖地/升级相关流水模板（与 `GameHistoryView` 联动）。

## 改此流程时的 Grep 关键词

```
reqFarmSellAllLand | req_farm_sell_all_land | C2SFarmSellAllLand
reqFarmSellAllLandInfo | req_farm_sell_all_land_info
can_sell_land | onClickLandShop | FarmSellAllLand
onSellLand | landShopBtn
push_farm_seed_visibility
```

## 建议手测

1. `can_sell_land=0` 时主界面卖地按钮隐藏
2. 打开面板：预览数值正确，不可卖时按钮灰且不可点
3. 确认出售成功：金币增加、土地变未开垦/空状态、一键收割按钮更新
4. 本金保护失败：弹失败框，场景土地未误清
5. 仅在**自己农场**操作（他人农场无入口）

