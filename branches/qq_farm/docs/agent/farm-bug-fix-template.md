# Farm 改 Bug / 加功能 — 任务模板

> 在 Cursor 里改 Farm 时，复制下面模板填空后发给 AI。`@` 引用本文 + 对应 flow 文档，可减少漏分支、漏事件、漏锁。

---

## 快速 @ 引用

```
@assets/Farm/AGENTS.md
@docs/agent/farm-ui-map.md
@docs/agent/farm-bug-fix-template.md
@docs/agent/farm-flows/README.md          ← 索引 + 已知不一致清单
@docs/agent/farm-flows/<选对应流程>.md
```

---

## 模板（复制填空）

```markdown
## 类型
- [ ] 修 Bug
- [ ] 新功能
- [ ] 表现/UI 调整

## 现象
（用户看到什么？期望是什么？）

## 复现步骤
1.
2.
3.

## 场景（必填，至少勾一项）
- [ ] 自己农场
- [ ] 拜访他人农场（偷取）
- [ ] 新手引导中（**写 GuideConfig id 1–11**）
- [ ] 断线重连 / 切后台回来
- [ ] 一键收割 / 一键偷取进行中
- [ ] 延迟侧栏已加载（广播/邀请/排行）
- [ ] 子 Panel 已打开（佣金 / 任务 / 分享 / 升级土地 等）
- [ ] H5 / 原生差异（充值跳转、远程头像等）

## 怀疑范围（可选）
- 文件：
- 方法 / 事件：
- 协议：req_xxx / push_xxx

## 约束
- 不要动 NetEvt / InterEvt 已有字符串值
- 改 UI 显隐须同时考虑 is_my_farm 两分支
- 网络回调改 FarmViewNetwork，不要堆在 FarmView
```

---



## Agent 接到任务后必做（Farm）



### 1. 定文档


| 涉及…                | 先读                                                            |
| ------------------ | ------------------------------------------------------------- |
| 播种 / 成熟 / 收割 / 一键  | `farm-flows/plant-harvest.md`（动画/锁 → **§4.1**）                |
| 施肥 / 化肥 CD         | `farm-flows/fertilizer.md`                                    |
| 点地 / 地图 / tips     | `farm-flows/map-interaction.md`                               |
| 顶栏 / 回家 / 充值       | `farm-flows/farm-hud.md`                                      |
| 开垦 / 土地升级 / 土地卷    | `farm-flows/land-open-upgrade.md`                             |
| 卖地 / landShopBtn   | `farm-flows/sell-land.md`                                     |
| 种子商店 / SeedNode    | `farm-flows/seed-shop.md`                                     |
| 历史流水               | `farm-flows/game-history.md`                                  |
| 广播                 | `farm-flows/broadcast.md`                                     |
| 分享                 | `farm-flows/farm-share.md`                                    |
| 奖励弹窗 / 基金页         | `farm-flows/reward-popup.md` / `farm-flows/player-rewards.md` |
| 拖拽种子 / 镰刀          | 上表 + `FarmViewDrag.ts`                                        |
| 拜访 / 回自己农场 / 重连    | `farm-flows/reconnect-visit.md`                               |
| 排行榜 / 关注 / 从排行进农场  | `farm-flows/rank-follow.md`                                   |
| 邀请 / 任务跳侧栏         | `farm-flows/invite-panel.md`                                  |
| 任务 / event_type 跳转 | `farm-flows/task-system.md`                                   |
| 佣金 / 提现 / 成员       | `farm-flows/commission.md`                                    |
| 引导                 | `farm-flows/guide.md`（**须带卡住的 id=1–11**）                      |
| 定位改哪段代码            | `farm-ui-map.md`                                              |
| 登录 / Loading / 进农场 | `flows/login-entry.md`                                        |
| 远程头像空白 / 默认图       | `flows/remote-image.md`                                       |
| 游戏攻略（静态页）          | `farm-flows/farm-strategy.md`                                 |
| 不确定读哪份             | `farm-flows/README.md`（索引 + **已知不一致**）                        |




### 2. Grep（改符号前）

```
<方法名|字段名|NetEvt.xxx|InterEvt.xxx>
```

重点符号：


| 符号                         | 含义                                    |
| -------------------------- | ------------------------------------- |
| `is_my_farm`               | 自己 vs 他人农场，几乎所有 UI/收割逻辑都要看            |
| `req_seed_map`             | 播种防重复                                 |
| `req_pick_up_map`          | 单块收割防重复                               |
| `is_pick_all_pending`      | 一键收割/偷取锁，与播种互斥                        |
| `is_req_upgrad_land`       | 土地升级锁（**UpgradeLandView 面板内无此锁**）     |
| `is_req` / `is_req_follow` | 排行榜刷新 / 关注列表锁（**拉榜失败时 is_req 可能不解锁**） |
| `last_selected_land`       | 选中地 + 种子栏上下文（**他人农场点地不写**）            |
| `canPickupMatureLand`      | 收割准入（`FarmPickupUtil`，拖拽+点击共用）        |
| `clearReconnectLocks`      | 重连清 sow/pick/一键锁                      |
| `resetDragState`           | 切后台 / 重连 / 进出场时拖拽复位                   |
| `is_withdrawable`          | 佣金提现：**true=请求进行中/已锁**（语义反直觉）         |




### 3. 走调用链（谁调用我 → 我调用谁 → 监听谁）

