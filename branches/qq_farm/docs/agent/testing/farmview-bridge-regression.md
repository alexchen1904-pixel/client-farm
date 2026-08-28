# FarmView Bridge / 语言 / 地图拖拽 — 回归测试用例

针对本轮改动的手工 QA。**推荐在 Cocos Creator 编辑器预览中执行**（见下节）。

---

## Cocos Creator 编辑器预览（推荐）

### 怎么跑

| 步骤 | 操作 |
|------|------|
| 1 | 打开工程 `farm_project`，确认脚本无编译报错（**控制台**无红字） |
| 2 | 顶部点 **▶ 预览**（或 `Ctrl+P` / `Cmd+P`） |
| 3 | 预览在 **浏览器** 打开时，另开 **F12 → Console**，与 Creator 编辑器控制台都可看 `[视图日志]` |
| 4 | 走正常进游戏流程：Loading → 登录（测试号）→ 进农场 |
| 5 | 按本文 **P0** 节逐项测；语言相关测 **Lg** 节 |

### 预览环境特性

| 项 | 编辑器预览 | 说明 |
|----|------------|------|
| `DEBUG` | **自动为 true** | `cc/env` 的 `DEBUG` 在预览中为真 → 农场内 **语言 Toggle 可见** |
| 语言 `zh` | **可用** | `Language.ts` 在 DEBUG 下会把 `zh` 加入支持列表 |
| 输入 | **鼠标模拟触摸** | 拖背景 / 拖种子 / 拖镰刀 = 按住左键拖动 |
| 网络 | 连测试服 | 与真机相同，需能登录、`push_farm_info` 正常 |
| 充值按钮 | 可能无跳转 | `NativeHelper.isApk()` 为 false 时只打 log，**不测 A-4 充值** |
| 切后台 | 浏览器 **切换标签页** | 可测 `GAME_EXIT` / `resetDragState`；完整重连见 `docs/agent/testing/reconnect-manual-test.md` |

### 预览最小回归（约 15 分钟）

只过这 6 条即可认为本轮改动未明显回归：

1. **P0-1** 进农场无报错  
2. **P0-2** 点地 → 拖播 → 收割 → 一键  
3. **P0-4** 鼠标拖背景 + 点空白收 UI  
4. **Lg-1** 语言 Toggle：zh ↔ en，按钮 Variable 文案变化  
5. **D-3** 拖种子时浏览器里再点一下（模拟第二指）→ 拖拽图标消失  
6. **S-1** 进农场约 0.5s 后侧栏出现  

### 预览可选 / 可跳过

| 用例 | 预览建议 |
|------|----------|
| P0-3 拜访偷取 | 有测试账号与他人农场时测 |
| N-5 断线重连 | 浏览器 DevTools → Network → Offline，见 `docs/agent/testing/reconnect-manual-test.md` |
| A-4 充值 | 预览跳过 |
| 真机手势 / 安全区 | 需 **构建 web-mobile / 真机** 另测 |

---

## 改动范围（测什么）

| 模块 | 文件 | 改动摘要 |
|------|------|----------|
| Bridge 拆分 | `FarmView.ts` + `FarmViewNetwork/SideUI/Actions/Drag.ts` + `IFarmView*Host.ts` | 网络/侧栏/按钮/拖拽迁出；prefab 仍挂 `FarmView` |
| 土地编排 | 仍留 `FarmView.ts` | `onClickLand`、一键锁、`enterMyFarm` 未拆 |
| DEBUG 语言 | `Language.ts`、`Variable.ts`、`FarmViewActions.ts` | DEBUG 支持 `zh`；Variable 监听 CHANGE；切语言后 `refreshPanelLanguage` |
| 背景拖拽 | `FarmMapScroll.ts`、`FarmPanel.prefab` | `enableMapMove: true` |

**入库提醒（SVN）**：Bridge 新增 8 个 TS 若仍为 `?`，提交前需 `svn add`。

---

## 环境准备

