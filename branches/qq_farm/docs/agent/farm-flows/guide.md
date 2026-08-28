# 新手引导流程

> 引导由 **FarmGuideView（假数据演示）** + **GuideView（遮罩/手指/步骤）** 双面板协作。改引导必同时检查两者与 InterEvt 事件链。

## 卡在某步怎么报 / 怎么查

**给 Agent 一句话模板**：

```text
引导卡在 id=4，拖种子无反应
@docs/agent/farm-flows/guide.md
```

必须带 **GuideConfig.id（1–11）**。不知道 id 时：看遮罩文案 key（`guide_content_N` 大致对应步骤）或日志里 `GuideView` 的 `guide_config.id`。

| 卡在 id | 玩家现象 | 应先查 |
|---------|----------|--------|
| **1** | 首屏文案点不动 | `GuideView` type=0、`btnNext2`；`guide_content_1` 语言包 |
| **2** | 点不开垦区 | `guideName=guide2` 节点是否存在；`guideList[2]` → `open_land` → `FarmGuideView.onOpenLand` |
| **3** | 种子栏不出现 | `click_land_1` → `onClickLand1`；`seedNode` active |
| **4** | **拖种子无反应 / 不跳步** | type=4 **BlockInput 须关**；`SeedItem` 触控区；是否 dispatch `sow_seed_success`；`isSow` 是否已为 true |
| **5** | 一直等成熟 / 误点无反应 | **`next=0` 且不在 guideList 时 btnNext 隐藏**；误点遮罩 **不会 close**（`onClickNext` 直接 return）；等 3.3s `plant_mature`；`scheduleOnce` 是否被 kill |
| **6** | 镰刀区不出 | `click_land_2` → `pickNode`；土地须已 mature |
| **7** | **拖镰刀无反应** | type=4 BlockInput；`guideVisitOtherFarm` 须为 false；成熟态 `clearLandAfterOwnHarvest` |
| **8** | 排行榜不滑出 | `click_land_3`；`UIDef.FarmRank` 是否已 show；`tryOpenPanel(true)` |
| **9** | 拜访态不对 | `click_rank_player`；`restoreFirstLandStealable`；`is_my_farm=false` |
| **10** | 一键偷取 / 遮罩后无回家 | 遮罩路径靠 `next:11`；按钮路径靠 `onClickOneKeyGet` → `guide_steal_success` |
| **11** | 点回家不结束 | `guideName=HomeBtn`；`guideList[11]` → `farm_guide_closed` → `FarmViewNetwork.handleFarmGuideClosed` |

**调试 grep**：`getGuideConfig(`、`guideList`、`InterEvt.` + 上表事件名。

---

```
FarmView.checkGuide()
  isGuideStep(1) → showUI(UIDef.FarmGuide)   // FarmGuideView
                        └── onCreated → showUI(UIDef.Guide, 1)  // GuideView

GuideView：读 GuideConfig，显示遮罩/箭头/文案
FarmGuideView：本地假 land_info，不请求真实协议
```

**关键区别**：
- `FarmGuideView` = 可操作的假农场（本地 state 变化）
- `GuideView` = 纯 UI 引导层（BlockInputEvents 控制能否点透）
- 引导 `onShow` 会隐藏同层 `FarmPanel`，避免双背景错位露底；关闭后 `onDestroy` 恢复
- 新 `farm_bg` 更矮：`fitGuideBgCover` 按 Canvas 高下移/放大 `bg`，避免「底偏上」
- **id=9 / guide7**：高亮对准 `FarmRankView.getGuideTargetNode()`（引导假 item），不再死绑静态 `guide7`；遮罩尺寸乘 `worldScale`

## GuideConfig 逐步对照表（`guide_config.json`）

配置源：`assets/GameFrame/Json/Config/guide_config.json`（11 步，id 1–11）。  
`GuideView.onCreated` 从 **id=1** 起步；`guideList` 仅含 **2、3、6、8、9、10、11**（点「下一步/遮罩」时 dispatch InterEvt）。

