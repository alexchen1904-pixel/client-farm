---
name: run-smoke
description: >-
  改 Farm/GameFrame TS 后必须运行的 Node 冒烟测试。改完代码、Agent 回复用户前执行 npm test。
  用户说跑冒烟、run smoke、npm test 时使用。
---

# 改完必跑 Smoke

Node 冒烟，**无需 Cocos 编辑器**，约 1 秒内完成。入口：`docs/agent/testing/run-smoke.mjs`。

## 何时运行（改完、回复前）

满足 **任一** 条件时 **Agent 必须亲自在终端执行**：

- 改了 `assets/Farm/**` 或 `assets/GameFrame/**` 下 `.ts`
- 改了 `docs/agent/testing/smoke-*.mjs` 或 `run-smoke.mjs`
- 用户要求跑冒烟 / `npm test`

**可跳过**（回复中须说明理由）：

- 仅改 prefab / json / 图片 / 纯文档，未动 `.ts`
- 仅改 `assets/Loading/**` 且未涉及 UIMgr / NetMgr / LoginModel

## 执行命令

项目根（`D:\client_farm\farm_project`）：

```powershell
npm test
```

改动面较窄时可跑单项：

| 命令 | 套件 | 适用改动 |
|------|------|----------|
| `npm run test:reconnect` | 断线重连 / 弱网 | `NetMgr`、`LoginModel`、心跳、Toast 预加载 |
| `npm run test:uimgr` | UIMgr 栈 | `UIMgr`、`BasePanel`、常驻 Panel |
| `npm run test:seed-node` | SeedNode 逻辑 | `SeedNode`、`FarmView` 种子 Tab |

## 回复格式（必须）

改 TS 后在回复末尾附上：

```markdown
## 冒烟测试
- 命令：`npm test`（或 `npm run test:xxx`）
- 结果：N/N 套件通过
```

失败时改为：

```markdown
## 冒烟测试
- 命令：`npm test`
- 结果：失败 — `smoke-xxx.mjs` 中「xxx」断言
- 处理：已修复并重跑通过 / 待确认（贴关键失败行）
```

**禁止**未执行却写「已通过」。

## 失败处理

1. 读终端里 `✗` 断言消息
2. 判断：代码回归 vs 测试脚本与源码不同步
3. 最小 diff 修复代码或更新对应 `smoke-*.mjs`
4. 再次 `npm test` 直到通过
5. 无法在本轮修完：贴失败摘要，不伪造通过

## 与 Bugbot 的顺序

| 步骤 | 条件 |
|------|------|
| 1. `npm test` | 改 TS **必跑** |
| 2. Bugbot | 大改动（见 `farm-bugbot-review` skill） |

先 smoke 通过，再 Bugbot（若需要）。

## 套件说明

| 文件 | 断言主题 |
|------|----------|
| `smoke-reconnect.mjs` | 重连次数、延迟、心跳超时、切后台清定时器 |
| `smoke-uimgr.mjs` | prefab 缓存、hideUI、常驻 Panel、load 失败 |
| `smoke-seed-node.mjs` | Tab 过滤、切换守卫、膨胀 Tab 同步 |

新增 smoke 时：在 `run-smoke.mjs` 的 `allSuites` 注册，并在 `package.json` 加 `test:<name>` 脚本。
