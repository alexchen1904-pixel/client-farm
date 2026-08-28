# 排行榜与关注（FarmRankView + req_get_farm_rank）

> 右侧滑出侧栏：社区排行榜 + 关注列表。与拜访他人农场、任务偷取、新手引导强耦合。

## 架构概览

```
FarmViewSideUI.showFarmExtraUI()
  → showUI(UIDef.FarmRank)  // 延迟加载，HUD 层

FarmRankView（右侧滑出 panelRoot）
  ├── Tab0 CommunityNode   社区排行榜 → SimpleListView + FarmRankItem
  └── Tab1 FollowNode      我的关注   → ListView + FarmFocusItem

FarmModel
  ├── rank_list / rank_total_num
  ├── follow_list / cur_page_follow_list
  └── reqFarmRank / reqFollowList / reqUserFollow / reqUserFollowBatch
```

**入口**：


| 来源         | 行为                                                                 |
| ---------- | ------------------------------------------------------------------ |
| 首屏延迟加载     | `FarmViewSideUI.showFarmExtraUI`（经 `FarmView.scheduleFarmExtraUI`） |
| 任务 `steal` | `FarmView.tryOpenRankPanel()`（内部 `ensureFarmExtraUI` → `FarmRankView.tryOpenPanel()`） |
| 新手引导       | `FarmGuideView` → `tryOpenPanel(true)`                             |
| 用户点 outBtn | `onClickOut()` 滑出                                                  |


## 协议与事件（FarmRankView.onInitEvent）


| 协议                      | FarmModel.req*                | NetEvt                  | Handler            | 作用                      |
| ----------------------- | ----------------------------- | ----------------------- | ------------------ | ----------------------- |
| `req_get_farm_rank`     | `reqFarmRank(page, refresh?)` | `req_get_farm_rank`     | C2SFarmRank        | 刷新排行榜列表                 |
| `req_user_follow`       | `reqUserFollow(id, type)`     | `req_user_follow`       | C2SUserFollow      | 单条关注/取关后刷新 rank 列表 UI   |
| `req_follow_list`       | `reqFollowList()`             | `req_follow_list`       | C2SFollowList      | 关注列表分页                  |
| `req_user_follow_batch` | `reqUserFollowBatch(type)`    | `req_user_follow_batch` | C2SUserFollowBatch | 批量同步关注 Tab 本地改动         |
| `req_farm_user_info`    | `reqFarmUserInfo(id)`         | `req_farm_user_info`    | C2SVistUserInfo    | 拜访成功 → 收起侧栏             |
| `net_connect`           | —                             | `net_connect`           | handleNetConnect   | 重连 → resetPanelToClosed |


事件注册在 **FarmRankView**，不在 FarmView。但 `**req_farm_user_info` 也被 FarmView 监听**（更新 visit_bio / 偷取次数）— 改拜访逻辑需同时看两处。

## 1. 侧栏展开/收起

```
tryOpenPanel(is_guide?)
  → 已展开或 isTweening 则 return
  → onClickOut(is_guide)

onClickOut(is_guide=false)
  → FarmView.resetDragState()（展开侧栏前清拖拽）
  → panelRoot 从右侧滑入（0.2s tween）
  → is_guide=true：仅 item.active=true，不拉协议（引导用）
  → 否则按 tabIndex 请求：
       Tab0 → reqFarmRank(1)
       Tab1 → reqFollowList()

onClickExit()
  → Tab1 时先 reqUserFollowBatch(0)  // 批量提交关注页本地取关
  → 滑出收起 panelRoot
```

**关联文件**：`FarmRankView.ts`（82–101, 217–284）

**陷阱**：

- `resetPanelToClosed()`：断线/动画中断后重置位置，避免半道卡住
- `net_connect` 会强制收起，重连后需用户重新打开
- prefab：`outBtn`（收起态入口）/ `exitBtn`（展开态关闭）/ `panelRoot`

## 2. 社区排行榜 Tab

### 拉榜