| 项 | 说明 |
|----|------|
| **运行方式** | **Cocos Creator 编辑器 ▶ 预览**（见上一节） |
| 账号 | 能进自己农场、能拜访他人、有成熟作物与种子 |
| 控制台 | 切语言时过滤 `setLanguage`、`当前语言为`；不应再出现「不支持【zh】」 |
| 参考文档 | `docs/agent/farm-flows/plant-harvest.md`、`reconnect-visit.md` |

---

## P0 冒烟（必过，约 15 分钟）

### P0-1 进农场无报错

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 登录 → 进农场 | 无 TS 报错；土地、按钮、顶部货币正常 |
| 2 | 观察控制台 | 无 `undefined` / `_network` / `_drag` 相关异常 |

### P0-2 自己农场：点地 → 播种 → 收割

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 点一块**空地** | 底部种子栏弹出；选中框在地块上 |
| 2 | **拖拽种子**到另一块空地并松手 | 发起播种；地块变生长态；种子栏收起 |
| 3 | 点/拖**成熟地块**收割 | 收割动画 + 金币飘字；地块变空 |
| 4 | 存在多块成熟时点 **一键获取** | 批量收割；回包后**可立刻拖种**；请求往返期间仍受 `is_pick_all_pending` 约束 |

### P0-3 拜访他人：偷取

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 排行榜/关注 → 进他人农场 | `homeBtn` 显示；自己农场按钮组隐藏 |
| 2 | 点成熟且可偷地块 | 偷取成功或 toast 等级/次数限制 |
| 3 | 点 **回家** | 回到自己农场 UI；`visit_bio` 清空 |

### P0-4 背景可拖拽 + 点空白

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 单指在**非按钮、非土地**区域拖动 | `landRoot`/地图背景随指移动；到边界停止 |
| 2 | **轻点**地图空白（几乎不移动） | 种子栏/镰刀 UI 收起；选中框隐藏 |
| 3 | 拖背景后再点土地 | 仍可正常点地、播种 |

---

## 1. FarmViewNetwork（网络回包）

### N-1 开垦 / 升级

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 点 `openNode` 开垦（或升级入口） | 扣费/开地成功；`updateOpenNode` 刷新 |
| 2 | 连续快速点升级 | 第二次被 `is_req_upgrad_land` 挡住，无重复请求 |

### N-2 施肥

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 有肥料时点施肥 | 多块地动画；`plantTips`/`plantCDTips` 收起 |
| 2 | CD 内再点 | toast CD 提示 |

### N-3 卖地

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 卖地面板卖一块 | `C2SFarmSellAllLand`；对应 `FarmLand` 表现更新；一键按钮状态刷新 |

### N-4 成熟事件

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 等待作物自然成熟（或改服务器时间） | 成熟飘动；若当前选中该地块，选中框/提示不卡死 |
| 2 | 自己农场有成熟 | **一键获取**按钮可出现（种子栏/镰刀未开时） |

### N-5 前后台 / 重连

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 拖种子或镰刀中途切后台再回 | 拖拽图标消失（`resetDragState`） |
| 2 | 拜访他人时断线重连 | 仍停留他人农场或按 `reconnect-visit` 恢复；详见 `docs/agent/testing/reconnect-manual-test.md` C 节 |

### N-6 push / 种子可见性

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 收到 `push_farm_seed_visibility` | 种子栏刷新；卖地按钮显隐正确 |

---

## 2. FarmViewActions（按钮）

| 编号 | 操作 | 预期 |
|------|------|------|
| A-1 | 仓库 / 任务 / 升级 / 攻略 / 佣金 / 历史 / 奖励 | 对应 `UIDef` 面板打开，无 prefab 绑定丢失 |
| A-2 | 声音 Toggle | 音乐/音效开关生效并持久化 |
| A-3 | 土地商店（`can_sell_land`） | 卖地面板打开 |
| A-4 | 一键获取（他人农场） | `reqFarmStealAll`；偷取次数 Label 更新 |

---

## 3. FarmViewDrag（拖拽）

