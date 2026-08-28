---
name: farm-ui-change
description: >-
  修改 Farm 模块 UI（FarmView、FarmLand、Panel、动画）的专用流程。
  用户改农场界面、土地、播种、收割、施肥、邀请、排行、引导时使用。
---

# Farm UI 改动流程

## 开始前

1. 读 `assets/Farm/AGENTS.md`
2. 读 `docs/agent/farm-ui-map.md`
3. **修 Bug**：读 `docs/agent/farm-bug-fix-template.md`，按用户给出的场景（自己/他人/引导/重连）走检查清单
4. 按场景读 flow 文档（见 `docs/agent/README.md`）：
   - 播种/收割 → `farm-flows/plant-harvest.md`
   - 施肥 → `farm-flows/fertilizer.md`
   - 点地/地图/tips → `farm-flows/map-interaction.md`
   - 顶栏/回家/充值 → `farm-flows/farm-hud.md`
   - 开垦/升级 → `farm-flows/land-open-upgrade.md`
   - 卖地 → `farm-flows/sell-land.md`
   - 种子商店 → `farm-flows/seed-shop.md`
   - 历史流水 → `farm-flows/game-history.md`
   - 广播 → `farm-flows/broadcast.md`
   - 分享 → `farm-flows/farm-share.md`
   - 奖励弹窗 → `farm-flows/reward-popup.md`
   - 基金页 → `farm-flows/player-rewards.md`
   - 邀请/任务侧栏 → `farm-flows/invite-panel.md`
   - 佣金/提现/成员 → `farm-flows/commission.md`
   - 任务/领取/跳转 → `farm-flows/task-system.md`
   - 排行榜/关注/拜访 → `farm-flows/rank-follow.md`
   - 新手引导 → `farm-flows/guide.md`
   - 重连/拜访 → `farm-flows/reconnect-visit.md`
   - 登录/Loading → `docs/agent/flows/login-entry.md`
   - 远程头像 → `docs/agent/flows/remote-image.md`

## 按改动类型检查

### 改 FarmView 某功能

- [ ] 在 farm-ui-map 中定位 method 名和行号
- [ ] Grep 该 method 名和其中调用的 `FarmModel.req*`
- [ ] 检查 `onInitEvent` 是否有对应 `NetEvt` handler
- [ ] 检查 `updateFarmUI()` 是否需要更新显隐

### 改 FarmLand 表现

- [ ] Grep `FarmLand` 的 `onClickCallBack` / `onPickUpCallBack` 注册处（FarmView.initLandConfig）
- [ ] 改 `updateLandInfo` / `onPickUp` / `onFarmSow` 时同步看 FarmView 网络回调
- [ ] 成熟逻辑：是否 dispatch `InterEvt.plant_mature`

### 改子 Panel（Invite / Task / Commission / 卖地 / 商店 等）

- [ ] Grep `UIDef.xxx` 和 `FarmView.onClick*` 入口
- [ ] 延迟加载的 Panel 检查 `ensureFarmExtraUI` 路径
- [ ] 卖地/本金保护：读 `docs/agent/farm-flows/sell-land.md`（NetEvt 在 Panel 内注册）
- [ ] 种子商店/SeedNode：读 `docs/agent/farm-flows/seed-shop.md`（BuySeed 无购买协议）
- [ ] Invite/任务跳转：读 `docs/agent/farm-flows/invite-panel.md`
- [ ] 佣金/提现/成员：读 `docs/agent/farm-flows/commission.md`
- [ ] 任务/跳转/领取：读 `docs/agent/farm-flows/task-system.md`
- [ ] 排行榜/关注/拜访：读 `docs/agent/farm-flows/rank-follow.md`
- [ ] 引导相关：读 `docs/agent/farm-flows/guide.md`（FarmGuideView + GuideView 双面板）
- [ ] 重连/拜访：读 `docs/agent/farm-flows/reconnect-visit.md`

### 改拖拽/触摸

- [ ] 检查 `resetDragState` 调用链（GAME_ENTER/EXIT、net_connect）
- [ ] 检查 `initDragInterrupt` 多指打断
- [ ] 检查 `req_*_map` 防重复锁

## 必须测试的场景

1. 自己农场：点地 → 播种 → 成熟 → 镰刀收割 → 一键收割
2. 他人农场：拜访 → 偷取 → 回自己农场
3. 切后台再回来（拖拽状态、重连刷新）
4. 引导步骤中（若改了引导相关 InterEvt）

## 输出要求

改完后说明：
- 改了哪些 method（带文件路径）
- 未覆盖的路径（如有）
- **`npm test` 冒烟结果**（必跑，见 `.cursor/skills/run-smoke/SKILL.md`）
- 建议 QA 步骤（编辑器预览 P0，见 `docs/agent/testing/farmview-bridge-regression.md`）
