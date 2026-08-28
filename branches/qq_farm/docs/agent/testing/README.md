# Farm 测试文档索引

> Agent 改 `assets/Farm/**` 或 `assets/GameFrame/**` 的 `.ts` 后：**先** `npm test`，再按改动面选手工回归。

## 自动化（Node 冒烟，~1s）


| 入口       | 命令                       | 说明                    |
| -------- | ------------------------ | --------------------- |
| 全量       | `npm test`               | 跑下面 3 个套件             |
| 断线重连     | `npm run test:reconnect` | `smoke-reconnect.mjs` |
| UIMgr    | `npm run test:uimgr`     | `smoke-uimgr.mjs`     |
| SeedNode | `npm run test:seed-node` | `smoke-seed-node.mjs` |


脚本目录：`docs/agent/testing/`。流程与回复格式见 `[.cursor/skills/run-smoke/SKILL.md](../../../.cursor/skills/run-smoke/SKILL.md)`。

**覆盖范围（Mock，非 Cocos）**：


| 套件        | 断言主题                          | **不覆盖**            |
| --------- | ----------------------------- | ------------------ |
| reconnect | 重连次数、延迟、心跳超时、切后台清定时器、Toast 路径 | FarmView 锁、拜访恢复 UI |
| uimgr     | prefab 缓存、hideUI、常驻 Panel     | 农场玩法               |
| seed-node | Tab 过滤、切换守卫、膨胀 Tab            | 拖拽播种、收割            |


改 TS 后 Agent **必须**跑 smoke；纯文档/prefab 可跳过（须说明理由）。

## 手工回归（Cocos 预览 / 真机）


| 文档                                                             | 何时用                           | 耗时               |
| -------------------------------------------------------------- | ----------------------------- | ---------------- |
| [farmview-bridge-regression.md](farmview-bridge-regression.md) | 改 FarmView Bridge、拖拽、侧栏、语言、地图 | P0 ~15min；全量 ~1h |
| [reconnect-manual-test.md](reconnect-manual-test.md)           | 改 NetMgr、LoginModel、重连、拜访恢复   | ~30min           |


**按改动选最小集**：


| 改了…                              | 最少手工测                                    |
| -------------------------------- | ---------------------------------------- |
| `FarmViewNetwork` / 锁 / 收割       | P0-2 + D-4 + E-1~E-3 + §9 审计补充           |
| `FarmViewDrag` / 播种              | P0-2 + D-1~D-3 + M-3                     |
| `FarmViewSideUI` / Invite / Rank | S-1~S-5 + §9 R-1                         |
| `FarmModel` 拜访 / push            | P0-3 + reconnect **E 节**                 |
| 佣金 / 任务 Panel                    | §9 C-1 / T-1（bridge 文档）                  |
| 引导                               | §9 G-1 + `farm-flows/guide.md`           |
| 分享 / 头像                          | §9 Sh-1 + `flows/remote-image.md`        |
| 仅 GameFrame 网络层                  | reconnect A~D + `npm run test:reconnect` |




## 与 flow 文档关系

- **flow** = 实现规格（Agent 改代码前读）
- **testing** = 怎么验（人 / Agent 改完后跑）
- 拜访重连细节：`farm-flows/reconnect-visit.md` ↔ `reconnect-manual-test.md` E 节



## 尚未单独成册（用 flow + §9 补充）

以下暂无独立 testing md，回归点写在 `farmview-bridge-regression.md` **§9 审计补充** 或对应 flow：

- 佣金提现 / 成员分页 → `commission.md`
- 任务领取 / event_type 跳转 → `task-system.md`
- 全引导 1–11 步 → `guide.md`



## 大改动审查（Bugbot；当前 VCS：SVN）

```powershell
svn status
svn diff assets/Farm/...
```

见 `[.cursor/skills/farm-bugbot-review/SKILL.md](../../../.cursor/skills/farm-bugbot-review/SKILL.md)`。顺序：**npm test 通过 → Bugbot（若触发）→ 手工 P0**。