| id | type | guideName | next | 玩家操作 / 推进 | guideList InterEvt | 事件自动跳步 |
|----|------|-----------|------|-----------------|-------------------|--------------|
| 1 | 0 全屏文案 | — | 2 | 点「下一步」 | — | — |
| 2 | 3 点遮罩 | guide2 | 3 | 点遮罩区 | `open_land` | — |
| 3 | 2 点遮罩 | guide3 | 4 | 点遮罩区 | `click_land_1` | — |
| 4 | **4 拖拽演示** | guide4→guide2 | **0** | **拖种子到地**（BlockInput 关闭） | — | `sow_seed_success` → **id 5** |
| 5 | 2 点遮罩 | guide2 | **0** | 等待成熟文案 | — | `plant_mature`（**3.3s**）→ **id 6** |
| 6 | 2 | guide3 | 7 | 点遮罩 | `click_land_2` | — |
| 7 | **4 拖拽** | guide5 | 8 | 拖镰刀收割 | — | `pick_up_success` → **id 8**（跳过点 next） |
| 8 | 3 | guide6 | 9 | 点遮罩 | `click_land_3` | — |
| 9 | 2 | guide7 | 10 | 点遮罩 | `click_rank_player` | — |
| 10 | 2 | OneClickClaim | 11 | 点遮罩 **或** 点一键按钮 | `click_land_steal` | `guide_steal_success` → **id 11**（仅 `onClickOneKeyGet` 路径） |
| 11 | 2 | HomeBtn | 0 | 点遮罩结束 | `go_to_my_farm` + 关双 Panel + `reqSetGuide(1)` | — |

**step 10 遮罩定位**：`GuideView.setRectPosition` 在 **FarmGuide** Panel 内 `ViewUtil.findNodeByName(guideName)` → config **`OneClickClaim`** 节点 worldPosition 对齐 mask。

**FarmGuideView 假金币**：`initGuideFlyConfig` 缓存 `savedUserGold` 并将 `user_info.gold=0`；收割/偷取用本地 `pick_info.add_gold`，`InterEvt.update_gold` 累加 `guideGold` 刷新顶栏（非真实协议）。

**`resetSeedDrag`**：`InterEvt.sow_seed_success` 时 FarmGuideView 监听，重置引导内种子拖拽状态（与 GuideView 跳步并行）。

**type 含义（代码）**：0 全屏 mainNode；2/3 遮罩+手指（3 用 mask 当点击区）；4 手指 tween 演示拖拽（**关闭 BlockInputEvents**）。

**未进 guideList 的 id**：1、4、5、7 — 靠 `next` 链或 `onSowSeedSuccess` / `onPlantMature` / `onPickUpSuccess` / `onGuideStealSuccess` 跳步。

## 引导步骤与 InterEvt 映射

`GuideView.ts` 中 `guideList`（`onClickNext` 时 dispatch）：

| GuideConfig.id | InterEvt | FarmGuideView 响应 |
|----------------|----------|-------------------|
| 2 | `open_land` | `onOpenLand` — 显示第二块地开垦 UI |
| 3 | `click_land_1` | `onClickLand1` — 显示选中框 + 种子区 |
| 6 | `click_land_2` | `onClickLand2` — 显示选中框 + 镰刀区 |
| 8 | `click_land_3` | `onOpenRankPanel` — 滑出 FarmRank |
| 9 | `click_rank_player` | `onClickRankPlayerInGuide` — 模拟拜访他人 |
| 10 | `click_land_steal` | `onClickLandSteal` — **仅** `performGuideOneKeySteal()`（**不** dispatch `guide_steal_success`） |
| 11 | `go_to_my_farm` + 关闭引导 | GuideView 内：hide Guide/FarmGuide，`farm_guide_closed`，`reqSetGuide(1)` |

