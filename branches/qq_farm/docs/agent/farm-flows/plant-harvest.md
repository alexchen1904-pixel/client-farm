# 播种 → 成熟 → 收割 流程

> Farm UI 最高频链路。改任一步需检查全流程。点地/提示/空白见 [map-interaction.md](map-interaction.md)。

## 1. 播种（拖拽）

```
SeedItem / SeedNode.selectNode 拖拽
  → FarmViewDrag onSeedTouchStart/Move/End
  → findLandAtTouch()：**lands 数组倒序**遍历，上层地块优先命中
  → onSeedTouchMove：seedIcon.worldPosition 跟手指 UI 坐标（不累加 delta，避免 content 缩放后漂移）

onSeedTouchStart：seedIcon.active=true + refreshDragSeedIcon + 记 _seedDragTouchId
onSeedTouchMove：
  → to_pos.y >= -1160 时 seedNode.setScrollEnabled(false)（resetDragState 恢复）
  → 首次命中新地块：showSelectOnLand + last_selected_land
  → tryReqFarmSow()  // **MOVE 首次命中空地即发请求**（非 TOUCH_END）

tryReqFarmSow 校验链：
  → getLandTypeToSeedDic()[land.level] 含 seed_id（否则 sow_land_level_limit）
  → **背包有该 seed（getPropNum>0）时跳过金币校验**；无库存才比 price → 充值引导
       gold 不足：CommonHelper.showRechargeView(..., () => host.onRecharge(), ..., true)
       → FarmViewActions.onClickRecharge → NativeHelper.navigateToPage(jump_to_recharge)
       （H5 无反应，见 farm-hud.md §充值）
  → req_seed_map 防重复
  → prop_type==1 且 level>need_land → 二次确认 farm_sow_low_seed_on_high_land_confirm
       确认前 _seedDragInterrupted + onSeedTouchEnd（resetDragState）
       **取消**：空回调，不发请求；勾选「不再提示」写 storage
  → FarmModel.reqFarmSow(land_id, food_id)

FarmModel c2s 成功：decGold(cost_gold) + updateLandInfo + dispatch（失败也 dispatch，Network 清锁）

回包 NetEvt.req_farm_sow → FarmViewNetwork.C2SFarmSow
  失败：args.land_id ?? args.land_info.id 取不到时 req_seed_map.clear()（取得到则 delete 该 land_id）
  成功：land.onFarmSow(args)
  → updatePlantCountDown()
  → seedNode.reloadDatas()（若 food_id 变化）
```

**关联文件**：`FarmViewDrag.ts`（`tryReqFarmSow`）、`SeedNode.ts`、`SeedItem.ts`、`FarmLand.ts`、`FarmModel.ts`、`FarmViewNetwork.ts`（`C2SFarmSow`）、`FarmViewActions.ts`（`onClickRecharge`）

**陷阱**：

- 一键请求往返期间（`is_pick_all_pending`）MOVE 不播种；**回包成功后立即解锁**，自己农场可边淡出边播种
- `initDragInterrupt`：非当前 touchId 的额外手指会 `resetDragState`
- 失败时从 `req_seed_map` delete 对应 land_id（取不到 land_id 时 clear 全表）
- 拖入土地区域时 `seedNode.setScrollEnabled(false)`；切后台/重连 `resetDragState` 才恢复
- **真实 Farm 链路不 dispatch** `InterEvt.sow_seed_success`（仅 `FarmGuideView` 引导假数据）



## 1.5 成长贴图与计时（onFarmSow → onPlantMature）

```
FarmLand.onFarmSow
  → cancelHarvestFade()（仅打断淡出；SeedlingAnim / GetShell 在 effectRoot 上继续播完）
  → plantOpacity.opacity = 255
  → updatePlantState()
  → playPlantAnim(cost_gold) + 音效 farm_seedzhong

updatePlantState（按 end_time 驱动）：
  服务端已 mature → food_2_<food_id> + refreshMatureUI（直接成熟态）
  否则 left_time = end_time - server_time：
    left_time <= 0 且 state != mature → onPlantMature（数据回包滞后兜底）
    plant_growup_t = food_mature_time / 2
    left_time <= plant_growup_t（发芽阶段）→ food_1_<food_id> + scheduleOnce(onPlantMatureTimer, left_time)
    否则（种子阶段）→ food_start + scheduleOnce(onPlantGrowUpTimer, left_growup_t)

onPlantGrowUpTimer → updatePlantState（进入发芽阶段）
onPlantMatureTimer → onPlantMature
```

