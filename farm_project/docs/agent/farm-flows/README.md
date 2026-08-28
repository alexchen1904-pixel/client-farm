# Farm 功能 → 文档索引

> 从代码反推的实现规格。改 bug 时 `@` 对应 md + 一句话现象即可。  
> **覆盖审计**：Farm 目录 57 个 TS — 玩法/Panel 均已映射；纯动画组件见下方「仅表现」表。

## 核心玩法


| 功能          | 玩家向摘要               | Flow 文档                                      | 主入口                                     |
| ----------- | ------------------- | -------------------------------------------- | --------------------------------------- |
| 地图点地/提示/空白  | 点地、选中框、倒计时 tips     | [map-interaction.md](map-interaction.md)     | `FarmView.onClickLand`, `FarmMapScroll` |
| 播种/成熟/收割/一键 | 拖拽种子、镰刀、一键收/偷       | [plant-harvest.md](plant-harvest.md)         | `FarmViewDrag`, `FarmViewNetwork`       |
| 施肥          | 全局化肥缩短成熟 CD         | [fertilizer.md](fertilizer.md)               | `onClickFertilizer`                     |
| 开垦/升级       | 开地、土地卷、升 land level | [land-open-upgrade.md](land-open-upgrade.md) | `FarmViewActions`, `UpgradeLandView`    |
| 卖地          | 一键卖全部地（本金保护）        | [sell-land.md](sell-land.md)                 | `FarmSellAllLandPanel`                  |
| 种子商店        | 查种子信息；播种扣金币         | [seed-shop.md](seed-shop.md)                 | `FarmSeedShopView`, `SeedNode`          |


## 社交 / 侧栏 / 广播


| 功能        | Flow 文档                            | 主入口             |
| --------- | ---------------------------------- | --------------- |
| 排行榜/关注/拜访 | [rank-follow.md](rank-follow.md)   | `FarmRankView`  |
| 邀请/任务侧栏   | [invite-panel.md](invite-panel.md) | `InvitePanel`   |
| 全服广播跑马灯   | [broadcast.md](broadcast.md)       | `BroadCastView` |
| 分享二维码/链接  | [farm-share.md](farm-share.md)     | `FarmShareView` |


## 任务 / 佣金 / 奖励 / 历史


| 功能        | Flow 文档                                | 主入口                      |
| --------- | -------------------------------------- | ------------------------ |
| 任务系统      | [task-system.md](task-system.md)       | `FarmTaskPanel`          |
| 佣金/提现     | [commission.md](commission.md)         | `FarmCommissionPanel`    |
| 任务/登录奖励弹窗 | [reward-popup.md](reward-popup.md)     | `RewardView`             |
| 基金页/点赞    | [player-rewards.md](player-rewards.md) | `FarmPlayerRewardsPanel` |
| 金币流水历史    | [game-history.md](game-history.md)     | `GameHistoryView`        |


## HUD / 引导 / 稳定性


| 功能          | Flow 文档                                  | 主入口                                |
| ----------- | ---------------------------------------- | ---------------------------------- |
| 顶栏/回家/充值/设置 | [farm-hud.md](farm-hud.md)               | `TopCurrency`, `FarmViewActions`   |
| 新手引导        | [guide.md](guide.md)                     | `FarmGuideView`, `GuideView`       |
| 重连/拜访恢复     | [reconnect-visit.md](reconnect-visit.md) | `FarmViewNetwork.handleNetConnect` |
| 游戏攻略（静态）    | [farm-strategy.md](farm-strategy.md)     | `FarmStrategyView`                 |


## 跨模块（非 Farm 目录）


| 功能                 | Flow 文档                                              |
| ------------------ | ---------------------------------------------------- |
| 登录 → Loading → 进农场 | [../flows/login-entry.md](../flows/login-entry.md)   |
| 远程头像/图片            | [../flows/remote-image.md](../flows/remote-image.md)（`GameUtil.set_head_img` / `DownloadRemoteImg`） |
| 金币流水 Model         | `GameFrame/Models/FlowModel.ts`（见 game-history.md）   |


## 仅表现 / 无独立 flow（改动画时读 plant-harvest / fertilizer / FarmLand）


