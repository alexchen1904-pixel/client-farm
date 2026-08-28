---
name: farm-bugbot-review
description: >-
  对 Farm/GameFrame 代码改动运行 Bugbot 回归审查，重点检查 is_my_farm 分支、
  事件 listen 配对、防重复请求锁。用户要求 review、bugbot 审查、或完成大改动后使用。
  本项目当前使用 SVN，须先用 svn diff 再启动 Bugbot；若迁 Git 则改用 git diff 与 Bugbot 标准 diff 模式。
---

# Farm 改动 Bugbot 审查

## 版本控制说明（当前：SVN）

**本仓库当前为 SVN 工作副本**（非 Git）。在此环境下，Bugbot 的 `uncommitted changes` / `branch changes`（依赖 Git）**通常无法取 diff**，故用下方 SVN 流程。

**若仓库改为 Git**：改用 `git status` + `git diff`，Bugbot 可用 `Diff: uncommitted changes` 或 `branch changes`；并更新 `AGENTS.md`、`.cursor/rules/index.mdc` 与本 skill。

### SVN 下的正确流程

1. 用 `svn status` 列出改动文件
2. 用 `svn diff` 取相关 diff（优先 `.ts` / `.mdc`）
3. 启动 Bugbot 时用 **`Diff: natural language`** + **`Change Description`**（把 svn diff 摘要写进 Change Description）

工作副本根：`D:\client_farm\farm_project`（SVN URL: `^/farm_project`）

## 何时运行

满足 **任一** 条件时执行（改完代码、回复用户前）：

- 用户要求 review / 审查 / bugbot
- 改动涉及 `FarmView.ts`、`FarmModel.ts`、`EventMessage.ts`、网络回调
- 跨 ≥3 个文件，或改了 UI 显隐 / 事件 / 请求锁

纯文档/配置改动：仍可用 Bugbot 查文档一致性，Farm 运行时回归项可能不适用。

## 步骤 1 — 收集 SVN 改动（Agent 必须执行）

在项目根执行：

```powershell
cd D:\client_farm\farm_project
svn status
```

仅对 **本次要审查** 的文件 diff（示例）：

```powershell
svn diff assets/Farm/FarmView.ts assets/GameFrame/Models/FarmModel.ts
```

多文件可空格分隔；路径来自 `svn status` 的 `M` / `A` 行。

**Change Description 写法**（每个文件一块）：

```text
assets/Farm/FarmView.ts (modified):
- 改了 updateOneKeyGetBtn，增加 xxx 判断
- 引用 is_my_farm 分支 (约 L933-980)

assets/GameFrame/Models/FarmModel.ts (modified):
- req_farm_pick c2s 回包处理调整
```

有 `svn diff` 输出时，把关键 hunk 摘要并进 bullets；不必粘贴全文。

## 步骤 2 — 启动 Bugbot

启动 **1 个** `bugbot` subagent：

- `readonly: true`
- `run_in_background: false`
- `subagent_type: "bugbot"`
- `description: "Bugbot"`

### Prompt 模板（SVN 项目固定用 natural language）

```text
Full Repository Path: D:\client_farm\farm_project
Diff: natural language
Change Description:
<来自 svn status + svn diff 的文件列表与变更摘要，见步骤 1>

Custom Instructions:
版本控制当前为 SVN。请基于 Change Description 并直接 Read 相关源文件核对。

本项目为 Cocos Creator 农场游戏。重点审查 Farm UI 回归风险（Critical/High 优先）：

1. is_my_farm 分支
   - UI 显隐/偷取/收割是否区分自己农场 vs 拜访他人
   - updateFarmUI、enterMyFarm/enterOtherFarm、C2SFarmPick
   - 引导等临时改写 FarmModel.inst.is_my_farm 是否成对恢复

2. 事件 listen 配对
   - BasePanel.onInitEvent 的 this.on；hide 后 GameComponent.destroyEvent
   - 新增 dispatch 是否有 listener；NetEvt 字符串是否破坏旧监听
   - req_farm_user_info 等多 Panel 监听是否仍正确

3. 防重复请求锁
   - req_seed_map, req_pick_up_map, is_pick_all_pending, is_req_upgrad_land
   - 失败回包是否 unlock；一键收割 pending 期间是否仍禁止播种

4. 数据层边界：View 勿直接 sendData；ShareModel 任务 vs FarmModel 农场协议

5. 延迟侧栏：ensureFarmExtraUI / tryOpenInvitePanel

若 Change Description 仅为 .md/.mdc 文档：审查文档与代码一致性、误导性行号/路径，而非运行时逻辑。

输出：Severity | Location (file:line) | Finding 表格。不要自动修代码。
```

**SVN 工作副本下**勿用 `Diff: uncommitted changes` 或 `Diff: branch changes`（依赖 Git，会报 diff 无法计算）。迁 Git 后改用对应模式。

## 步骤 3 — 审查后

1. 表格汇总 findings
2. 不自动修，除非用户要求
3. 无问题：一句「Bugbot 未发现 Farm 回归风险」
4. 有问题：建议测自己农场 + 拜访他人 + 相关功能

## 用户快捷指令

```
review 一下
```

或：

```
@farm-bugbot-review
```

Agent 应先跑 `svn status` / `svn diff`，再启动 Bugbot。

## 参考

- `assets/Farm/AGENTS.md`、`assets/GameFrame/AGENTS.md`
- `docs/agent/farm-flows/`
