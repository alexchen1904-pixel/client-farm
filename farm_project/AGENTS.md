# Farm Project — AI Agent 指南

Cocos Creator 农场小游戏。本文档帮助 Agent 在改代码前理解项目结构与约束。

## 技术栈

- Cocos Creator 3.x + TypeScript
- 网络：WebSocket + sproto（`NetMgr`）
- UI：`UIMgr` + `BasePanel` + Bundle 预制体
- 框架入口：`oops`（见 `assets/GameFrame/Oops.ts`）
- **版本控制：当前为 SVN**（工作副本 `D:\client_farm\farm_project`）。Bugbot 审查须 `svn status` + `svn diff`，并以 `Diff: natural language` 启动。**若仓库改为 Git**，则改用 `git diff` 及 Bugbot 的 `uncommitted changes` / `branch changes`，并同步更新本文与 `.cursor/skills/farm-bugbot-review/SKILL.md`。

## 目录地图


| 目录                           | 职责                           | 修改风险                    |
| ---------------------------- | ---------------------------- | ----------------------- |
| `assets/GameFrame/`          | 框架：网络、UI 管理、Model、事件、配置      | **高** — 影响全项目           |
| `assets/GameFrame/AGENTS.md` | GameFrame 专项：Model/协议/事件边界   | 改框架必读                   |
| `assets/Farm/`               | 农场玩法 UI 与交互（57 个 TS）         | **高** — 与 FarmModel 强耦合 |
| `assets/Loading/`            | Toast / Prompt / Login 等通用弹层 | 中                       |
| `assets/StartEntry/`         | 启动预加载                        | 低，改错无法进游戏               |




## Farm UI 架构（最常改、最易出 bug）

prefab **只挂一个** `@ccclass('FarmView')`；逻辑按 Bridge 拆文件，**不**拆成多个 Cocos 组件。

```
FarmView.ts（~800 行，Bridge 宿主 + 土地/一键/农场切换）
├── onCreated   → new FarmViewSideUI / Actions / Drag / Network
├── onInitEvent → super.onInitEvent() + FarmViewNetwork.register()
├── onShow      → initLandConfig → _drag.initOnShow() → hideActionButtonsImmediately → checkGuide
│               （老号 enterMyFarm；引导结束 farm_guide_closed → enterMyFarm）
├── onDispose   → _drag.dispose() + _sideUI.dispose()
│
├── FarmViewNetwork.ts    NetEvt / InterEvt / GAME_ENTER 回调
├── FarmViewSideUI.ts     延迟侧栏（BroadCast / Invite / Rank）
├── FarmViewActions.ts    onClick* / onToggle*（prefab 仍绑定 FarmView）
├── FarmViewDrag.ts       种子+镰刀拖拽、resetDragState（单文件，勿再拆）
│
├── FarmLand × N          单块土地表现与触摸
├── SeedNode / SeedItem   底部种子栏
├── FarmMapScroll         地图拖拽（enableMapMove）+ 点空白
├── TopCurrency / FarmFertilizer
└── 延迟加载              BroadCastView / InvitePanel / FarmRankView

刻意留在 FarmView（不拆 FarmViewLand）：onClickLand、updateLandInfo、一键锁、enterMyFarm
```

**数据层**


| 入口               | 用途                                            |
| ---------------- | --------------------------------------------- |
| `FarmModel.inst` | 农场土地、拜访、排行、佣金等 `req*`                         |
| `oops.bag`       | 背包、化肥 CD（勿用 `BagModel.inst`，与 `oops.bag` 同实例） |
| `oops.login`     | 用户信息、引导步骤、金币                                  |


View 发请求用 Model / `oops.bag`；**禁止**在 View 里直接 `oops.net.sendData`（除极特殊场景）。

详细分区见 `docs/agent/farm-ui-map.md`，Farm 模块细则见 `assets/Farm/AGENTS.md`。

## 核心不变量（禁止破坏）

