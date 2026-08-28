# Farm UI 断线重连与拜访恢复

> Farm 层在重连时的 UI 行为。完整测试用例见 `docs/agent/testing/reconnect-manual-test.md`。

## FarmView 重连相关 Handler

注册于 `FarmView.onInitEvent()` → `FarmViewNetwork.register()`：


| 事件                          | Handler（FarmViewNetwork） | 作用                 |
| --------------------------- | ------------------------ | ------------------ |
| `EventMessage.GAME_ENTER`   | `handleGameEnter`        | 回前台：resetDragState |
| `EventMessage.GAME_EXIT`    | `handleGameExit`         | 切后台：resetDragState |
| `NetEvt.net_connect`        | `handleNetConnect`       | WS 重连成功            |
| `NetEvt.push_farm_info`     | `S2CFarmInfo`            | 服务端推送当前所在农场        |
| `NetEvt.req_farm_user_info` | `C2SVistUserInfo`        | 拜访用户信息回包           |


## 1. 拖拽与请求锁清理（所有重连场景）

```
GAME_ENTER / GAME_EXIT / net_connect（第一步）
  → FarmView.resetDragState() → FarmViewDrag.resetDragState()
       隐藏 seedIcon、pickUpIcon；清空 touchId、_seedDragInterrupted

net_connect（第二步，所有农场）
  → FarmView.clearReconnectLocks()
       req_seed_map.clear()
       req_pick_up_map.clear()
       clearPickAllPending()
```

**原因**：切后台 TOUCH_CANCEL 不一定触发；断线时进行中的 sow/pick 回包可能丢失，锁须清掉。

**Waiting 遮罩**：

- 排行点拜访会 `showWaiting`，进他人农场靠 `push_farm_info` 才 `hideWaiting`
- **拜访请求发出后、仍在自己农场时断网**：回包/`push` 丢失会导致 Waiting 悬空
- 修复：前台 `onNetDisconnect` 且非后台重连 → `hideWaiting`；`net_connect` + `is_my_farm` 且**非**后台重连 → 再 `hideWaiting` 兜底
- 已在他人农场重连：仍走 §3，`showWaiting` → 拜访恢复 → `hideWaiting`
- 自己农场**后台**重连：Waiting 由 `connectServerFromBackground` 打开，`push_farm_info` → `finishBackgroundReconnect` 关闭（`net_connect` 勿提前 hide）

**关联**：`FarmView.ts`（`clearReconnectLocks`）、`FarmViewDrag.ts`、`FarmViewNetwork.handleNetConnect`、`LoginModel.onNetDisconnect`

## 2. 在自己农场重连

```
net_connect + is_my_farm（清锁后）
  → refreshSeedPanelAfterReconnect()
       refreshSeedVisibilityAfterPush()
       若 last_selected_land 非空且 sync 后 state==empty → seedNode.show(level) 强制重建
  → oops.bag.reqBagpackData()  // 回包 C2SBackpackData 刷新化肥按钮
  → return（不 reqFarmUserInfo）

后续 push_farm_info(uid == 自己)
  → enterMyFarm()（拜访重连态见 §3）
  → 若 isReconnectFromBackground → finishBackgroundReconnect()
```

数据来自 login 重连 + 服务端 push，FarmView 全量刷新 `my_lands`。

## 3. 拜访他人农场时重连（最易出 bug）

```
net_connect + !is_my_farm（清锁后）
  → visit_bio.account_id == null
       → 仅 finishBackgroundReconnect()（若后台重连），return
  → beginReconnectVisitRestore()
  → 非后台重连 → CommonHelper.showWaiting()
  → reqFarmUserInfo(account_id)

C2SVistUserInfo 失败 + isReconnectingVisit()
  → clearReconnectVisitRestore()
  → enterMyFarm()
  → finishBackgroundReconnect()

C2SVistUserInfo 成功
  → visit_bio 更新，updateStealCountUI()

push_farm_info:
  uid == 自己 + isReconnectingVisit()
    → return（保持拜访态，等 visit 推送）

  uid != 自己
    → clearReconnectVisitRestore()
    → enterOtherFarm(data) + hideWaiting
```