### D-1 种子拖拽

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 拖种子经过多块地 | 选中框跟随；仅空地且等级匹配才发 `reqFarmSow` |
| 2 | 同一块地重复拖 | `req_seed_map` 阻止重复请求 |
| 3 | 金币不足种子 | 充值弹窗或 toast |
| 4 | 低等级种子种高级地 | 确认框（首次）后可播 |

### D-2 镰刀拖拽

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 成熟地块上拖镰刀 | 与点击收割相同校验（偷取等级、`can_steal`） |
| 2 | 松手 | 镰刀图标消失 |

### D-3 多指打断

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 单指拖种子时第二指按下 | 拖拽状态清除，无残留图标 |

### D-4 与一键锁

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 点一键收割后立即拖种 | 一键 pending 期间拖种不发起（或 move 被挡） |

---

## 4. FarmViewSideUI（侧栏）

| 编号 | 操作 | 预期 |
|------|------|------|
| S-1 | 进农场 ~0.5s 后 | 广播 / 邀请 / 排行榜侧栏加载，首屏不卡 |
| S-2 | 引导未完成 | 不加载侧栏；引导关闭后加载 |
| S-3 | 任务跳邀请 | `tryOpenInvitePanel` 展开邀请 |
| S-4 | 拜访他人 | 邀请入口隐藏；排行榜仍可见 |
| S-5 | 关闭农场再进 | 侧栏 dispose 无重复叠层/泄漏 toast |

---

## 5. 土地编排（仍留 FarmView）

| 编号 | 操作 | 预期 |
|------|------|------|
| L-1 | 自己农场：空 / 生长 / 成熟 点地 | 种子栏 / 倒计时 / 镰刀 显隐正确 |
| L-2 | 他人农场点地 | `pickUpUI` 显示；偷取一键规则与 `pickUpUI.active` 联动 |
| L-3 | `getSyncLandInfo` | 本地 `land_info` 与 `FarmModel.my_lands` 不一致时以 Model 为准 |
| L-4 | 一键失败回包 | `req_pick_up_map` 清空；按钮不会永久锁死 |

---

## 6. DEBUG 语言切换

> 仅 **DEBUG 构建**；正式包 `config.json` 仍可能只有 `en`。

### Lg-1 切中文

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 打开语言 Toggle（关 = zh） | 控制台 **`当前语言为【zh】`**，**无**「不支持【zh】」 |
| 2 | 看 btnList 按钮 Variable 文案 | 如「Land Upgrade」→「土地升级」 |
| 3 | 再切回 en | 文案恢复英文 |

### Lg-2 嵌套 Variable

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 切 zh 后看 btnList1/2/3 内 Label | 均刷新（`getComponentsInChildren(Variable)` 兜底） |

### Lg-3 不刷新项（已知）

| 项 | 说明 |
|----|------|
| `openCostLbl` 等代码拼接字符串 | 含硬编码 `" Open"`，不随 Variable 变 |
| 动态列表项 | 如任务列表需单独刷新，见 `FarmTaskListItem` 注释 |

---

## 7. FarmMapScroll（背景拖拽）

| 编号 | 操作 | 预期 |
|------|------|------|
| M-1 | 向四个方向拖到尽头 | 位置 clamp 在 `min_x/max_x/min_y/max_y` |
| M-2 | 长屏设备（高 > 1920） | 纵向可拖范围略增大（`min_y` 自适应） |
| M-3 | 拖背景 + 拖种子 | 背景移动不影响种子拖拽坐标换算 |
| M-4 | 拖背景 + 点土地 | 点击仍命中正确地块 |
| M-5 | 双指放大到头再缩小 | scale 相对盖屏底值 1～2；松手后拖图仍不露底 |
| M-6 | 双指捏合后松手 | 不误触点空白（种子栏/选中框不关） |

---

## 8. 负向 / 边界

| 编号 | 操作 | 预期 |
|------|------|------|
| E-1 | 收割失败回包 | 成熟 UI 恢复；`req_pick_up_map` 解锁 |
| E-2 | 播种失败回包 | `req_seed_map` 对应 land 解锁 |
| E-3 | 快速连点一键 | `isOneKeyGetBlocked` 阻止重复 |
| E-4 | 引导中点 FarmView 侧栏按钮 | 不 crash；引导结束后侧栏正常 |

