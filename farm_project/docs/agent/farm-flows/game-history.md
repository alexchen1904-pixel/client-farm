# 金币流水 / 游戏历史（GameHistoryView + FlowModel）

> 「历史记录」按钮打开的收支明细，按日筛选 + 收入/支出类型 + 分页。

## 入口

```
FarmView.onClickHistory → FarmViewActions.onClickHistory()
  → UIDef.GameHistory（GameHistoryView）
```

## 数据层（FlowModel，非 FarmModel）

```
GameHistoryView.reqMoneyFlow(idx=0)
  → FlowModel.reqMoneyFlow(gold, idx, change_type, to_timestamp)
  → 协议 req_money_flow

FlowModel c2s
  成功 → 合并 flows 分页 → dispatch NetEvt.req_money_flow
  失败 → dispatch NetEvt.req_money_flow_failed
```

**关联文件**：`GameFrame/Models/FlowModel.ts`

## 面板逻辑

```
onShow
  → 默认日期今天（DateDefines.getCurrentDateFormatted）
  → curSelectType: 0全部 / 1收入 / 2支出
  → to = 选中日 23:59:59 时间戳（FormatUtil.getDayEndTimestamp）
  → reqMoneyFlow() + 打开动画（panel_show_1 ~0.26s）结束后再刷新首屏列表（防抢帧）

onInitEvent
  → req_money_flow / req_money_flow_failed

ListView pullUp → 下一页（HasMore==1 且 !is_req_data）

onClickDate → **每次** `oops.res.load("ui/SelectDateView")` 动态实例化并挂到 Panel 下（无缓存/销毁旧节点说明）
  → setScrollType(YMD, curSelectDate) + setConfirmFun
  → 确认后改 curSelectDate / to 时间戳 / selectDateLabel → reqMoneyFlow()

onClickSelectType → SelectType.show()
  → onSelectType 回调：改 curSelectType + hide selectType + showWaiting + reqMoneyFlow

SelectType.onCloseCustom（取消自定义日期时）
  → isRefreshData=false → 恢复 dateGroup.selectedIndex=currentIndex → 不触发 onSelectType
```

**关联文件**：`GameHistoryView.ts`、`SelectDateView.ts`、`SelectType.ts`、`HistoryItem.ts`

**陷阱**：
- **`HistoryItem` 无 default 分支**：未知 `template_key` 只显示时间、无正文
- 首屏回包若在动画结束前到达，缓存在 `_pendingListRefresh`，动画结束再 `initDatas`
- 失败走 `req_money_flow_failed`，可能空列表 + emptyTips
- **打开动画双路径**：`Animation.EventType.FINISHED` 与 `scheduleOnce(0.26s)` 兜底并行注册，先到先执行 `onShowAnimEnd`
- **`applyListRefreshFailed`**：`emptyTips` 依赖 `cur_page_money_flows.flows.length`，与「完全无数据」边界需区分
- `SelectDateView` 每次点击日期都 load 新实例，频繁切换日期可能堆积节点（若未 destroy）

## HistoryItem 模板 key

| template_key | 含义 |
|--------------|------|
| `farm.flow.steal_income` | 偷取收入 |
| `farm.flow.stolen_loss` | 被偷 |
| `farm.flow.sow` | 播种支出 |
| `farm.flow.open_land` / `upgrade_land` | 开垦/升级 |
| `farm.flow.sell_all_land` | 卖地 |
| `farm.flow.harvest` | 收割 |
| `farm.flow.recharge_income` | 充值 |
| `farm.flow.commission_withdraw` | 佣金提现 |

新增流水类型须同时改 **HistoryItem** + 语言包 `farm_History_*`。

## 改此流程时的 Grep 关键词

```
GameHistoryView | FlowModel | reqMoneyFlow | req_money_flow
HistoryItem | template_key | SelectDateView | SelectType
onClickHistory | UIDef.GameHistory
```

## 建议手测

1. 打开历史：当天有数据列表，无数据 emptyTips
2. 切换日期/类型重新拉取
3. 上拉加载更多
4. 卖地/偷取/播种后对应 template 文案与颜色（正负金币）