**贴图三阶段**：`food_start` → `food_1_<food_id>`（发芽）→ `food_2_<food_id>`（成熟）

**关联文件**：`FarmLand.ts`（`updatePlantState`、`onPlantMature`、`setPlantSpriteFrame`）

**陷阱**：

- `setPlantSpriteFrame` 用 `_plantSpriteReqToken` 防乱序：旧请求回调 token 不一致则不应用
- 服务端 mature 优先于本地计时：避免本地计时覆盖服务端成熟态



## 2. 成熟

```
FarmLand.onPlantMature（本地计时到达 或 left_time<=0 兜底）
  → 已 empty 忽略过期定时器
  → state != mature 时：state=mature + food_2_<food_id> + 音效 farm_seedlv
  → 可偷判定：seed_cfg.max_loss_count > 0 且 !is_my_farm 且 prop_type !== 2 → 本地设 can_steal=1
       （max_loss_count==0 的种子任何情况都不可偷；prop_type==2 是博弈/膨胀种子不可偷）
  → dispatch InterEvt.plant_mature (带 FarmLand 参数)
  → refreshMatureUI：自己 farm_main1 / 他人 farm_main3

FarmViewNetwork.handlePlantMature
  → updateOneKeyGetBtn()
  → 若选中框在该土地上：showSelectOnLand 重新对齐层级
  → 若 plantTips 正显示该土地：hideTips（成熟后旧倒计时 tips 不再适用）
```

**关联文件**：`FarmLand.ts`（`onPlantMature`、`refreshMatureUI`、`canShowMatureUI`）、`FarmViewNetwork.ts`（`handlePlantMature`）、`FarmView.ts`（`showSelectOnLand`、`plantTips`）

**陷阱**：

- 成熟节点改变 siblingIndex，选中框可能错位 — 已有 handlePlantMature 处理
- `canShowMatureUI`：自己农场成熟即显示；他人农场需 `can_steal == 1` 才显示成熟框



## 3. 单块收割（镰刀拖拽或点击）

```
两条入口：
A) 镰刀拖拽：FarmViewDrag._onPickUpTouchMove 命中 land → tryReqFarmPick(land)
B) 点击成熟框按钮：FarmLand.onClickPickUp（prefab 绑定）→ onPickUpCallBack → FarmView.onPickUpCallBack(land)

A/B 汇聚后：
  → canPickupMatureLand(land) 准入校验（见下）
  → req_pick_up_map 防重复
  → 两条入口都调 land.hideMatureUI()（防 Animation 停帧残留）
  → 点击入口额外：showSelectOnLand + plantTips.hide
  → FarmModel.reqFarmPick(cur_uid, land_id)

FarmModel c2s 成功（View 动画前已写 Model）：
  setExp / addGold / addProps(rward)
  他人：updateVisitLandInfo + setStealLeftQuota(left_quota)
  自己：updateLandInfo
  成败均 dispatch NetEvt.req_farm_pick

回包 NetEvt.req_farm_pick → FarmViewNetwork.C2SFarmPick
  成功：
    自己农场：land.onPickUp(args)（hideMatureUI + food_end + playHarvestAnim，2s 淡出）
    他人农场：land.updateLandInfo + playShellAnim（⭐/成熟框，无淡出）
  失败：req_pick_up_map delete land_id + land.refreshMatureUI() + resetDragState（镰刀错误回包早于 TOUCH_END）
  → updateOneKeyGetBtn()
```

`canPickupMatureLand`（`FarmPickupUtil.ts`，被 `FarmViewDrag.tryReqFarmPick` 与 `FarmView.onPickUpCallBack` 共用）：

- 非成熟态 → false
- 自己农场 → 恒 true
- 他人农场：`can_steal==0` → toast `farm_pickup_not_steal` + false
- 他人农场：`seed_cfg.need_level > farm_level` → toast `farm_pickup_level_limt` + false

**关联文件**：`FarmView.ts`（`onPickUpCallBack`）、`FarmViewDrag.ts`（`tryReqFarmPick`）、`FarmLand.ts`（`onClickPickUp`、`onPickUp`）、`FarmPickupUtil.ts`（`canPickupMatureLand`）、`FarmViewNetwork.ts`（`C2SFarmPick`）

**陷阱**：