---

## 9. 审计补充（2026-07，改 Panel / 失败路径时测）

> 来自 flow 文档对齐现码后的高频漏测点。完整规格见各 `farm-flows/*.md`。

### G-1 新手引导（须写卡住的 id）

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 走完 id 4 拖种子 | `sow_seed_success` **立即**进 id 5（无 0.9s 延迟） |
| 2 | id 5 误点遮罩 | **不**关引导 Panel（next=0 靠成熟事件跳步） |
| 3 | id 10 | 遮罩点 next **或** 点 OneClickClaim → 均到 id 11 |
| 4 | 引导结束 | 侧栏延迟加载；真实金币/顶栏恢复 |

### R-1 排行榜 / 关注锁

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 展开 Rank → 点刷新 | 成功后可再刷 |
| 2 | 模拟拉榜失败（弱网/服务端 error） | `is_req` 可能一直 true → 刷新卡住（已知风险，改 bug 时核对） |
| 3 | 关注 Tab 拉列表失败 | 列表变空（非旧缓存）；`is_req_follow` 仍解锁 |

### C-1 佣金 Panel

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 打开佣金 → overview 成功 | 金额字段刷新 |
| 2 | overview / config **失败** | Model 不 dispatch → UI 不刷新（无 toast 时属预期） |
| 3 | 提现 | 回包后 `is_withdrawable` 解锁（true=进行中锁） |

### T-1 任务 Panel

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 打开任务列表 | `push_task_promotion` 刷新 |
| 2 | 拉列表失败 | 不 dispatch → Panel 无反应 |
| 3 | 领取成功 | Reward 弹窗 + 列表刷新 |

### Sh-1 分享 / 头像

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 冷启动立刻开分享 | 二维码可能空；config 回包后**自动**刷新 |
| 2 | 邀请侧栏 team avatar 为空 | 默认头像（非客户端丢弃 URL） |
| 3 | 排行榜头像 | 见 `flows/remote-image.md` |

### L-5 他人农场点地（map-interaction）

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 他人农场点 empty / gowup / mature | `pickUpUI` 可出现；**不写** `last_selected_land` |
| 2 | 点 gowup | PlantTips 倒计时；到 0 **自动** hide |
| 3 | 点 empty 再回家 | 自己农场种子栏上下文正常 |

### N-7 重连清锁（与 reconnect E2 重复测一项即可）

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 播种/收割 pending 中断线重连 | `clearReconnectLocks` 后可再操作 |

---

## 结果记录模板

```
测试日期：
运行方式：Cocos Creator 编辑器预览 / 构建包 web-desktop / 真机
测试人：

P0  P0-1 [ ]  P0-2 [ ]  P0-3 [ ]  P0-4 [ ]
Network  N-1~N-6 [ ]
Actions  A-1~A-4 [ ]
Drag     D-1~D-4 [ ]
SideUI   S-1~S-5 [ ]
Land     L-1~L-4 [ ]
Language Lg-1~Lg-2 [ ]（DEBUG）
Map      M-1~M-4 [ ]
Edge     E-1~E-4 [ ]
Audit    G-1 [ ]  R-1 [ ]  C-1 [ ]  T-1 [ ]  Sh-1 [ ]  L-5 [ ]  N-7 [ ]

阻塞问题：
备注：
```

---

## 与自动化关系

当前 **无** 针对 Bridge 的单元测试/ E2E。大改动后可配合：

```powershell
svn status
svn diff assets/Farm/FarmView*.ts assets/Farm/IFarmView*.ts assets/GameFrame/Language/Language.ts assets/GameFrame/Variable.ts assets/Farm/FarmMapScroll.ts
```

使用 `@farm-bugbot-review` 做静态回归审查；**合并前 P0 + 本轮改动相关节（Lg / M）必须人工过一遍**。
