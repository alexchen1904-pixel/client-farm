# 任务系统（FarmTaskPanel + ShareModel）

> 农场推广任务：配置表 + 服务端进度合并，数据在 `ShareModel`（非 FarmModel）。改任务跳转/领取/列表必看本文。

## 架构概览

```
入口（三处）
  FarmView.onClickTask()        → UIDef.FarmTask
  InvitePanel.onClickTask()     → UIDef.FarmTask（展开侧栏内任务按钮）
  （无其他 Farm 内入口）

FarmTaskPanel
  ├── onShow → ShareModel.reqGetTaskRecord()
  ├── 列表数据源 → ShareModel.inst.farmTaskOnceList
  └── FarmTaskListItem × N（展示 + 点击跳转/领取）

ShareModel（GameFrame/Models/ShareModel.ts）
  ├── updateFarmTaskOnceList()  配置 + task_data + task_info 合并
  ├── reqGetTaskRecord()        → req_promotion_task_reward_log
  ├── reqGetPromotionTaskReward()
  └── s2c push_task_promotion   服务端推送进度
```

**与佣金/邀请的区别**：


| 体系   | Model      | 主协议                                                     |
| ---- | ---------- | ------------------------------------------------------- |
| 任务   | ShareModel | `req_promotion_task_reward_log` / `push_task_promotion` |
| 佣金   | FarmModel  | `req_commission_*`                                      |
| 邀请预览 | FarmModel  | `req_farm_team_panel`                                   |


## 协议与事件


| 协议                              | 方向      | ShareModel 处理                                                                                | NetEvt                          | FarmTaskPanel                  |
| ------------------------------- | ------- | -------------------------------------------------------------------------------------------- | ------------------------------- | ------------------------------ |
| `req_promotion_task_reward_log` | C2S 拉列表 | 成功：c2s → updateFarmTaskOnceList → **dispatch `NetEvt.push_task_promotion`**（复用同一事件名）；**失败不 dispatch** | `push_task_promotion`           | refreshTaskList                |
| `push_task_promotion`           | S2C 推送  | s2c → updateFarmTaskOnceList → dispatch                                                      | `push_task_promotion`           | refreshTaskList                |
| `req_get_promotion_task_reward` | C2S 领取  | c2s → status=2 → dispatch                                                                    | `req_get_promotion_task_reward` | show Reward + refresh + reqBag |


事件注册在 **FarmTaskPanel.onInitEvent**，不在 FarmView。

## 1. 任务列表数据合并

```
ShareModel.updateFarmTaskOnceList(data)
  1. task_data → status, count, sort_order（按 task_id）
  2. task_info → total_value（作 target_value）, reward 字符串 [prop_id:qty]
  3. farm_task_once_config → enabled=1 且在 task_data 中的项才显示
  4. farm_prop_config → reward_prop_kind
  5. sortFarmTaskOnceList：status 1可领 > 0进行中 > 2已领，再按 sort_order

写入 ShareModel.inst.farmTaskOnceList
```

**关联文件**：`ShareModel.ts`（39–106）、`farm_task_once_config.json`

**列表项字段**（合并后）：


| 字段                        | 来源                           | 用途                    |
| ------------------------- | ---------------------------- | --------------------- |
| `task_id`                 | 配置                           | 领取请求参数                |
| `event_type`              | 配置                           | 标题 key、图标、跳转 switch   |
| `status`                  | task_data                    | 0 未完成 / 1 可领取 / 2 已领取 |
| `count`                   | task_data                    | 当前进度                  |
| `target_value`            | task_info.total_value 或配置    | 目标值                   |
| `config_target_value`     | 配置 target_value              | 展示兜底                  |
| `reward_prop_id/qty/kind` | task_info + 配置 + prop_config | 奖励图标                  |


## 2. 任务状态与 UI

`FarmTaskListItem.updateItemData`：