| 文件                                                       | 职责              |
| -------------------------------------------------------- | --------------- |
| `SeedAnimation` / `SeedlingAnimation` / `ShellAnimation` | 播种/成长/收割/偷取金币飘字 |
| `FertilizerAnimItem` / `FertilizerDustEffect`            | 施肥特效            |
| `FarmLandLayout`                                         | 土地槽位坐标          |
| `FarmPickupUtil`                                         | 收割准入校验（`canPickupMatureLand`，见 plant-harvest §3） |
| `LoopScroll`                                             | 通用滚动辅助          |
| `DateDefines`                                            | 历史页日期常量         |


Bridge 宿主契约：`IFarmView*Host.ts` ×4 — 见 [../farm-ui-map.md](../farm-ui-map.md)。

## 文档审计说明（对照代码）

- **57 个 Farm TS**：玩法/Panel 均已映射到上表；纯动画与布局见「仅表现」表。
- **flow 文档深度**：2026-07 审计已按 P0→P3 对齐现码；**2026-08-21** 补强偏薄篇（`reward-popup` / `farm-strategy` / `broadcast` / `player-rewards`），并修正根 `AGENTS.md` 索引只列 7 条的问题。
- **已知代码/文档注意**（改 bug 优先核对）：
  - ~~`CommonHelper.showRewards` vs `args.reward`~~：**`showRewards` 已从代码删除**；弹窗用 `showReward(gold)` 或 `showUI(Reward, { gold?, reward? })`
  - `InviteItem.setHead`：代码已传 `avatar`；**服务端 `team_preview.avatar` 为空时显示默认头像**（非客户端丢弃）
  - `UpgradeLandView` 无 `is_req_upgrad_land` 锁
  - 种子商店 filter `can_buy` vs 底部栏还筛 `enabled`
  - 拜访他人仅隐藏 Invite 侧栏，Rank 仍可见
- **拜访两阶段**：`req_farm_user_info` 只更新 visit_bio；切场景靠 `push_farm_info`（见 reconnect-visit.md §4）
- **广播延迟加载前**的 `sync_broadcast_info` 会丢失（见 broadcast.md）
- **HistoryItem** 未知 `template_key` 无正文
- **专项深挖**（详见对应 flow）：
  - 引导：`guide_config.json` id 1–11 对照表 + id 5 误点关闭（guide.md）
  - 收割动画：`playHarvestAnim` 2.0s 淡出；自己一键收割回包后**可立刻播种**（见 plant-harvest.md §4.1）
  - 分享：`channel_config` 未就绪时先空，回包后 `FarmShareView` 自动刷新（farm-share.md）
  - 佣金成员：`idx` 为游标、Tab1 双请求、搜索 NaN（commission.md §5）
  - 奖励弹窗：只用 `reward[0]`；基金页失败不 dispatch（reward-popup / player-rewards）
- **重连**：`clearReconnectLocks` 会清 sow/pick/一键锁（见 reconnect-visit.md，勿再写「重连不清锁」）。
- 跨模块链路见 `docs/agent/flows/`；改 bug 模板见 [../farm-bug-fix-template.md](../farm-bug-fix-template.md)。

## 维护约定（防文档落后代码）

1. 改 Farm **玩法/Panel/协议回调** 时，同步改对应 `farm-flows/*.md` 的陷阱或字段表（最小 diff）。
2. 删/改公共 API（如 Helper）时，**Grep 文档**里旧符号名（曾漏删 `showRewards`）。
3. 每次 Agent/人工修出非显然 bug → 在对应 flow「陷阱」或 `assets/Farm/AGENTS.md` 加一条。
4. 根目录 `AGENTS.md` 只保留分类索引；**全量表以本 README 为准**，避免两处长表漂移。

## 辅助文档


| 文档                                                         | 用途                |
| ---------------------------------------------------------- | ----------------- |
| [../farm-ui-map.md](../farm-ui-map.md)                     | FarmView 分区、事件注册表 |
| [../farm-bug-fix-template.md](../farm-bug-fix-template.md) | 改 bug 模板          |
| [../../assets/Farm/AGENTS.md](../../assets/Farm/AGENTS.md) | 模块地图 + 已知陷阱       |