**GuideView 监听的成功事件**（用户完成操作后自动跳步）：

| InterEvt | 触发来源 | GuideView 跳转 |
|----------|----------|----------------|
| `sow_seed_success` | FarmGuideView 播种成功 | → **立即** config id 5；停 hand tween、恢复 blockInput（**无 0.9s 延迟**） |
| `plant_mature` | FarmGuideView **3.3s** 后本地成熟 | → config id 6 |
| `pick_up_success` | FarmGuideView 收割后 `showUI(FarmRank)` 回调里 dispatch | → config id 8 |
| `guide_steal_success` | FarmGuideView **`onClickOneKeyGet`**（非 step10 遮罩路径） | → config id 11 |

**step 10 双路径**：点遮罩 `onClickNext` 靠 config `next:11` 进 HomeBtn；点 `OneClickClaim` 走 `guide_steal_success` 同样到 id 11。

## FarmGuideView 流程详解

### 阶段 1：开垦 + 播种

```
InterEvt.open_land → onOpenLand
  换第一块地贴图，定位 openNode 到第二块地

InterEvt.click_land_1 → onClickLand1
  selectNode + seedNode 显示

用户拖拽种子到第一块地（onSeedTouchMove）
  → 本地改 land_info.begin_time/end_time
  → dispatch sow_seed_success
  → 3.3s 后 state=mature，dispatch plant_mature
```

常量：`GUIDE_SEED_ID = 1048`（小麦）

### 阶段 2：收割

```
InterEvt.click_land_2 → onClickLand2
  pickNode + 镰刀区显示

镰刀拖到成熟土地 → clearLandAfterOwnHarvest
  → dispatch pick_up_success
  → onAfterPickUp: 隐藏种子/镰刀，showUI(FarmRank)
```

### 阶段 3：排行榜 + 拜访 + 偷取

```
InterEvt.click_land_3 → onOpenRankPanel
  FarmRankView.tryOpenPanel(true)  // 引导模式

InterEvt.click_rank_player → onClickRankPlayerInGuide
  FarmRank 收起，restoreFirstLandStealable()
  → FarmModel.inst.is_my_farm = false（仅引导内）
  → 第一块地 can_steal=1

InterEvt.click_land_steal → onClickLandSteal
  performGuideOneKeySteal()（**不** dispatch guide_steal_success）

onClickOneKeyGet（用户点 prefab 一键按钮）
  performGuideOneKeySteal() + dispatch guide_steal_success

onAfterStealShowHomeBtn → homeBtn 显示
```

### 阶段 4：结束

```
GuideView guideList[11]:
  dispatch go_to_my_farm
  hideUI(Guide) + hideUI(FarmGuide)
  dispatch farm_guide_closed
  login.reqSetGuide(1)

FarmViewNetwork.handleFarmGuideClosed:
  FarmModel.setGoldPos(resolveGoldFlyTarget())
  topCurrency.refreshMyInfo()
  host.enterMyFarm()      // FarmGuide 销毁后刷新真实 my_lands / updateFarmUI
  scheduleFarmExtraUI()   // 开始加载 Invite/Rank/BroadCast
```

## 引导与真实 FarmView 的衔接

|  Concern | 引导期 | 引导结束后 |
|----------|--------|------------|
| FarmView.onShow | `hideActionButtonsImmediately()` 隐藏操作区（btnList/seedNode/一键/开垦等），**不**预刷 `my_lands`；`checkGuide()` 叠 FarmGuide | 老号：`checkGuide` else → `enterMyFarm()` |
| 金币显示 | FarmGuideView 用本地 guideGold，savedUserGold 缓存 | FarmView topCurrency 读真实 user_info |
| goldPos | FarmGuideView.initGuideFlyConfig → setGoldPos | handleFarmGuideClosed 重新 setGoldPos |
| is_my_farm | 引导偷取阶段临时 false | onDestroy 恢复 true；`farm_guide_closed` 后 `enterMyFarm()` 设 true |
| 侧栏 UI | `isGuideStep(1)` 时不 `enterMyFarm` / 不 scheduleFarmExtraUI | `farm_guide_closed` → `enterMyFarm()` + scheduleFarmExtraUI |