1. **框架访问**：跨模块通过 `oops.xxx`（背包用 `oops.bag`），避免循环 import
2. **数据边界**：View 调 `FarmModel.req*()` / `oops.bag.req`*；网络回包在* `FarmViewNetwork.ts`*（`*register()` *注册），不在 FarmView 里堆 C2S*
3. **事件**：`NetEvt` / `InterEvt` 的字符串值不可改（全项目监听依赖）
4. **自己 vs 他人农场**：改 UI 逻辑必须同时考虑 `FarmModel.inst.is_my_farm` 两分支
5. **防重复请求**：`req_seed_map`、`req_pick_up_map`、`is_pick_all_pending` 等锁不可随意删除
6. **FarmView 按区块改**：先查 `farm-ui-map.md` 定位文件；禁止整文件格式化或再拆 Land Bridge



## 改 Farm UI 前的检查清单

- [ ] Grep 被改 method / 字段 / 事件名的全项目引用
- [ ] 确认影响：FarmView ↔ FarmLand ↔ FarmModel ↔ 子 Panel
- [ ] 自己农场与他人农场（偷取/拜访）两条路径都考虑到
- [ ] 拖拽交互（种子/镰刀）在切后台 `GAME_EXIT` 时会 `resetDragState`
- [ ] 改网络回调时对照 `FarmViewNetwork.register()` 的注册列表



## 常用验证

- **改 Farm/GameFrame TS 后（Agent 必跑）**：`npm test`（全量 smoke）或 `npm run test:reconnect|uimgr|seed-node`（单项）；流程见 `.cursor/skills/run-smoke/SKILL.md`
- 涉及 Farm UI：手动测「自己农场 + 拜访他人 + 一键收割/偷取 + 播种拖拽 + 施肥 + 地图拖拽」
- Bridge 大改后：按 `docs/agent/testing/farmview-bridge-regression.md` 跑 P0（编辑器预览即可）
- 涉及事件：Grep `NetEvt.xxx` 或 `InterEvt.xxx` 确认 listen/dispatch 配对
- 涉及 prefab：编辑器节点绑定（`@property`）需与场景一致，纯改 TS 可能不够



## 文档索引

**完整流程表**：`docs/agent/farm-flows/README.md`（功能 → md 速查，57 个 Farm TS 已映射）。  
**总索引**：`docs/agent/README.md`。  
**产品/测试用人读需求**：`docs/requirements/`（写规则不写代码路径）。

| 文件 | 用途 |
| ---- | ---- |
| `assets/Farm/AGENTS.md` | Farm 模块规则 + 已知陷阱 |
| `assets/GameFrame/AGENTS.md` | GameFrame、Model、协议 |
| `docs/agent/farm-ui-map.md` | FarmView 分区 + Bridge |
| `docs/agent/farm-bug-fix-template.md` | 改 Bug / 加功能任务模板 |
| `docs/agent/testing/farmview-bridge-regression.md` | Bridge / 语言 / 地图拖拽回归 |
| `docs/agent/flows/login-entry.md` | 登录 / Loading / 进农场 |
| `docs/agent/flows/remote-image.md` | 远程头像缓存 |

**farm-flows（按类；细表见该目录 README）**

| 类 | 文档 |
| -- | ---- |
| 核心玩法 | `map-interaction` · `plant-harvest` · `fertilizer` · `land-open-upgrade` · `sell-land` · `seed-shop` |
| 社交/侧栏 | `rank-follow` · `invite-panel` · `broadcast` · `farm-share` |
| 任务/佣金/奖励 | `task-system` · `commission` · `reward-popup` · `player-rewards` · `game-history` |
| HUD/引导/稳定 | `farm-hud` · `guide` · `reconnect-visit` · `farm-strategy` |

| Cursor | 用途 |
| ------ | ---- |
| `.cursor/rules/farm-ui.mdc` | 编辑 `assets/Farm/**` |
| `.cursor/rules/gameframe.mdc` | 编辑 `assets/GameFrame/**` |
| `.cursor/rules/network-events.mdc` | 编辑 Event/Model/NetMgr |
| `.cursor/skills/farm-ui-change/` | 改 Farm UI 强制流程 |
| `.cursor/skills/farm-bugbot-review/` | 大改动 Bugbot 审查 |
| `.cursor/skills/run-smoke/` | 改 TS 后必跑 `npm test` |

**维护**：改 Farm 核心链路时同步对应 `farm-flows/*.md`；发现代码/文档不一致时优先改文档「陷阱」或 `assets/Farm/AGENTS.md`。



