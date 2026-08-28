# 玩家奖励 / 基金页（FarmPlayerRewardsPanel）

> 顶栏入口打开的「虚拟池 + 点赞」页。与一次性弹窗 `RewardView`（[reward-popup.md](reward-popup.md)）不同。

## 入口

```
FarmView.onClickReward → FarmViewActions.onClickReward()
  → UIDef.FarmRewardPanel（FarmPlayerRewardsPanel）
  → onShow → FarmModel.inst.reqFarmFundPage()
```

## 协议


| 协议 | FarmModel | NetEvt | 成功 | 失败 |
|------|-----------|--------|------|------|
| `req_farm_fund_page` | `reqFarmFundPage()` | `req_farm_fund_page` | dispatch → `updateData` | **不 dispatch** |
| `req_farm_fund_page_like` | `reqFarmFundPageLike()` | `req_farm_fund_page_like` | dispatch → `updateData` | **不 dispatch** |

事件只在 **Panel.onInitEvent** 注册，不在 `FarmViewNetwork`。

## 回包字段 → UI


| 字段 | UI |
|------|-----|
| `remaining_virtual_pool_balance` | `"$" + formatThreeDotNumber(convertGoldByNumber(...))` |
| `total_like_count` | `formatNumberUnit`；若 `self_like_pending==1` 则展示值 **+1**（本地点赞尚未合入总数） |
| `liked_today==1` | 按钮 `interactable=false`，`ButtonEffect.disabledEffect=true`，呼吸灯 `stop()` |
| `liked_today!=1` | 可点；呼吸灯 `play()` |

## UI 逻辑

```
onClickLikeBtn
  → 若 isLikedToday → return
  → reqFarmFundPageLike()   // 无本地请求锁
  → 回包前仍可连点（可能重复发包）

reqFarmFundPage / reqFarmFundPageLike handler
  → updateData(args)   // 无单独 success toast
```

**关联文件**：`FarmPlayerRewardsPanel.ts`、`FarmModel.ts`（fund c2s）、`FarmViewActions.ts`

## 陷阱

- 拉页/点赞 **失败不 dispatch** → 无 refresh、无 toast，UI 保持打开时旧态或空白
- **无防连点锁**：`isLikedToday` 仅在成功回包后更新；弱网连点可多发 like
- `ButtonEffect.grayscale` 赋值在代码里被注释，灰态靠 `disabledEffect` + `interactable`
- `BreathingLightEffect`：未点赞 play、已点赞须 stop，漏 stop 会灯效与禁用态不一致
- 与 `UIDef.Reward`（RewardView）勿混淆入口

## 与 RewardView


| | FarmPlayerRewardsPanel | RewardView |
|--|------------------------|------------|
| UIDef | `FarmRewardPanel` | `Reward` |
| 用途 | 基金页 | 一次性奖励弹窗 |
| 协议 | `req_farm_fund_*` | 无 |

## 改此流程时的 Grep 关键词

```
FarmPlayerRewardsPanel | req_farm_fund_page | reqFarmFundPage
req_farm_fund_page_like | onClickReward | FarmRewardPanel | liked_today | self_like_pending
```

## 建议手测

1. 打开页：自动请求，余额/点赞数正确
2. 未点赞可点；成功后禁用 + 呼吸灯停 + 计数（含 pending +1）
3. 失败回包：无刷新、无误 toast
4. 弱网连点：观察是否重复 like（已知风险）
