# 佣金链路（FarmCommissionPanel + req_commission_*）

> 佣金为独立弹层体系，与 InvitePanel 侧栏（`req_farm_team_panel`）协议不同。改佣金/团队/提现必看本文。

## 架构概览

```
FarmView.onClickCommission()
  → CommonHelper.showUIWithWaiting(UIDef.FarmCommission)
  → FarmCommissionPanel（三 Tab 主面板）
        ├── Tab0: FarmMyCommissionNode      我的佣金 + 提现
        ├── Tab1: FarmMembersNode           团队成员列表（分页/排序/搜索）
        └── Tab2: FarmInstructionsNode      佣金比例说明

FarmMyCommissionNode.onClickCommissionDetail()
  → UIDef.FarmCommissionDetail
  → FarmCommissionDetailPanel（按月日明细列表）
```

**与 InvitePanel 的区别**：


| 功能   | 佣金体系                                 | 邀请侧栏                          |
| ---- | ------------------------------------ | ----------------------------- |
| 入口   | FarmView 佣金按钮                        | 右侧 Invite 滑出                  |
| 主面板  | `FarmCommissionPanel`                | `InvitePanel`                 |
| 团队数据 | `req_commission_team_members`（分页列表）  | `req_farm_team_panel`（前 3 预览） |
| 分享   | `FarmMyCommissionNode` → `FarmShare` | `InviteItem` → `FarmShare`    |




## 协议与事件注册表


| 协议名                           | FarmModel.req*                  | NetEvt                        | 监听 Panel                  | 用途     |
| ----------------------------- | ------------------------------- | ----------------------------- | ------------------------- | ------ |
| `req_commission_overview`     | `reqCommissionOverview()`       | `req_commission_overview`     | FarmCommissionPanel       | 我的佣金概览 |
| `req_commission_daily_list`   | `reqCommissionDailyList(month)` | `req_commission_daily_list`   | FarmCommissionDetailPanel | 按月日明细  |
| `req_commission_team_members` | `reqCommissionTeamMembers(...)` | `req_commission_team_members` | FarmCommissionPanel       | 团队成员分页 |
| `req_commission_config`       | `reqCommissionConfig()`         | `req_commission_config`       | FarmCommissionPanel       | 佣金比例配置 |
| `req_commission_withdraw`     | `reqCommissionWithdraw()`       | `req_commission_withdraw`     | FarmCommissionPanel       | 提现     |


**数据流模式**（与 FarmView 土地不同）：

```
View/Node 调 FarmModel.req*
  → FarmModel c2s Map 收包、写 farm_members_list 等
  → **多数协议成功才 dispatch NetEvt**（overview/config/team 等见各节）
  → Panel.onInitEvent 注册的 handler 刷新 UI
```

FarmCommissionPanel **不在 FarmView.onInitEvent** 注册，事件只在 Panel 自身 `onInitEvent`。

## 1. 打开主面板

```
FarmView.onClickCommission()
  → showUIWithWaiting(UIDef.FarmCommission)

FarmCommissionPanel.onShow()
  → 重置 Tab，默认 index=0
  → FarmModel.inst.reqCommissionOverview()

回包 → reqCommissionOverview handler
  → myCommissionNode.updateData(args)
```

**Model 失败**：`req_commission_overview` **不 dispatch** → Panel handler 不跑，UI 保持上次/空白。

**关联文件**：`FarmView.ts`（onClickCommission）、`FarmCommissionPanel.ts`（24–56）

**overview 主要字段**（`FarmMyCommissionNode.updateData`）：


| 字段                         | UI 展示    |
| -------------------------- | -------- |
| `total_farming_commission` | 累计农场佣金   |
| `today_all_commission`     | 今日总佣金    |
| `withdrawable_amount`      | 可提现金额    |
| `today_upgrade_preview`    | 今日升级预览   |
| `today_gamble_preview`     | 今日博弈种子预览 |
| `yesterday_all_commission` | 昨日总佣金    |
| `today_date`               | 当前查询日期   |
| `uid`                      | 用户 ID    |


金额显示：`FormatUtil.convertGoldByNumber` + `StringUtil.numberToThousand` + `oops.config.game.currency`

## 2. Tab 切换

```
onTabToggle(customData = index)
  index 0 → reqCommissionOverview()
  index 1 → teamMemberCommissionNode.reqMembersData()
  index 2 → reqCommissionConfig()
```

**Model 失败**：`req_commission_config` **不 dispatch** → 配置 Tab 无刷新。

**关联文件**：`FarmCommissionPanel.ts`（68–103）

**陷阱**：

- Toggle 未 checked 时直接 return（避免双 Toggle 互斥误触）
- Tab1 列表在 `FarmMembersNode.onLoad` 初始化（Tab 子节点 inactive 时 `start()` 不会跑）



## 3. 提现