```
reqFarmRank(page, refresh=false)
  → sendData("req_get_farm_rank", { index: page, refresh })

FarmModel c2s:
  index==1 → rank_list = data.datas（覆盖）
  index>1  → concat 追加
  **成功才 dispatch** NetEvt

C2SFarmRank（**仅成功 dispatch 时才会被调用**）:
  → **不校验 error_code** 仍 updateListData(rank_list)（理论上多为成功包）
  → 成功且 is_click_refresh → toast farm_refresh_success
  → is_req = false（解锁）
  → scrollToTop + updateListData

**失败时**：Model **不 dispatch** → C2SFarmRank **不执行** → **`is_req` 保持 true**，刷新/展开侧栏可能卡住，需关侧栏或重开
```

### 刷新按钮

```
onClickRefresh()
  → reqFarmRank(1, true) + is_click_refresh=true
```

### 列表项 FarmRankItem


| 字段/节点                  | 说明                         |
| ---------------------- | -------------------------- |
| `user_bio`             | 头像、昵称、account_id           |
| `farm_level`           | Lv 显示                      |
| `rank`                 | ≤3 用 `P_phb_{rank}` 图，否则数字 |
| `canSteal`             | `user_bio.CanSteal == 1`   |
| `addBtn` / `removeBtn` | 关注/取关（自己隐藏）                |


**关注（排行榜 Tab）— 即时请求**：

```
onClickAdd  → reqUserFollow(account_id, 1)
onClickRemove → reqUserFollow(account_id, 0)

FarmModel c2s 更新 rank_list[].is_follow
C2SUserFollow → 刷新 rank_list_view
```

**拜访农场**（两阶段，见 reconnect-visit.md §4）：

```
onClickBg()
  已是当前拜访对象 → toast farm_already_in_this_farm
  点自己 → dispatch InterEvt.go_to_my_farm → FarmViewNetwork.handleGoToMyFarm → FarmView.onClickHome
  他人 → reqFarmUserInfo(account_id) + showWaiting
       // 切场景等 push_farm_info，不在此回包内

FarmRankView.C2SVistUserInfo 成功 → onClickExit() 收起侧栏
FarmRankView.C2SVistUserInfo 失败 → hideWaiting（不回自己农场）

FarmViewNetwork.C2SVistUserInfo 成功 → 更新 visit_bio / 偷取次数
FarmViewNetwork.C2SVistUserInfo 失败 → 仅重连拜访态 isReconnectingVisit() 时 enterMyFarm

push_farm_info → S2CFarmInfo → enterOtherFarm + hideWaiting
```

## 3. 关注 Tab（Follow）

### 分页列表

```
reqFollowList()
  → index = getFollowNextPageIdx()  // 无更多时回到 1

FarmModel c2s:
  index==1 → follow_list 覆盖
  index>1  → concat
  每项规范为 { user_bio, is_follow: true, farm_level, rank }

C2SFollowList:
  → is_req_follow = false（**无论成败**解锁）
  → 失败：Model 已 **follow_list=[]** 并 dispatch → initDatas 多为**空列表**（非旧缓存）
  → 成功 index==1 → initDatas；index>1 → appendDatas
  pullUp → onFollowPullUp → reqFollowList()（is_req_follow 锁）
```

### FarmFocusItem vs FarmRankItem

`FarmFocusItem` **继承** `FarmRankItem`，但 **重写** 关注按钮：


| 位置                    | 点击关注/取关                            | 网络   |
| --------------------- | ---------------------------------- | ---- |
| FarmRankItem（社区 Tab）  | 立即 `reqUserFollow`                 | 即时   |
| FarmFocusItem（关注 Tab） | **仅改本地** `follow_list[].is_follow` | 延迟批量 |


**批量同步**（离开关注 Tab 或关闭侧栏）：

```
reqUserFollowBatch(0)
  → getUserFollowBatchIds(0)  // is_follow==false 的 account_id
  → 若非空 sendData req_user_follow_batch

切回社区 Tab onClickToggle(0):
  → reqUserFollowBatch(0)  // 先提交取关
  → reqFarmRank(1)

C2SUserFollowBatch 成功且 !is_req:
  → reqFarmRank(1) 刷新排行榜
```

**陷阱**：关注 Tab 里点取关不会立刻发协议，关面板或切 Tab 才 batch；改 UX 需理解这套延迟提交。