**checkGuide 条件**：仅 `oops.login.isGuideStep(1)` 打开 `UIDef.FarmGuide`；其他步骤直接 schedule 侧栏。

**FarmGuideView.onDestroy**：
- 还原 `oops.login.user_info.gold = savedUserGold`
- 若 `guideVisitOtherFarm`，恢复 `FarmModel.inst.is_my_farm = true`

## GuideConfig 字段（配置表驱动）

| 字段 | 含义 |
|------|------|
| `type` | 0=全屏文案；2/3=点击遮罩区；4=手指动画拖拽演示 |
| `name` | 目标面板 UIDef 名（如 FarmGuide） |
| `guideName` | 面板内节点名（ViewUtil.findNodeByName） |
| `next` | 下一步 config id |
| `direction` | 箭头朝向 1上 2下 0无 |

改引导文案/步骤：**先改配置表**，再确认 `guideList` 与 FarmGuideView 的 InterEvt handler 仍匹配。

## 关联文件清单

| 文件 | 职责 |
|------|------|
| `FarmView.ts` | checkGuide、hideActionButtonsImmediately、enterMyFarm |
| `FarmViewNetwork.ts` | handleFarmGuideClosed（引导结束 enterMyFarm + scheduleFarmExtraUI） |
| `FarmGuideView.ts` | 假农场交互、dispatch 成功事件 |
| `GuideView.ts` | 遮罩 UI、guideList、监听成功事件跳步 |
| `GuideConfig.ts` + 配置 JSON | 步骤 id/type/guideName |
| `FarmRankView.ts` | tryOpenPanel(is_guide) |
| `EventMessage.ts` | InterEvt 枚举 |

## 已知陷阱

1. **BlockInputEvents**：type=4 时关闭拦截，允许拖种子/镰刀；改 type 易卡死点击
2. **id 5 `next=0`**：不在 `guideList` 时 **btnNext 隐藏**；若遮罩仍可点，`onClickNext` 在 `next=0 && !guideList.has(id)` 时 **return 不 close**（应等 `plant_mature` 自动跳 id 6）
3. **FarmModel.is_my_farm 在引导中被改写**：`restoreFirstLandStealable` 设 false；`onDestroy` 须恢复 true
4. **真实协议不请求**：FarmGuideView 不走 `FarmModel.req*`
5. **FarmRank 引导**：`tryOpenPanel(true)` 不拉协议；`onAfterPickUp` 会 `showUI(FarmRank)` 再 dispatch `pick_up_success`
6. **改 InterEvt 字符串**：GuideView.guideList + FarmGuideView.onInitEvent + 配置表三处联动
7. **引导内 FarmRank**：与真实农场 `scheduleFarmExtraUI` 并行加载的 Rank 可能共用同一 `UIDef.FarmRank` 实例

## Grep 关键词

```
FarmGuide | UIDef.Guide | checkGuide | farm_guide_closed
GuideView | guideList | getGuideConfig
sow_seed_success | plant_mature | pick_up_success | guide_steal_success
open_land | click_land_ | click_rank_player | click_land_steal
```

## 建议测试

1. 新号首进：FarmGuide 异步加载前操作按钮已隐藏；FarmGuide + Guide 遮罩正常，无法误触真实网络
2. 完整走通：开垦→播种→等 3s 成熟→收割→排行→拜访→偷取→回家
3. 引导结束：FarmView 侧栏延迟加载，金币显示恢复真实值
4. 引导中途杀进程：重进不应卡死（isGuideStep 状态）