```
用户操作 / prefab 按钮
  → FarmView.onClick*（委托）→ FarmViewActions
  → 或 FarmViewDrag（拖拽）
  → FarmModel.req* / oops.bag.req*
  → 回包 NetEvt → FarmViewNetwork.C2S*
  → 更新 FarmLand / updateFarmUI / InterEvt
```

网络注册只在 `FarmViewNetwork.register()`；**子 Panel**（Commission / Task / Share 等）在各自 `onInitEvent` 注册。  
`onInitEvent` 里 `this.on(...)` 在 Panel `hide→destroy` 时由 `GameComponent.onDestroy` 清理（**勿在 onDispose 手动 off**）。

**Model 回包**：不少协议 **失败不 dispatch**（overview/config/拉榜/任务列表等）→ Panel handler 不跑、UI 可能卡住或留旧数据；改 Network 前先读对应 flow 的「失败」小节。

### 4. 改完必查清单

- [ ] `is_my_farm` 自己农场 + 他人农场各想一条路径
- [ ] 失败回包是否释放 `req_*_map` / `is_pick_all_pending`
- [ ] `updateFarmUI()` 是否补了按钮/侧栏显隐（含 `updateExtraSidePanels`）
- [ ] 新 NetEvt 是否在正确 Panel 注册（佣金在 CommissionPanel，不在 FarmView）
- [ ] 引导中是否误触发 `scheduleFarmExtraUI` 或侧栏
- [ ] **Model c2s 失败**是否 dispatch；Panel 是否有「无反馈/旧缓存/锁不解」路径
- [ ] Grep 确认无遗漏引用
- [ ] 改 `assets/Farm/**` 或 `assets/GameFrame/**` 的 `.ts` 后跑 `npm test`（见 `.cursor/skills/run-smoke/SKILL.md`）；**当前 VCS 为 SVN**，审查用 `svn diff`（迁 Git 后改 `git diff`）
- [ ] 跨 ≥3 文件 / 改 FarmView·FarmModel·事件·锁 → 跑 **farm-bugbot-review**（`.cursor/skills/farm-bugbot-review/SKILL.md`；SVN 用 `svn diff` + natural language）



### 4.1 常见误判速查（审计沉淀）


| 现象                    | 先核对                                          |
| --------------------- | -------------------------------------------- |
| 排行榜刷新后不能再刷            | `rank-follow.md`：`is_req` 失败可能一直 true        |
| 佣金 overview/配置 Tab 空白 | Model 失败不 dispatch                           |
| 他人点地后种子栏异常            | 他人不写 `last_selected_land`                    |
| 分享二维码一直空              | `channel_config` 未回包；非关开 Panel 问题            |
| 拜访后场景不对               | 两阶段：`req_farm_user_info` vs `push_farm_info` |
| 广播少一条                 | 侧栏未加载前的 `sync_broadcast_info` 会丢             |
| 头像空白                  | 服务端 URL 空 → 默认图；见 `remote-image.md`          |
| 提现按钮点不动               | `is_withdrawable==true` 表示已锁                 |


完整列表见 `farm-flows/README.md` → **已知代码/文档不一致**。

### 5. 建议手测（按改动选）


| 改动类型         | 最少测                                  |
| ------------ | ------------------------------------ |
| 土地 / 播种 / 收割 | 自己：点地→播→熟→割→一键；他人：拜访→偷→回家            |
| 拖拽           | 拖一半切后台；多指同时摸屏                        |
| 网络 / 拜访      | 拜访中断线重连；`push_farm_info` 推自己 uid     |
| 侧栏 / 任务      | 任务跳邀请走 `tryOpenInvitePanel`；引导关后再出侧栏 |
| 按钮显隐         | 自己农场 vs 他人农场各看一遍                     |


完整 P0 见 `docs/agent/testing/farmview-bridge-regression.md`。

### 极简报 bug（只写现象 + @flow）

```text
引导卡在 id=7，镰刀拖上去没反应
@docs/agent/farm-flows/guide.md
```

引导类 **必须写 GuideConfig id（1–11）**，对照 `guide.md` 顶部「卡在某步」表。

```text
一键收割动画没播完就能播种
@docs/agent/farm-flows/plant-harvest.md
```

收割/锁类写清 **自己|他人、单块|一键、收割|偷取**，对照 `plant-harvest.md` §4.1 现象表。

```text
排行榜点刷新后一直转圈/不能再刷
@docs/agent/farm-flows/rank-follow.md
```

```text
分享面板二维码空白，Loading 已进农场
@docs/agent/farm-flows/farm-share.md
@docs/agent/flows/remote-image.md
```

网络/Panel 类写清 **哪个 Panel、哪条 req_*、成功还是失败回包**。

---



## 新功能附加项

- 新按钮：`FarmViewActions.ts` + prefab 仍绑 `FarmView.onClick*` + `updateFarmUI()`
- 新协议：`FarmModel.req*`（或 `ShareModel` / `oops.bag`）+ `NetEvt` + **正确 Panel** 或 `FarmViewNetwork.register()`
- 新延迟 Panel：`FarmViewSideUI` / `ensureFarmExtraUI` 路径
- 新 `event_type`：`FarmTaskListItem` switch 必须加 case
- 新共享逻辑：优先放 `FarmPickupUtil` 等 util，避免 FarmView 再膨胀

---



## 踩坑后沉淀

修完若发现「本可避免」的遗漏，在 `assets/Farm/AGENTS.md` → **已知陷阱** 追加一条（一句话 + 涉及文件/方法）。