**关联文件**：

- `FarmViewNetwork.ts`（S2CFarmInfo、C2SVistUserInfo、handleNetConnect）
- `FarmModel.ts`（beginReconnectVisitRestore / clearReconnectVisitRestore / isReconnectingVisit）

**陷阱**：

- 重连期间 `push_farm_info` 推自己 uid 时 **FarmView 不能** `enterMyFarm`（`S2CFarmInfo` 早退），否则拜访态丢失
- `FarmModel` **s2c** `push_farm_info` **与 View 分工**（改 bug 须两层都看）：
  - `is_reconnect_visit && uid==自己`：Model **不**改 `cur_uid`/`is_my_farm`，**不**清 `visit_bio`；仍更新 `my_lands` 缓存
  - `uid!=自己`：写 `visit_lands` 并 `clearReconnectVisitRestore()`
- `C2SVistUserInfo` 失败应回退自己农场（仅 `isReconnectingVisit()` 时）
- 偷取 UI 依赖 visit_bio.left_quota / steal_left_quota



## 4. 拜访链路时序（正常 vs 重连）

`req_farm_user_info` **成功 ≠ 立刻切农场**，场景切换依赖后续 `push_farm_info`：

```
排行榜点他人（正常拜访）
  → reqFarmUserInfo + showWaiting
  → C2SVistUserInfo 成功：
       FarmViewNetwork：visit_bio / steal_left_quota / updateStealCountUI（不切场景）
       FarmRankView：onClickExit() 收起侧栏
  → push_farm_info(uid!=自己)
       FarmModel s2c：visit_lands、清 reconnect 标记
       S2CFarmInfo：enterOtherFarm + hideWaiting + finishBackgroundReconnect

C2SVistUserInfo 失败（非重连拜访）
  → FarmViewNetwork：hideWaiting（**不** enterMyFarm，仍留当前农场）
  → FarmRankView：hideWaiting（**不**回自己农场）
```

重连拜访在 `net_connect` 段已 `beginReconnectVisitRestore()`；失败时 FarmView 会 `enterMyFarm()`。

## 5. 侧栏 UI 重连

延迟加载的 Invite/Rank/BroadCast：

- 重连**不**重新 showUI（依赖 `FarmViewSideUI` 内 `_loaded` / `_loading`）
- **FarmRankView** 单独监听 `net_connect` → `resetPanelToClosed()`（与 FarmView 清锁并行）
- `updateExtraSidePanels()` 在 `enterMyFarm` / `enterOtherFarm` → `updateFarmUI()` 中触发
- **FarmView.onDispose** → `_sideUI.dispose()` 会 hide Rank/Invite/BroadCast 三个 Panel

拜访他人：**仅 Invite 侧栏入口隐藏**（`InvitePanel.setSideEntryVisible(false)`）；**FarmRank 仍可见**（见 rank-follow.md）。

## 改此流程时的 Grep 关键词

```
handleNetConnect | clearReconnectLocks | refreshSeedPanelAfterReconnect
S2CFarmInfo | C2SVistUserInfo
isReconnectingVisit | beginReconnectVisitRestore | clearReconnectVisitRestore
resetDragState | finishBackgroundReconnect | isReconnectFromBackground
push_farm_info | enterOtherFarm | enterMyFarm
req_seed_map | req_pick_up_map | is_pick_all_pending
```



## 建议测试（Farm UI 视角）

1. 自己农场：断网 → 重连 → 土地/倒计时/一键按钮/种子栏正常；进行中的 sow 锁不残留
2. 拜访他人：断网 → 重连 → 仍在他人生农场，偷取次数正确
3. 拜访中断网且 visit 失败 → 应回到自己农场
4. 断网时正在拖种子/镰刀 → 重连后拖拽 UI 已复位
5. 详细步骤：见 `docs/agent/testing/reconnect-manual-test.md` 章节 A、C