| status | 按钮文案                                | receivedNode 索引 |
| ------ | ----------------------------------- | --------------- |
| 0      | `farm_task_reward_go_complete`（去完成） | [0] active      |
| 1      | `farm_task_reward_receive`（领取）      | [1] active      |
| 2      | `farm_task_reward_completed`（已领取）   | [2] active      |


标题：`oops.language.getFormat("farm_task_" + event_type, displayTarget)`

图标：`texture/farmTask/task_icon_{event_type}`

奖励图标（`reward_prop_kind`）：

- 1 → 种子 `farm_seed_{id}`
- 2 → 土地券 `img_dikuai2`
- 3 → 化肥 `img_Fertilizer`

## 3. event_type 全量对照表

配置见 `assets/GameFrame/Json/Config/farm_task_once_config.json`。


| event_type               | 多语言 key                          | 金额/计数显示     | status=0 点击「去完成」                                |
| ------------------------ | -------------------------------- | ----------- | ----------------------------------------------- |
| `sow`                    | farm_task_sow                    | 计数          | **无跳转**（仅 hide FarmTask）                        |
| `sow_lucky`              | farm_task_sow_lucky              | 计数          | **无跳转**                                         |
| `bind_phone`             | farm_task_bind_phone             | 计数          | Native `bind_phone`（仅 APK）                      |
| `invite_share`           | farm_task_invite_share           | 计数          | `UIDef.FarmShare`                               |
| `invite_recharge_count`  | farm_task_invite_recharge_count  | 计数（人数）      | `UIDef.FarmShare`                               |
| `steal`                  | farm_task_steal                  | 计数          | `FarmView.tryOpenRankPanel()`                   |
| `invite_recharge_amount` | farm_task_invite_recharge_amount | **金额 /100** | `UIDef.FarmShare`                               |
| `bind_bank`              | farm_task_bind_bank              | 计数          | Native `bind_bank`                              |
| `set_avatar`             | farm_task_set_avatar             | 计数          | Native `set_avatar`                             |
| `follow_anchor`          | farm_task_follow_anchor          | 计数          | Native `follow_anchor`                          |
| `join_club`              | farm_task_join_club              | 计数          | Native `join_club`                              |
| `recharge_self_amount`   | farm_task_recharge_self_amount   | **金额 /100** | Native `jump_to_recharge`                       |
| `team_login_count`       | farm_task_team_login_count       | 计数（人数）      | `FarmView.tryOpenInvitePanel()`                 |
| `team_recharge_amount`   | farm_task_team_recharge_amount   | **金额 /100** | `UIDef.FarmShare`                               |


**金额类判定**（`FarmTaskListItem.isRechargeAmountEvent`）：

- `event_type` 含 `recharge` 且 **不含** `_count`
- 即：`invite_recharge_amount`、`recharge_self_amount`、`team_recharge_amount`
- 显示时 `count` 与 `target` 均 `/100`；进度条仍用原始值计算

**Native 跳转**（`NavigatePage.ts` → `NativeHelper.navigateToPage`）：

- 非 APK / 非 App WebView 时 **跳过**，仅打日志

## 4. 领取奖励

```
FarmTaskListItem.onClickState(status=1)
  → ShareModel.reqGetPromotionTaskReward(task_id)

ShareModel c2s 成功:
  → 对应 task.status = 2
  → sortFarmTaskOnceList
  → dispatch NetEvt.req_get_promotion_task_reward（payload 含 gold / reward / task_id）

ShareModel c2s 失败: **不 dispatch**，FarmTaskPanel 无反应

FarmTaskPanel.reqGetPromotionTaskReward:
  → **不校验 error_code**（ShareModel 失败时不 dispatch，正常不会进此 handler）
  → oops.ui.showUI(UIDef.Reward, args)  // args 为服务端整包，除 gold/reward[0] 外字段忽略
  → refreshTaskList()
  → BagModel.inst.reqBagpackData()
```

**status=2（已领取）**：`onClickState` 仅处理 status 0/1；status=2 无分支（prefab 若仍绑按钮点击则无效果）

