---
name: safe-code-change
description: >-
  修改现有代码前执行影响面分析、引用追踪和回归检查。
  用户要求改功能、修 bug、重构、加逻辑时使用。
---

# 安全改代码

## Phase 1 — 定位

- [ ] 读根目录 `AGENTS.md`；若改 Farm 文件，再读 `assets/Farm/AGENTS.md`
- [ ] 读目标文件顶部职责注释
- [ ] Grep 目标符号（函数/字段/事件）的全项目引用
- [ ] 若改 `FarmView.ts`，读 `docs/agent/farm-ui-map.md` 定位区块

## Phase 2 — 影响面（>3 个文件时必须输出摘要）

列出：
- 直接调用者
- 事件监听者 / dispatch 来源
- Model 字段消费者
- 自己农场 vs 他人农场 是否都涉及

格式：

```
## 影响面
- 修改点：xxx
- 上游：A.ts → B.method
- 下游：C 监听 InterEvt.xxx
- 风险：...
- 建议测试：...
```

**超过 3 个文件或涉及网络事件时，先输出影响面，等用户确认再改。**

## Phase 3 — 实施

- [ ] 最小 diff，不重写大文件
- [ ] 不改无关格式
- [ ] 非 obvious 逻辑加一行注释说明「为什么」

## Phase 4 — 自检

- [ ] 再次 Grep 被改符号
- [ ] 检查 `onInitEvent` 注册与 BasePanel 注销
- [ ] **改 Farm/GameFrame `.ts` 后**：执行 `npm test`（流程见 `run-smoke` skill），回复附冒烟结果
- [ ] 列出手动测试步骤
