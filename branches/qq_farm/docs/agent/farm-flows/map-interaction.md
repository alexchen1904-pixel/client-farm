# 地图交互与土地点击（FarmMapScroll + PlantTips）

> 点地、选中框、成熟/倒计时提示、点空白收 UI、地图拖拽。与 `plant-harvest.md` 收割链路衔接。

## 组件关系

```
FarmMapScroll（prefab `enableMapMove: true`；边界由 bg 尺寸在 onLoad 推算）
  └── onTapBlank → FarmView.onMapTapBlank

FarmLand.initLand(onClickLand, onPickUpCallBack)
  → 触摸命中土地

FarmView
  ├── selectNode        选中框（showSelectOnLand）
  ├── plantTips         PlantTipsComp — 点击后作物详情+倒计时
  ├── plantCDTips       PlantCDTips — 全局最近「<1h 成熟」闹钟（updatePlantCountDown）
  ├── seedNode          空地时出种子栏
  └── pickUpUI          成熟时镰刀入口
```

## 1. 点击土地 — `onClickLand`

```
FarmLand 触摸 → FarmView.onClickLand(land)
  → resetDragState()

他人农场 (!is_my_farm)：
  → showSelectOnLand
  → **不写 last_selected_land**（仅自己农场点地才赋值）
  → gowup 态显示 plantTips，否则 hide
  → pickUpUI.active = true   // **任意土地点击都显示镰刀区**（含 empty/unopen，实际偷取仍校验 mature）
  → updateOneKeyGetBtn()
  → return（不弹 seedNode）

自己农场：
  → 未开垦 unopen：hide seedNode，selectNode.active=false，return
  → last_selected_land = land
  → empty → seedNode.show(level)
  → mature → pickUpUI.active，hide seedNode
  → gowup → plantTips.updateLandInfo
  → updateOneKeyGetBtn()

showSelectOnLand：selectNode 挂到 land.node，**先 removeFromParent 再插回 plant 同级 siblingIndex**（避免 select 盖住 plant）

PlantTipsComp：left_t 倒计时到 0 → **onUpdateTimer 自动 hideTips**（非仅点空白关）

updateFarmUI() 切农场时：统一 hide seedNode / selectNode / pickUpUI
PlantCDTips：仅 is_my_farm 且 gowup 剩余 <3600s 时 updatePlantCountDown 显示
```

**关联文件**：`FarmView.ts`（`onClickLand`）、`FarmLand.ts`

## 2. 点击收割（非拖拽）— `onPickUpCallBack`

与 `FarmViewDrag.tryReqFarmPick` 共用 **`canPickupMatureLand`**（`FarmPickupUtil.ts`，详见 [plant-harvest.md §3](plant-harvest.md)）与 `req_pick_up_map`：

```
FarmLand.onClickPickUp（prefab 成熟框按钮）→ onPickUpCallBack
  → canPickupMatureLand(land)（非 mature / can_steal / 等级不足 → false 或 toast）
  → req_pick_up_map 已锁 → 静默 return（无 UI 反馈）
  → showSelectOnLand + plantTips.hide + land.hideMatureUI()
  → reqFarmPick(cur_uid, land_id)
```

**陷阱**：他人农场偷取成功后 UI 走 `C2SFarmPick` 的 `updateLandInfo` 分支（见 plant-harvest），不是 `onPickUp`。

## 3. 点击地图空白 — `onMapTapBlank`

```
FarmMapScroll TOUCH_END 未移动 → onTapBlank(uiPos)
  → 遍历 lands.isHitLand(uiPos)
  → 未命中土地：
       resetDragState / seedNode.hide / pickUpUI=false
       plantTips.hide / selectNode=false
  → updateOneKeyGetBtn()（无论是否命中）
```

**关联文件**：`FarmMapScroll.ts`、`FarmView.initOneKeyGetBtnConfig`

**陷阱**：点空白会关选中框；一键偷取按钮显隐依赖 `pickUpUI.active`（他人农场）

## 4. 地图拖拽

```
FarmMapScroll.enableMapMove == true：
  单指 TOUCH_MOVE 平移 content
  双指捏合：userZoom 1～2，最终 scale = coverScale（盖屏底值）× userZoom；本轮不算空白点击
边界：Widget 铺满 FarmPanel；视口取 max(滚动区,Canvas,可见区)；EDGE_PAD=80 内收
```

改拖拽相关查 `docs/agent/testing/farmview-bridge-regression.md` P0。

## 5. 提示组件

| 组件 | 触发 | 内容 |
|------|------|------|
| `PlantTipsComp` | 点地 gowup / 他人 gowup | 作物名、倒计时、期望收益（prop_type=2 区间） |
| `PlantCDTips` | `updatePlantCountDown` 全局最小剩余 <1h | 仅倒计时闹钟 |

施肥/升级/卖地回包会 `plantTips.hideTips()` / `plantCDTips.hideTips()`。

**陷阱**：他人农场点任意地都会亮 `pickUpUI`，但 `onPickUpCallBack` / 拖拽仅 **mature** 可发请求；一键偷取显隐看 `pickUpUI.active`（见 §6）

## 6. 一键按钮与偷取次数（他人农场）

```
updateOneKeyGetBtn()
  他人：oneKeyGetBtn = isCanPickupOtherPlayer() && !pickUpUI.active
  自己：!pickUpUI.active && !seedNode.isShowing 且存在 mature 土地 → 显示

updateStealCountUI()
  他人且一键按钮可见 → stealCountLbl = steal_left_quota（visit_bio.left_quota 回填）
```

`isCanPickupOtherPlayer`：存在 mature && can_steal==1 && 等级够。

## 改此流程时的 Grep 关键词

```
onClickLand | onMapTapBlank | showSelectOnLand | isHitLand
PlantTipsComp | PlantCDTips | updatePlantCountDown
onPickUpCallBack | pickUpUI | last_selected_land
canPickupMatureLand | FarmPickupUtil | onClickPickUp
updateOneKeyGetBtn | updateStealCountUI | isCanPickupOtherPlayer
enableMapMove | FarmMapScroll | userZoom | getAllTouches
```

## 建议手测

1. 自己农场：点空地→种子栏；点成熟→镰刀；点 growing→详情 tips
2. 他人农场：点成熟→tips+镰刀；偷后星星/状态（配合 plant-harvest）
3. 点空白：选中框/种子栏/镰刀收起；一键偷取按钮出现
4. 一键偷取按钮与 stealCountLbl 联动
5. enableMapMove 开启时拖拽不误触空白逻辑（移动阈值 >2px）
6. 双指捏合 1～2，松手不关种子栏；再拖不露底
