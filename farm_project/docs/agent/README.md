# Agent 文档索引

Farm UI 相关深度文档，供 Cursor Agent 改代码前按需阅读。

**给人看的产品需求**（场景、规则、验收点）：[../requirements/README.md](../requirements/README.md)

## 必读（首次改 Farm）


| 文档                                                                   | 内容                                     |
| -------------------------------------------------------------------- | -------------------------------------- |
| [../AGENTS.md](../../AGENTS.md)                                      | 项目总览                                   |
| [../../assets/Farm/AGENTS.md](../../assets/Farm/AGENTS.md)           | Farm 模块分类与陷阱                           |
| [../../assets/GameFrame/AGENTS.md](../../assets/GameFrame/AGENTS.md) | GameFrame、Model、协议、事件                  |
| [farm-ui-map.md](farm-ui-map.md)                                     | FarmView 分区 + 事件注册表                    |
| [farm-bug-fix-template.md](farm-bug-fix-template.md)                 | **改 Bug / 加功能任务模板**（场景勾选 + Agent 检查清单） |
| [farm-flows/README.md](farm-flows/README.md)                         | **功能 → 文档速查表**                         |




## 业务流程（按功能）

**全量功能表（含主入口、仅表现组件）以 [farm-flows/README.md](farm-flows/README.md) 为准。** 下表与根 `AGENTS.md` 分类索引、该 README 四类分组一致。

### 核心玩法

| 文档 | 何时读 |
| ---- | ------ |
| [farm-flows/map-interaction.md](farm-flows/map-interaction.md) | 改点地、选中框、PlantTips、地图空白、偷取次数 |
| [farm-flows/plant-harvest.md](farm-flows/plant-harvest.md) | 改播种、成熟、收割、一键按钮 |
| [farm-flows/fertilizer.md](farm-flows/fertilizer.md) | 改施肥按钮、化肥 CD、施肥动画 |
| [farm-flows/land-open-upgrade.md](farm-flows/land-open-upgrade.md) | 改开垦、土地卷、土地升级、UpgradeLand 面板 |
| [farm-flows/sell-land.md](farm-flows/sell-land.md) | 改卖地、本金保护、landShopBtn 显隐 |
| [farm-flows/seed-shop.md](farm-flows/seed-shop.md) | 改种子商店、BuySeed 详情、SeedNode 选种 |

### 社交 / 侧栏 / 广播

| 文档 | 何时读 |
| ---- | ------ |
| [farm-flows/rank-follow.md](farm-flows/rank-follow.md) | 改排行榜、关注、拜访入口 |
| [farm-flows/invite-panel.md](farm-flows/invite-panel.md) | 改 InvitePanel、任务跳转、团队侧栏 |
| [farm-flows/broadcast.md](farm-flows/broadcast.md) | 改全服广播跑马灯 |
| [farm-flows/farm-share.md](farm-flows/farm-share.md) | 改分享链接/二维码/截图 |

### 任务 / 佣金 / 奖励 / 历史

| 文档 | 何时读 |
| ---- | ------ |
| [farm-flows/task-system.md](farm-flows/task-system.md) | 改任务面板、event_type 跳转、领取奖励 |
| [farm-flows/commission.md](farm-flows/commission.md) | 改佣金面板、提现、成员列表、明细 |
| [farm-flows/reward-popup.md](farm-flows/reward-popup.md) | 改 RewardView、任务领取弹窗 |
| [farm-flows/player-rewards.md](farm-flows/player-rewards.md) | 改基金页、点赞 |
| [farm-flows/game-history.md](farm-flows/game-history.md) | 改历史流水、FlowModel、HistoryItem 模板 |

### HUD / 引导 / 稳定性

| 文档 | 何时读 |
| ---- | ------ |
| [farm-flows/farm-hud.md](farm-flows/farm-hud.md) | 改 TopCurrency、回家、充值、音效语言、等级弹窗 |
| [farm-flows/guide.md](farm-flows/guide.md) | 改新手引导、GuideView、FarmGuideView |
| [farm-flows/reconnect-visit.md](farm-flows/reconnect-visit.md) | 改重连、拜访他人、拖拽复位 |
| [farm-flows/farm-strategy.md](farm-flows/farm-strategy.md) | 改攻略静态 Tab |





## 跨模块流程


| 文档                                             | 何时读                                |
| ---------------------------------------------- | ---------------------------------- |
| [flows/login-entry.md](flows/login-entry.md)   | 改登录、Loading、进农场、FarmEnterPreloader |
| [flows/remote-image.md](flows/remote-image.md) | 改远程头像、H5 图片缓存、排行榜头像错乱              |




## Cursor 配置


| 路径                                   | 用途                                  |
| ------------------------------------ | ----------------------------------- |
| `.cursor/rules/index.mdc`            | 全局安全改代码                             |
| `.cursor/rules/farm-ui.mdc`          | 编辑 `assets/Farm/**` 自动激活            |
| `.cursor/rules/gameframe.mdc`        | 编辑 `assets/GameFrame/**` 自动激活       |
| `.cursor/rules/network-events.mdc`   | 编辑 Event/Model/NetMgr 自动激活          |
| `.cursor/skills/safe-code-change/`   | 通用改代码 Skill                         |
| `.cursor/skills/farm-ui-change/`     | Farm UI 专用 Skill                    |
| `.cursor/skills/farm-bugbot-review/` | 大改动后 Bugbot 审查（is_my_farm / 事件 / 锁） |
| `.cursor/skills/run-smoke/`          | **改 TS 后必跑** `npm test` 冒烟流程        |




## 手工测试


| 文档                                                                             | 用途                                 |
| ------------------------------------------------------------------------------ | ---------------------------------- |
| [testing/README.md](testing/README.md)                                         | **测试索引**：自动化 vs 手工、按改动选最小集         |
| [testing/farmview-bridge-regression.md](testing/farmview-bridge-regression.md) | FarmView Bridge / 语言 / 地图拖拽回归      |
| [testing/reconnect-manual-test.md](testing/reconnect-manual-test.md)           | 断线重连/弱网/拜访恢复 QA                    |
| [testing/run-smoke.mjs](testing/run-smoke.mjs)                                 | Node 冒烟（`npm test`）；Agent 改 TS 后必跑 |
| [.cursor/skills/run-smoke/SKILL.md](../../.cursor/skills/run-smoke/SKILL.md)   | 改完必跑 smoke 流程（命令 / 报告格式 / 失败处理）    |




## 维护约定

- 改 Farm 核心链路时，同步更新对应 flow 文档（陷阱 / 字段表最小 diff）
- 删改公共 API 时 Grep `docs/agent/**` 旧符号名，避免文档残留（例：已删除的 `showRewards`）
- 每次 Agent 改出 bug → 在对应 `farm-flows` 陷阱或 `assets/Farm/AGENTS.md` 加一条
- **全量功能表以 `farm-flows/README.md` 为准**；根 `AGENTS.md` 只保留分类索引
- flow 文档写「关联文件 + Grep 关键词 + 测试点」，不写逐行代码



## Bugbot 审查（当前：SVN）

本仓库**当前**用 SVN。大改动后：

```powershell
svn status
svn diff <改动的.ts文件>
```

然后 `@farm-bugbot-review` 或说「review 一下」。详见 `.cursor/skills/farm-bugbot-review/SKILL.md`。