- 他人农场必须用 `updateLandInfo`，不能走 `onPickUp`
- 改 `canPickupMatureLand` 时两条入口（镰刀拖拽 + 点击成熟框按钮）都要回归
- 成熟框按钮 prefab 绑定在 `FarmLand.onClickPickUp`，不是 `FarmView.onClick*`



## 4. 一键收割 / 偷取

```
FarmViewActions.onClickOneKeyGet
  → isOneKeyGetBlocked()（req_pick_up_map.size>0 或 is_pick_all_pending）→ return
  → beginOneKeyGetPending()
  → 自己 reqFarmPickAll / 他人 reqFarmStealAll(cur_uid)

回包 → FarmViewNetwork.C2SFarmPickAll / C2SFarmStealAll
  → dealFarmPickOrStealAll(args, isStealAll)
  失败：clearPickAllPending + req_pick_up_map.clear + resetDragState + updateOneKeyGetBtn()
  成功：
    逐块 req_pick_up_map.delete(land_id)（在 onPickUp/onStealAll 之前）
    偷取：land.onStealAll
    收割：land.onPickUp（2s 淡出并行，**不阻塞播种**）
    → firstHitLand.playShellAnim(add_gold, true) 总金币飘字（仅一块）
    → 兜底：list.length===0 时 req_pick_up_map.clear()（防服务端空列表留锁）
    → clearPickAllPending() 回包立即解锁
    → updateOneKeyGetBtn()
```

**关联文件**：`FarmViewActions.ts`、`FarmView.ts`（`dealFarmPickOrStealAll`、`clearPickAllPending`、`updateOneKeyGetBtn`）、`FarmViewNetwork.ts`

**一键按钮显隐**（`updateOneKeyGetBtn`）：

- 他人农场：`isCanPickupOtherPlayer() && !pickUpUI.active`
  - `isCanPickupOtherPlayer`：存在成熟且 `can_steal==1` 且 `seed_cfg.need_level <= farm_level` 的地块
- 自己农场：`!pickUpUI.active && !seedNode?.isShowing` 且存在 mature 地块

**陷阱**：

- `is_pick_all_pending` 仅覆盖**点击一键 → 回包**窗口；回包后自己农场可立刻播种
- 淡出中被播种：`cancelHarvestFade` 只停作物贴图淡出；**SeedlingAnim 跳动 + GetShell 金币飞动继续播完**（飞完才 `update_exp` / `update_gold`），可与新苗叠画
- 自己农场一键按钮还需 `!pickUpUI.active && !seedNode.isShowing`（见 map-interaction）
- 服务端返回空 `land_list` 时仍有锁，靠 `list.length===0` 兜底 clear



## 4.1 FarmLand 动画链与锁对齐（专项）



### 动画/锁异常怎么报 / 怎么查

**给 Agent 一句话模板**：

```text
一键收割后无法播种 / 一键按钮一直锁死
@docs/agent/farm-flows/plant-harvest.md
（§4.1）
```

尽量写清：**自己/他人**、**单块/一键**、**收割/偷取**、是否**重连后**、是**回包前**还是**回包后**不能播。


| 现象                   | 应先查                                                                                 |
| -------------------- | ----------------------------------------------------------------------------------- |
| 一键收割**回包后**不能播种      | 是否误保留 `delayUnlockPickAll`；`clearPickAllPending` 是否在成功分支调用                          |
| 一键收割**请求中**仍能播种      | `beginOneKeyGetPending`；`onSeedTouchMove` 是否检查 `isPickAllPending()`                 |
| 一键收割后 **按钮一直灰/不能再点** | `is_pick_all_pending` 未 `clearPickAllPending`；失败回包是否走 `dealFarmPickOrStealAll` 失败分支 |
| 一键偷取后 **锁了 2s**（不该锁） | 是否误走 `onPickUp`；须 `onStealAll` + 立即 `clearPickAllPending`                           |
| 单块镰刀/点击收割 **成熟框停帧**  | 点击前是否 `hideMatureUI()`（`onPickUpCallBack`）；失败回包是否 `refreshMatureUI`                 |
| 单块收割 **作物不消失/星星残留**  | `playHarvestAnim` 2s 后 `updateLandInfo`；动画中被播种打断（`plantTween`）                      |
| 他人单偷 **走了 2s 淡出**    | `C2SFarmPick` 他人分支必须 `updateLandInfo`，**禁止** `onPickUp`                             |
| 一键收割 **金币飘字位置错**     | `firstHitLand.playShellAnim(add_gold, true)` 只播一块                                   |
| 重连后 **一键/镰刀无响应**     | `handleNetConnect` → `clearReconnectLocks`（含 `is_pick_all_pending`）                 |
| 收割淡出中播种 **表现错乱**     | 预期可叠画；只应 `cancelHarvestFade` 停贴图淡出，勿中断 SeedlingAnim / GetShell                      |