```
FarmMyCommissionNode.onClickWithdraw()
  → withdrawable_amount <= 0 则 return
  → is_withdrawable==true 则 return（**true=请求进行中/已锁**）
  → is_withdrawable = true → FarmModel.reqCommissionWithdraw()

FarmModel c2s:
  成功 → login.setGold(data.gold) + toast farm_commission_withdraw_success
  失败/成功均 dispatch NetEvt

FarmCommissionPanel.reqCommissionWithdraw()
  → **无论成败** myCommissionNode.is_withdrawable = false
  成功 additionally → reqCommissionOverview() 刷新
```

**关联文件**：`FarmMyCommissionNode.ts`（77–86）、`FarmCommissionPanel.ts`（105–111）、`FarmModel.ts`（325–333）

**陷阱**：

- `is_withdrawable` **语义反直觉**：`true` = 已点过提现、禁止再点；Panel 回包**一律**置 `false` 解锁
- 提现按钮灰态：`Button.interactable` + `ButtonEffect.grayscale` 依赖 `withdrawable_amount > 0`



## 4. 佣金日明细（二级面板）

```
FarmMyCommissionNode.onClickCommissionDetail()
  → showUI(FarmCommissionDetail, { month: today_date })

FarmCommissionDetailPanel.onShow(args)
  → today_date = args.month 截成 YYYY-MM
  → reqCommissionDailyList(today_date)

回包 → listView.initDatas(args.items)
  → totalAmount = month_total
  → noData 显隐
```

**列表项** `FarmCommissionDetailListItem`：

- `reclamation_amount + upgrade_amount` → 升级土地佣金
- `gamble_sow_amount` → 种植（博弈种子）佣金
- `status`：`settled` / 待结算（多语言 `farm_commission_settled` / `farm_commission_pending`）

**选日期**：

- `SelectDateView` + `EarnMoneySelectDateViewType.YM`（年月）
- 确认后重新 `reqCommissionDailyList`

**关联文件**：`FarmCommissionDetailPanel.ts`、`FarmCommissionDetailListItem.ts`、`DateDefines.ts`

## 5. 团队成员 Tab（分页/排序/搜索）



### 请求参数（`FarmModel.reqCommissionTeamMembers`）


| 参数           | 来源                                             | 说明                                 |
| ------------ | ---------------------------------------------- | ---------------------------------- |
| `idx`        | 默认 0；上拉 = **上次回包** `cur_page_farm_members.idx` | **游标偏移**，非页码 1/2/3                 |
| `page_size`  | 固定 30                                          | sproto 最大 30                       |
| `member_uid` | 搜索框 trim + `parseInt`                          | 空串 → **null**（不传无效 UID）；非数字 → null |
| `query_date` | `YYYY-MM-DD` 或 null                            | 选日期 Tab                            |
| `sort_field` | 0 佣金 / 1 加入时间                                  | `SortType`                         |
| `sort_order` | 0 DESC / 1 ASC                                 | `SortOrder`                        |


```
reqMembersData(idx=0)  // 首屏/换排序/换日期/搜索
  → farm_members_isFirstReq = (idx==0)  // Model 内
  → is_req_data = true

FarmModel c2s 成功:
  idx==0（isFirstReq）→ farm_members_list = items（覆盖）
  idx>0             → concat 追加
  cur_page_farm_members = { idx, page_size, has_more, ... }

FarmModel c2s 失败:
  farm_members_list = []，cur_page_farm_members = null

FarmCommissionPanel.reqCommissionTeamMembers
  → is_req_data = false
  → teamMemberCommissionNode.updateData()  // initDatas 全量刷新
```



### 上拉加载

```
onMembersPullUp()
  → is_req_data 或 has_more==0 → return
  → reqMembersData(cur_page_farm_members.idx)   // 用服务端返回的下一游标
```



### 排序逻辑

```
onClickSortCommission / onClickSortTime
  切换维度 → 默认 Desc + 换图标（icon_paixu / icons_jiangxu / icons_shenxu）
  同维度再点 → Desc ↔ Asc
  → reqMembersData(0)   // 排序变更总是从游标 0 重拉
```



### 首屏拉取（Tab1）

```
FarmMembersNode.onLoad（面板实例化时，不要求 Tab1 active）
  → ListView / 日期 / 排序图标
  → is_initialized = true

FarmCommissionPanel.onTabToggle → index==1
  → contentNodeList[1].active = true
  → reqMembersData(0)    // 依赖 onLoad 已完成，无需 scheduleOnce
```

**陷阱**：若把初始化放在 `start()`，首次切 Tab 时 `onTabToggle` 同帧调用 `reqMembersData` 会因 `is_initialized==false` 不发请求。

**关联文件**：`FarmMembersNode.ts`、`FarmCommissionPanel.ts`（58–61, 68–103）、`FarmModel.ts`（251–264, 735–746）

### 边界用例（手测 / 改 bug）