## 4. Tab 切换

```
onClickToggle
  tabIndex 0 → CommunityNode，reqUserFollowBatch(0) + reqFarmRank(1)
  tabIndex 1 → FollowNode，reqFollowList()
```

## 5. 与其他模块的交叉


| 模块                   | 关联                                                                 |
| -------------------- | ------------------------------------------------------------------ |
| **FarmView**         | `go_to_my_farm`；`S2CFarmInfo` 拜访                                   |
| **FarmViewSideUI**   | 拜访他人：**仅 Invite `setSideEntryVisible(false)`**；**Rank 侧栏仍 active** |
| **FarmTaskListItem** | `steal` 任务 → `FarmView.tryOpenRankPanel()`                         |
| **FarmGuideView**    | `tryOpenPanel(true)` 引导模式不拉榜；点击玩家 → `onClickExit`                  |
| **InvitePanel**      | 并列延迟加载，无直接协议交叉                                                     |


## 数据缓存（FarmModel）


| 字段                     | 用途                          |
| ---------------------- | --------------------------- |
| `rank_list`            | 排行榜数据                       |
| `rank_total_num`       | 榜总人数                        |
| `follow_list`          | 关注列表合并结果                    |
| `cur_page_follow_list` | 分页元数据 index/page_size/total |


`FarmModel.onClear()` 清空上述列表。

## 文件清单


| 文件                 | 职责                                |
| ------------------ | --------------------------------- |
| `FarmRankView.ts`  | 侧栏动画、双 Tab、网络回调                   |
| `FarmRankItem.ts`  | 排行榜项 UI、即时关注、拜访                   |
| `FarmFocusItem.ts` | 关注 Tab 项，本地改 is_follow            |
| `FarmModel.ts`     | rank/follow 数据与 c2s               |
| `FarmView.ts`      | 延迟 showUI、`go_to_my_farm`、拜访 push |
| `UIDef.ts`         | `FarmRank` → `ui/FarmRankPanel`   |


## Grep 关键词

```
req_get_farm_rank | reqFarmRank | rank_list
req_follow_list | reqFollowList | follow_list
req_user_follow | reqUserFollow
req_user_follow_batch | reqUserFollowBatch
tryOpenPanel | FarmRankView | FarmRankItem | FarmFocusItem
go_to_my_farm | req_farm_user_info
```

## 已知陷阱

1. `**req_farm_user_info` 双监听**：FarmRankView 收 panel + FarmView 更新 visit，改一处不够
2. **关注 Tab 取关是批量的**：FarmFocusItem 不即时 reqUserFollow
3. **引导模式 `tryOpenPanel(true)`**：不请求 rank/follow，只展开 UI
4. **重连收起侧栏**：`handleNetConnect` → resetPanelToClosed，拜访态靠 FarmView 恢复
5. **CanSteal 字段**：服务端 `user_bio.CanSteal`（大写 C），与土地 `can_steal` 不同
6. **Community 刷新锁 `is_req`**：防重复 reqFarmRank；**仅成功 dispatch 后** C2SFarmRank 才 `is_req=false`；**拉榜失败时 is_req 可能一直 true**
7. **`is_req_follow`**：关注 Tab 拉列表/上拉锁；**C2SFollowList 回包后无论成败解锁**（失败时 follow_list 已被 Model 清空）
8. **`C2SUserFollow`**：不校验 error_code，仍 refresh rank_list_view
9. **`onClickOut`** 展开前调 `FarmView.resetDragState()`；动画中 `block.active` 挡交互；`maskNode` 展开时显示

## 建议测试

1. 延迟加载后点 outBtn → 滑出 → 排行榜数据 → 收起
2. 关注/取关（社区 Tab）→ 按钮状态即时变
3. 关注 Tab 取关 → 切社区 Tab → 批量生效 → 排行榜刷新
4. 点排行榜玩家 → Waiting → 进入他人农场 + 侧栏收起
5. 点自己 → 回自己农场（go_to_my_farm）
6. 任务 steal → 自动展开 Rank
7. 断线重连 → 侧栏复位，再拜访正常

