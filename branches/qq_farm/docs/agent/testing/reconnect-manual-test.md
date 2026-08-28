# 断线重连 / 弱网 手工测试用例

自动化冒烟：`npm test`（或 `node docs/agent/testing/run-smoke.mjs`）

以下用例在 **浏览器预览（web-mobile / web-desktop）** 或真机上执行，建议打开控制台过滤 `[网络日志]`。

---

## 环境准备

| 项 | 说明 |
|----|------|
| 账号 | 能正常进农场的测试号 |
| 开发者工具 | Chrome：Network 面板可设「脱机」、节流（Slow 3G） |
| 日志关键字 | `LoginModel onNetDisconnect`、`剩余重连次数`、`toast 展示`、`showMessageBoxBtn` |

---

## A. 断线重连（功能）

### A1. 首次断线静默

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 正常登录并进农场 | 网络已连接 |
| 2 | Network → **脱机**，等待 WebSocket 断开 | 日志 `autoReconnect: 3` |
| 3 | 观察 UI | **无 toast**（首次重连静默） |
| 4 | 恢复联网 | 自动重连成功，农场可操作 |

### A2. 第二次断线 toast

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 脱机触发第一次断线后，在重连失败前保持脱机 | `autoReconnect` 递减 |
| 2 | 再次进入断线重连流程（脱机持续或二次脱机） | 日志 `剩余重连次数2` + `toast 展示` |
| 3 | 观察 UI | 出现「网络较差，正在尝试重新连接」toast |

### A3. 重连耗尽弹窗

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 持续脱机，直到 3 次自动重连用完 | `autoReconnect` 降至 0 |
| 2 | 观察 UI | 弹窗「重新连接失败。点击返回大厅。」 |
| 3 | 点击确认 | 跳转大厅或 reload（视宿主环境） |

### A4. 重连成功后恢复

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | A2 出现 toast 后恢复联网 | 连接成功 |
| 2 | 日志 | `网络已连接`，`autoReconnect` 重置为 3 |
| 3 | 农场 | 可播种/收菜，无卡死 |

---

## B. 弱网场景

### B1. 慢速网络（节流）

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | Network → 节流 **Slow 3G** | — |
| 2 | 正常游玩 2～3 分钟 | 偶发延迟，不一定断线 |
| 3 | 若出现断线 | 按 A2 策略 toast，最终在弱网下重连或耗尽 |

### B2. 连接握手超时（5s）

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 脱机后进游戏或断线后保持脱机 | WebSocket 无法完成握手 |
| 2 | 约 5s 后 | 日志 `onNetCoonectTimeOut` / connect timeout |
| 3 | 后续 | 按 `tryReconnectSpans` 间隔继续重试（2s / 5s…） |

### B3. 心跳超时（6s 无收包）

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 使用可拦截 WS 的工具，或服务器停发心跳 | 连接表面未断但无下行 |
| 2 | 约 6s 后 | 日志 `PingModel Heartbeat timeout reconnect` |
| 3 | UI | 若 `autoReconnect < 3` 可能有 toast，随后 `connectServer` |

### B4. 间歇性弱网（抖動）

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 节流 Slow 3G，间歇开关网络 3～5 次 | 多次 `onNetDisconnect` |
| 2 | 恢复稳定网络 | 最终能连上，不崩溃 |
| 3 | 检查 | 无重复弹窗卡死、无无限转圈 Waiting |

---

## C. 前后台

### C1. 切后台再回前台

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 游戏中切到后台 10s+ | 日志 `background disconnect` |
| 2 | 回到前台 | `foreground reconnect`，出现 Waiting（转圈） |
| 3 | 重连成功 | Waiting 关闭，**不弹**「网络不稳定」toast |
| 4 | 重连失败 15s | 兜底关闭 Waiting |

### C2. 后台期间断线定时器

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 弱网断线后立刻切后台（重连定时器已启动） | — |
| 2 | 回前台 | 旧定时器已清，走前台重连而非重复 connect |

---

## D. Toast / 资源（脱机专项）

### D1. 预加载后脱机 toast

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | **完整重启**游戏（确保 InitStart 预加载 `ui/ToastPanel`） | 启动进度正常 |
| 2 | 进农场后脱机触发 A2 | toast **可见** |

### D2. 未缓存 prefab 时脱机

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 清缓存硬刷新后，若可能跳过 toast 预加载 | 日志有 `toast 展示` 但 UI 无 toast |
| 2 | 控制台 | 可能有 `ui/ToastPanel` load 失败 |
| 3 | 修复后 | InitStart 路径为 `ui/ToastPanel` |

---

## E. 拜访他人农场重连

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 进入他人农场 | `is_my_farm=false`；`homeBtn` 可见 |
| 2 | 脱机 → 重连成功 | 可能短暂 Waiting（非纯回前台路径） |
| 3 | 重连后仍停留他人农场 | **不应**误跳回自己农场（`push_farm_info` 推自己 uid 时 View 早退） |
| 4 | 偷取次数 / 顶栏 | `updateStealCountUI` 与 visit_bio 一致 |

### E2. 重连清锁（`clearReconnectLocks`）

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 拖种子或点收割后**立刻**脱机（回包未回） | `req_seed_map` / `req_pick_up_map` 有锁 |
| 2 | 重连成功 | `net_connect` → 锁全清；可再次播种/收割，无永久卡死 |
| 3 | 一键 pending 中断线 | `is_pick_all_pending` 也被清 |

### E3. 拜访恢复失败回退

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | 他人农场中断线 | `beginReconnectVisitRestore` |
| 2 | 重连后 `req_farm_user_info` **失败** | `enterMyFarm()` 回自己农场；Waiting 关闭 |
| 3 | 正常拜访（非重连）user_info 失败 | **不**强制回自己农场（Rank 侧栏仍可用） |

详见 `docs/agent/farm-flows/reconnect-visit.md` §3–§4。

---

## 回归检查清单

- [ ] A1 首次断线无 toast
- [ ] A2 第二次断线有 toast
- [ ] A3 耗尽有弹窗
- [ ] B2 超时后继续重试
- [ ] B3 心跳超时重连
- [ ] C1 回前台 Waiting 且无 toast
- [ ] D1 脱机 toast 可见（预加载正确）
- [ ] E1–E3 拜访重连 / 清锁 / 失败回退
- [ ] `npm test` 全部通过
