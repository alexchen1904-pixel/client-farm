# 奖励弹窗（RewardView）

> 通用「获得奖励」浮层：金币和/或道具图标。非基金页（见 [player-rewards.md](player-rewards.md)）。

## 入口


| 来源 | 调用 |
| ---- | ---- |
| 登录加币等 | `CommonHelper.showReward(gold, callback)` → `UIDef.Reward`（仅当 `gold > 0` 才写入 `data.gold`） |
| 任务领取 | `FarmTaskPanel.reqGetPromotionTaskReward` → `showUI(Reward, args)`（**仅 ShareModel 成功才 dispatch**） |
| 直接 showUI | 任意处 `oops.ui.showUI(UIDef.Reward, { gold?, reward?, callback? })` |


**关联文件**：`RewardView.ts`、`CommonHelper.ts`（`showReward`）、`FarmTaskPanel.ts`、`LoginModel.ts`（登录加币）

> **已删除 API**：文档/旧陷阱里的 `CommonHelper.showRewards(props)` **代码中已不存在**。展示道具请传 `args.reward`（数组），勿再搜/调用 `showRewards`。

## args 契约


| 字段 | 类型 | 行为 |
| ---- | ---- | ---- |
| `gold` | number | `!= null && > 0` 才显示金币区；`FormatUtil.convertGold` |
| `reward` | array | 只用 **`reward[0]`**；多道具其余忽略 |
| `reward[0].prop_kind` | 1/2/3 | 1 种子贴图 · 2 土地卷 · 3 化肥 |
| `reward[0].id` | number | `prop_kind==1` 时拼 `farm_seed_{id}` |
| `reward[0].quantity` | number | 道具数量文案 |
| `callback` | Function | `onDispose` 时调用一次 |
| 其它字段 | any | 任务整包透传时忽略 |

## 展示规则

```
RewardView.onShow(args)
  → playEffect(level_up)
  → gold / farmSeedNode 先 active=false
  → args.gold > 0 → 显示金币区
  → args.reward?.[0] → 显示道具区（按 prop_kind 换图）
  → 存 args.callback
onDispose → 若有 callback 则执行
```

**注意**：

- 任务传服务端整包：有效字段仍是 `gold` / `reward[0]` /（可选）`callback`
- **`gold == 0` 或未传**：金币区隐藏（可仅道具）
- 无 `reward[0]` 且无正 `gold`：空壳弹窗（仅音效）
- 任务领取：`ShareModel` 失败不 dispatch → **不弹** RewardView
- `FarmTaskPanel` handler **不校验 error_code**（约定仅成功包到达）
- `onInitEvent` 为空：无 NetEvt，纯展示 Panel

## 与任务 / 基金页

| | RewardView | FarmPlayerRewardsPanel |
|--|------------|-------------------------|
| UIDef | `Reward` | `FarmRewardPanel` |
| 协议 | 无 | `req_farm_fund_*` |
| 生命周期 | 一次性弹窗 + dispose callback | 常驻页 |

任务链路详见 [task-system.md](task-system.md)；基金页见 [player-rewards.md](player-rewards.md)。

## 改此流程时的 Grep 关键词

```
RewardView | UIDef.Reward | showReward
prop_kind | FarmTaskPanel.*Reward | reqGetPromotionTaskReward
```

## 建议手测

1. 任务领取：金币 + 道具图标、数量正确
2. `showReward(正金币)` / 仅 `reward[0]` / 组合
3. 关闭后 callback 执行（若有）
4. 任务失败回包：不弹窗
