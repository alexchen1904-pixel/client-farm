# 种子商店与种子栏（FarmSeedShopView / SeedNode）

> 本链路是 **查种子信息 + 底部种子栏选种 + 拖拽播种扣金币**，**没有**独立的「购买种子进背包」协议。`BuySeedView` 仅为**种子详情/简介**弹层。

## 架构

```
FarmView.onClickWarehouse（prefab）
  → FarmViewActions.onClickWarehouse()
  → UIDef.FarmSeedShop（FarmSeedShopView）

FarmSeedShopView
  → oops.config.seed_config（filter can_buy == 1）
  → SimpleListView + FarmSeedShopItem

FarmSeedShopItem.onClickBuy
  → UIDef.BuySeed（BuySeedView，只展示 price/成熟时间/收益文案）

FarmView 底部 SeedNode / SeedItem
  → 拖拽到 FarmLand → FarmViewDrag.tryReqFarmSow
  → reqFarmSow 时服务端扣金币（非商店内购买）
```

## 1. 种子商店列表

```
FarmSeedShopView.onShow
  → seed_config.filter(item => item.can_buy == 1)
  → SimpleListView.updateListData

FarmSeedShopItem.onUpdateData
  → prop_type == 1：普通种子，显示固定期望收益
  → prop_type == 2：膨胀/幸运类，iconLuckNode 显示，收益区间 0 ~ price*200
  → need_land → 贴图 farm_sellland{need_land}（所需土地等级）
```

**配置来源**：`oops.config.seed_config`（`SeedConfig`）

**关联文件**：`FarmSeedShopView.ts`、`FarmSeedShopItem.ts`

## 2. 种子详情（BuySeedView）

```
onShow(data)  // data 为 seed_config 单条
  → 名称 farm_prop_{id}、描述 farm_prop_des_{id}
  → 贴图 texture/farmSeed/farm_seed_{id}
  → price / maturation_cycle / exp / 期望收益（逻辑同 ShopItem）
```

**注意**：面板**无**购买按钮协议；关闭后回到商店列表。

**关联文件**：`BuySeedView.ts`

## 3. 实际「买种/播种」——底部种子栏

```
FarmView.generateLandTypeToSeedList()（onShow / push 后重建）
  → 每块 land level 对应可播 seed_id 列表
  → 条件：can_buy && enabled && need_land<=land.id
  → show_inflate_seed==0 时排除 prop_type==1（膨胀种子）

FarmViewDrag.initOnShow → SeedNode.init(landTypeToSeedList, dragHandlers)

SeedNode
  → seed_type Tab（Toggle1/2）；show_inflate_seed==0 时隐藏 Toggle1 强制 type=2
  → updateListByLandLevel 按 prop_type 过滤
  → selectNode 可拖拽播种（dispatchSelectDrag → 同一套 FarmViewDrag）
  → isShowing 与一键收割按钮互斥

FarmViewDrag.tryReqFarmSow
  → 用 getLandTypeToSeedDic()[level] 校验（非仅 need_land）
  → 金币/低等级确认/req_seed_map — 见 plant-harvest.md
```

播种回包与成熟收割见 `plant-harvest.md`。

**关联文件**：`SeedNode.ts`、`SeedItem.ts`、`FarmViewDrag.ts`、`FarmView.ts`（选种过滤）

## 4. 种子可见性推送

```
push_farm_seed_visibility（FarmModel s2c）
  → user_info.show_inflate_seed
  → user_info.can_sell_land（卖地权限，见 sell-land.md）

FarmViewNetwork.S2CFarmSeedVisibility
  → refreshSeedVisibilityAfterPush()
```

**陷阱**：

- 商店列表仅 filter `can_buy==1`（**不过滤 enabled**）；底部栏过滤更严
- 重连后 `refreshSeedPanelAfterReconnect` 可能强制 `seedNode.show`（见 reconnect-visit.md）

## 5. 与任务/奖励

- 任务奖励种子：`FarmTaskListItem` 等，非本商店链路
- 背包种子数量：`oops.bag`（化肥 3001 等），种子播完由 `reqFarmSow` 回包侧 decGold/decProp

## 改此流程时的 Grep 关键词

```
FarmSeedShop | BuySeed | onClickWarehouse
seed_config | can_buy | prop_type | need_land
generateLandTypeToSeedList | landTypeToSeedDic | landTypeToSeedList
SeedNode | selectNode | isShowing | seed_type
show_inflate_seed | push_farm_seed_visibility | refreshSeedVisibilityAfterPush
farm_buy_seed_gold_insufficient_recharge
```

## 建议手测

1. 仓库按钮打开商店，仅 `can_buy=1` 种子出现
2. 点列表项 → BuySeed 详情数值与配置一致
3. 底部种子栏：土地等级不足的种子不可选/不可拖
4. 金币不足拖拽播种 → 充值引导，不发 sow
5. 膨胀种子：`show_inflate_seed` 开关前后栏位变化
6. 幸运种子（prop_type=2）收益区间展示正确