| 场景            | 预期               | 常见 bug                            |
| ------------- | ---------------- | --------------------------------- |
| 首屏无成员         | `noDataNode` 显示  | 失败回包清空列表也应 noData                 |
| 上拉 has_more=0 | pullUp 不发请求      | 误用页码+1 导致重复/空页                    |
| 搜索无结果 / 清空搜索  | 列表空或全量；noData    | 曾发 NaN member_uid（已修：空/非法 → null） |
| 换日期/排序        | 从 idx=0 覆盖列表     | 未重置游标导致新旧数据混杂                     |
| 请求中快速 pullUp  | `is_req_data` 挡住 | Panel 关闭时回包仍可能写 Model             |
| 失败回包          | 列表清空             | 仅 toast 无 UI 时需查 Panel handler    |




## 6. 佣金说明 Tab

```
Tab index 2 → reqCommissionConfig()

回包 → instructionsNode.updateData(args)
  按 action_type 填 Label：
    reclamation  → 普通地开垦比例
    upgrade    → 各色土地升级比例（LandTypeCfg 1–7）
    gamble_sow → 博弈种子比例（SeedCfg 2001–2006）
```

公式：`配置价格/score * item.rate_bp / 10000`

**关联文件**：`FarmInstructionsNode.ts`

## 7. 分享与客服

分享细节见 [farm-share.md](farm-share.md)。


| 操作  | 位置                                            | 行为                                                   |
| --- | --------------------------------------------- | ---------------------------------------------------- |
| 分享  | `FarmMyCommissionNode.onClickShare`           | `UIDef.FarmShare`                                    |
| 客服  | `FarmMyCommissionNode.onClickCustomerService` | `ShareModel.getCustomerServiceConfig().redirect_url`；**redirect_url 为空时无 toast/无反馈** |

**FarmMyCommissionNode 头像/昵称**：
- `start()`：静态设 `nameLabel` + 自己头像（`oops.login.user_info`）
- `updateData(data)`：仅更新佣金数值与提现按钮，**不刷新头像/昵称**




## 文件清单


| 文件                                | 职责                                        |
| --------------------------------- | ----------------------------------------- |
| `FarmView.ts`                     | `onClickCommission` 入口                    |
| `FarmCommissionPanel.ts`          | 三 Tab 容器 + 4 个 NetEvt handler             |
| `FarmMyCommissionNode.ts`         | 概览 UI、提现、跳明细                              |
| `FarmMembersNode.ts`              | 成员列表、分页、排序、搜索                             |
| `FarmInstructionsNode.ts`         | 佣金比例说明                                    |
| `FarmCommissionDetailPanel.ts`    | 日明细二级面板                                   |
| `FarmCommissionDetailListItem.ts` | 日明细列表项                                    |
| `FarmMemberListItem.ts`           | 成员列表项                                     |
| `SelectDateView.ts`               | 日期选择器（YM / YMD）                           |
| `DateDefines.ts`                  | 日期格式、`getCurrentDateFormatted`            |
| `FarmModel.ts`                    | req* + c2s 分页逻辑                           |
| `UIDef.ts`                        | `FarmCommission` / `FarmCommissionDetail` |




## 改此链路时的 Grep 关键词

```
req_commission_overview | reqCommissionOverview
req_commission_daily_list | reqCommissionDailyList
req_commission_team_members | reqCommissionTeamMembers
req_commission_config | reqCommissionConfig
req_commission_withdraw | reqCommissionWithdraw
FarmCommissionPanel | FarmCommissionDetail
farm_members_list | cur_page_farm_members
onClickCommission
```



## 已知陷阱

1. **佣金 vs 邀请**：团队预览走 `req_farm_team_panel`，成员详单走 `req_commission_team_members`，勿混用协议
2. **金额单位**：显示前普遍 `FormatUtil.convertGoldByNumber`（原始值可能是分）
3. **日期格式**：明细 Panel 用 `YYYY-MM`；成员 Tab 用 `YYYY-MM-DD`；传参注意 split 逻辑
4. **事件监听范围**：佣金 NetEvt 只在对应 Panel 注册，改 handler 不必查 FarmView.onInitEvent
5. **提现防连点**：`is_withdrawable` **true=锁定**；Panel 回包无论成败都置 false
6. **Tab1 初始化**：`onLoad` 完成 ListView；**拉取**仅在 `onTabToggle(1)` → `reqMembersData(0)`
7. **分页 idx 是游标**：上拉传 `cur_page_farm_members.idx`，不是 page+1
8. **搜索**：空串/非法数字 → `member_uid=null`（勿发 NaN）



## 建议测试

1. 打开佣金面板 → Tab0 数据加载、金额格式正确
2. 可提现 > 0 时提现 → 金币更新 + overview 刷新 + 按钮变灰
3. Tab1：**首次**切成员 Tab 即有 `req_commission_team_members`；上拉分页、排序、UID 搜索、换日期
4. Tab2 说明 → 各土地/种子比例显示
5. 佣金明细 → 换月份、空列表 noData、 settled/pending 样式
6. 分享/客服按钮正常跳转