**调试 grep**：`dealFarmPickOrStealAll` | `clearPickAllPending` | `playHarvestAnim` | `is_pick_all_pending` | `req_pick_up_map`

---

```
C2SFarmPick 成功 → land.onPickUp(args)
  → hideMatureUI()（停成熟框动画）
  → 贴图 food_end + playHarvestAnim(add_gold)
       plantSprite UIOpacity tween **2.0s** cubicInOut
       onComplete → updateLandInfo(land_info) 对齐空地
  → 单块路径 **不** 设 is_pick_all_pending（仅用 req_pick_up_map）
```

点击收割前 `hideMatureUI()`：避免成熟 Animation 停帧残留（`onPickUpCallBack`）。

### 单块偷取（他人农场）

```
C2SFarmPick 成功 → land.updateLandInfo + playShellAnim(add_gold)
  **不走** onPickUp / playHarvestAnim（无 2s 淡出）
```



### 一键收割（自己）

```
dealFarmPickOrStealAll(..., isStealAll=false)
  每块 → land.onPickUp({ land_info })  // 2s 淡出并行，可与播种重叠
  总金币 → firstHitLand.playShellAnim(add_gold, true)
  → clearPickAllPending() 回包立即解锁（**允许立刻播种**）

is_pick_all_pending 时间线：
  onClickOneKeyGet → beginOneKeyGetPending() true
  回包成功 → clearPickAllPending() 立即 false
  回包失败 → clearPickAllPending() 立即 false
```



### 一键偷取（他人）

```
dealFarmPickOrStealAll(..., isStealAll=true)
  每块 → land.onStealAll({ land_info })
       hideMatureUI() + updateLandInfo（**无** 2s 淡出）
  → clearPickAllPending()
```



### 锁与动画对照表


| 操作     | req_pick_up_map | is_pick_all_pending | 地块动画时长          | 解锁时机                   |
| ------ | --------------- | ------------------- | --------------- | ---------------------- |
| 单块收割/偷 | 单 land_id       | 否                   | 自己 2s 淡出 / 他人即时 | 回包 delete land_id      |
| 一键收割   | 回包逐块 delete     | 仅**请求往返**           | 每块 2s 淡出并行      | 回包 clearPickAllPending |
| 一键偷取   | 回包逐块 delete     | 仅**请求往返**           | 无淡出             | 回包 clearPickAllPending |
| 重连     | clear           | clearReconnectLocks | —               | net_connect            |


**改 bug 检查**：回包后不能播种 → 查是否误留动画锁；偷取误走 `onPickUp`；淡出播种勿误中断 SeedlingAnim/GetShell。

## 5. 数据同步（非操作触发）

```
enterMyFarm / enterOtherFarm：本地先设 cur_uid、is_my_farm（不等 push）

push_farm_info → FarmViewNetwork.S2CFarmInfo
  uid == 自己 → enterMyFarm()（重连拜访态见 reconnect-visit.md）
  uid != 自己 → enterOtherFarm(data)

断线重连 → handleNetConnect → clearReconnectLocks + 拜访/自己分支
```

**关联文件**：`FarmViewNetwork.ts`、`FarmView.ts`、`FarmModel.ts`

## 改此流程时的 Grep 关键词

```
reqFarmSow | req_farm_sow | C2SFarmSow | tryReqFarmSow
reqFarmPick | req_farm_pick | C2SFarmPick | onPickUpCallBack
reqFarmPickAll | req_farm_pick_all | dealFarmPickOrStealAll
plant_mature | onFarmSow | onPickUp | onStealAll
req_seed_map | req_pick_up_map | is_pick_all_pending | isOneKeyGetBlocked
playHarvestAnim | onStealAll | hideMatureUI | plantTween
clearPickAllPending | isPickAllPending
canPickupMatureLand | FarmPickupUtil | farm_pickup_not_steal | farm_pickup_level_limt
updatePlantState | setPlantSpriteFrame | food_start | food_1_ | food_2_
max_loss_count | prop_type | can_steal | isCanPickupOtherPlayer
onClickPickUp | showRechargeView | setScrollEnabled | _plantSpriteReqToken
```