**RewardView** 展示 `args.gold` 或 `args.reward[0]`（prop_kind 1/2/3 对应图标）。详见 [reward-popup.md](reward-popup.md)。

## 5. 入口与关联 UI


| 入口               | 代码位置               | 说明                                                  |
| ---------------- | ------------------ | --------------------------------------------------- |
| FarmView 任务按钮    | `onClickTask`      | 主入口                                                 |
| InvitePanel 任务按钮 | `onClickTask`      | 侧栏内；需 Invite 已加载                                    |
| InvitePanel 任务红点 | `reqFarmTeamPanel` | `claimable_fertilizer_total > 0` → setTaskTipActive |


**Invite 任务红点**来自 `req_farm_team_panel`，与任务列表协议独立，但 UX 上关联「有可领肥料任务」。

## 6. 新增 event_type 检查清单

1. `farm_task_once_config.json` 增加配置项
2. `LanguageZH.json` / `LanguageEN.json` 增加 `farm_task_{event_type}`
3. `texture/farmTask/task_icon_{event_type}` 资源
4. `FarmTaskListItem.onClickState` switch 增加跳转（若为 App 外任务则 Native 映射）
5. 若为金额类 recharge，确认是否需 `/100` 显示规则
6. 服务端 `task_data` / `push_task_promotion` 上报口径与 event_type 一致

## 文件清单


| 文件                           | 职责                 |
| ---------------------------- | ------------------ |
| `FarmTaskPanel.ts`           | 面板、拉列表、领奖励回调       |
| `FarmTaskListItem.ts`        | 单项 UI、跳转 switch、领取 |
| `ShareModel.ts`              | 合并/排序、协议           |
| `FarmTaskOnceConfig.ts`      | 配置结构               |
| `farm_task_once_config.json` | 任务静态配置             |
| `NavigatePage.ts`            | Native 页面映射        |
| `RewardView.ts`              | 领取成功弹奖             |
| `InvitePanel.ts`             | 侧栏任务入口 + 红点        |
| `FarmView.ts`                | `onClickTask`      |
| `FarmShareView.ts`           | 邀请/分享类任务落地         |


## Grep 关键词

```
farmTaskOnceList | reqGetTaskRecord | req_promotion_task_reward_log
push_task_promotion | req_get_promotion_task_reward
FarmTaskListItem | onClickState | event_type
getFarmTaskOnceConfig | updateFarmTaskOnceList
```

## 已知陷阱

1. `**sow` / `sow_lucky` 无跳转**：点「去完成」只关面板，用户需自己在农场操作
2. **新增 event_type 忘改 switch**：表现与配置表不一致，点击无反应
3. **金额 display vs 进度条**：展示 `/100`，`progressBar` 用原始 count/target
4. **列表项多语言**：不会走 Variable.updateLanguage，必须在 `updateItemData` 里设文案
5. **任务只在 task_data 存在时显示**：enabled=1 但服务端无 task_data 则不出现在列表
6. **ShareModel.onClear**：登出清空 farmTaskOnceList，重进需重新 reqGetTaskRecord
7. **与 FarmModel 无关**：改任务不要 grep FarmModel.req*（除 Bag 刷新）
8. **拉列表复用 `push_task_promotion` 事件名**：grep 时勿与 S2C 推送混淆
9. **FarmTaskPanel 领取 handler 不校验 error_code**：依赖 ShareModel 失败不 dispatch

## 建议测试

1. 打开任务面板 → 列表排序（可领取置顶）
2. 每种 event_type 点「去完成」→ 跳转目标正确（Web  vs Native）
3. 进度条与 `(count/target)` 文案一致；金额类任务显示已除 100
4. 可领取 → 领取 → Reward 弹窗 + 状态变已领取 + 背包刷新
5. 服务端 push_task_promotion → 列表自动 refresh
6. InvitePanel 任务按钮 / 红点 / team_login_count 跳 Invite 侧栏

