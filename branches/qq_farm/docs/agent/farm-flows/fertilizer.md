# 施肥流程

> 全局一键施肥：消耗背包化肥（prop_id **3001**），缩短**所有可施肥作物**成熟时间。仅**自己农场**可用。

## 1. 点击施肥按钮

```
prefab 绑 FarmView.onClickFertilizer
  → FarmViewActions.onClickFertilizer()
       → 客户端 CD 校验：oops.bag.getFertilizerCDEndTime() vs oops.timer.getServerTime()
            CD 中 → toast farm_fertilizer_cd_tips，不发请求
       → 数量校验：oops.bag.getPropNum(3001) > 0
            无化肥 → toast error_code_100003
       → FarmModel.inst.reqFarmUseFertilizer()  // 默认 prop_id=3001
```

**关联文件**：`FarmViewActions.ts`（`onClickFertilizer`）、`FarmModel.ts`（`reqFarmUseFertilizer`）、`BagModel.ts`（CD + 数量）

**陷阱**：
- 拜访他人农场时 `updateFarmUI()` 隐藏 `btnList*`，施肥入口不可见，一般无需处理 `is_my_farm` 分支
- 客户端 CD 与服务端 CD 可能短暂不一致，以回包 `cd_end_time` 为准

## 2. 协议与 Model 同步

```
req_farm_use_fertilizer 回包
  → FarmModel c2s handler（registProto）
       成功：遍历 data.land_list → FarmModel.updateLandInfo 写入 my_lands
       失败：不更新 my_lands
       → **无论成败** dispatch NetEvt.req_farm_use_fertilizer

FarmViewNetwork.C2SFarmUseFertilizer
  → 失败：checkErrorCodeOK 不通过时 **静默 return**（无 toast、无动画、CD/数量不刷新）
  → 成功：遍历 data.land_list，匹配 land.id → land.onUseFertilizer(data)
  → oops.bag.setFertilizerCDEndTime(data.cd_end_time)
  → oops.bag.setPropNum(data.prop_id, data.left_quantity)
  → getFertilizerComponent().updateFertilizerInfo()
  → plantTips / plantCDTips hideTips()

FarmViewNetwork.C2SBackpackData
  → 失败：静默 return
  → 成功：getFertilizerComponent().updateFertilizerInfo()
```

**关联文件**：`FarmModel.ts`（c2s `req_farm_use_fertilizer`）、`FarmViewNetwork.ts`（`C2SFarmUseFertilizer`）、`FarmLand.ts`（`onUseFertilizer`）、`FarmFertilizer.ts`

**数据流要点**：
- **Model 先更新** `my_lands`（仅成功），View 再 `onUseFertilizer` → `updateLandInfo` + 播放 `FertilizerAnimItem` 动画
- View 层只对 **回包 land_list 中匹配 id 的地块** 调 `onUseFertilizer`，非「所有可施肥作物」都有动画
- 背包刷新：`C2SBackpackData` 也会调 `updateFertilizerInfo()`（数量/CD 变化时）

**陷阱**：
- 失败回包 Model 仍 dispatch NetEvt，但 Network **静默 return** — 改 UI 反馈须在 `C2SFarmUseFertilizer` 失败分支加
- `FarmFertilizer.hideTips()` 只关 `fertilizerTimeNode` + 停倒计时 timer，与 `PlantCDTips.hideTips` 行为不同

## 3. 表现层（FarmLand）

```
onUseFertilizer(args)
  → updateLandInfo(this.land_info)   // 成熟倒计时等 UI 刷新
  → playFertilizerAnim()
       → 对象池 ui/FertilizerAnimItem
       → FertilizerDustEffect 粒子
```

改动画勿破坏 `getPlantAnimParent()` / `effectRoot` 注入链（见 `assets/Farm/AGENTS.md` 动画组件节）。

## 4. 施肥按钮 UI（FarmFertilizer）

```
onLoad → updateFertilizerInfo()
  → 显示化肥数量 getPropNum(3001)
  → CD > 0 时显示 fertilizerTimeNode + 每秒倒计时
  → CD 结束 hideTips()
```

**关联文件**：`FarmFertilizer.ts`（挂在 `FarmView.fertilizerBtn`）

## 5. 与种植链路的关系

施肥后作物**成熟时间变短**，可能触发：

```
FarmLand 计时 → InterEvt.plant_mature
  → FarmViewNetwork.handlePlantMature
```

改施肥逻辑时同步检查 `plant-harvest.md` 成熟节与 `updatePlantCountDown()`。

## 6. 任务 / 奖励中的化肥

| 来源 | 说明 |
|------|------|
| 任务奖励展示 | `FarmTaskListItem` 加载 `img_Fertilizer` 贴图 |
| 邀请任务红点 | `InvitePanel` 根据 `claimable_fertilizer_total` |
| 奖励弹层 | `RewardView` 化肥图标 |

这些**不经过** `reqFarmUseFertilizer`，改领取逻辑查 `ShareModel` / 任务协议，勿与施肥按钮链路混写。

## 改此流程时的 Grep 关键词

```
reqFarmUseFertilizer | req_farm_use_fertilizer | C2SFarmUseFertilizer
getFertilizerCDEndTime | setFertilizerCDEndTime | fertilizer_cd_end_time
onUseFertilizer | playFertilizerAnim | FertilizerAnimItem
getPropNum\(3001\) | onClickFertilizer | updateFertilizerInfo
```

## 建议手测

1. 自己农场：有化肥、无 CD → 点击 → 多块地动画 + 倒计时缩短 + 数量减 1 + CD 出现
2. CD 中点击 → 仅 toast，不发请求
3. 无化肥点击 → error toast
4. **服务端失败回包** → 无动画、CD/数量不变（当前无 toast）
5. 施肥后等待成熟 → 一键收割按钮状态正确
6. 背包推送后（`req_backpack_data`）按钮数量与 CD 显示正确
