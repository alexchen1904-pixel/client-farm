# 登录与进入农场（AppEntry → Loading → FarmView）

> 跨模块链路：GameFrame 启动 + Loading 预加载 + 首包农场数据。Farm 内 `enterMyFarm` 在 `FarmView.onShow`（老号）或引导结束 `farm_guide_closed` 时执行。

## 总览

```
StartEntry / InitStart
  → 挂载 UICanvas + AppEntry(Root)

AppEntry.loadNetworkProtocols
  → common bundle → c2s/s2c 协议
  → oops.net.init + ModelMgr.init
  → startBusinessFlow()

并行：
  FarmEnterPreloader.startEarlyPreload()  // 阶段 A：config + Farm bundle
  自动登录 或 UILogin

登录成功 NetEvt.c2s_login
  → showUI(UIDef.UILoading)

LoadingView
  → FarmEnterPreloader.ensureAssetsReady()  // 阶段 B：FarmPanel + 贴图
  → 监听 push_farm_info → is_get_all_data
  → 两者就绪 → goToFarm()

goToFarm
  → oops.bag.reqBagpackData()   // 进农场前必须，否则 decProp 崩溃
  → ShareModel.reqGetCustomerServiceConfig()
  → hide Loading → showUI(UIDef.Farm)

FarmView.onShow
  → initLandConfig → _drag.initOnShow() → initOneKeyGetBtnConfig
  → hideActionButtonsImmediately() → checkGuide()
       isGuideStep(1) → showUI(FarmGuide)   // 引导期不 enterMyFarm
       else → enterMyFarm() + scheduleFarmExtraUI()
```

**分享配置**：`goToFarm` 内 `reqGetCustomerServiceConfig()` **不阻塞**进 Farm；`FarmShareView` 在 `onShow` 补请求并监听 `NetEvt.req_customer_service_config` 刷新二维码（见 `farm-flows/farm-share.md`）。

## 1. 启动与自动登录

**关联文件**：`AppEntry.ts`、`LoginModel.ts`、`ServerAddressModel.ts`


| 分支   | 条件                    | 行为                                                                                   |
| ---- | --------------------- | ------------------------------------------------------------------------------------ |
| 自动登录 | `oops.login.token` 有效 | `ServerAddressModel.fetchAndApply` → `gameApiLogin`（HTTP 换 token 后再 `connectServer`） |
| 手动登录 | 无 token               | `UIDef.UILogin`                                                                      |


```
LoginModel.connectServer → sendLogin("login")
  → c2s_login 成功 → dispatch NetEvt.c2s_login
  → AppEntry.C2SLogin → showUI(UILoading)
```

**陷阱**：登录失败走 `LoginModel.onLoginFailed`，断网 shutdown，与 Farm 重连见 `reconnect-visit.md`。

## 2. 资源预加载（FarmEnterPreloader）

**关联文件**：`assets/GameFrame/Loader/FarmEnterPreloader.ts`、`LoadingView.ts`

| 阶段 | 时机 | 内容 | 进度条 |
| --- | --- | --- | --- |
| A | `startBusinessFlow` | Json 配置 + Farm bundle | 0~20%，等待时 indeterminate |
| B | `LoadingView.loadRes` | FarmPanel；**有 token 时**另预加载 farmLand/farmFood/farmSeed/farmHall 贴图 | 20~100% |

**贴图预加载条件**（`shouldPreloadTextures()`）：

```
Platform.getwebInAppConfig()?.token 非空 → 预加载 FARM_TEXTURE_DIRS
无 token（编辑器未登录预览等）→ 跳过贴图目录，阶段 B 仅加载 FarmPanel
```

**Loading 多阶段文案**（`LoadingPromptStage` + `refreshLoadingPrompt`）：

| 阶段 | 语言包 key |
|------|------------|
| Config | loading_load_config |
| FarmUI | loading_load_farm |
| Textures | loading_load_textures |
| Finishing | loading_load_textures |
| SyncData | loading_sync_data |

**卡死检测与重试**：

```
LOAD_STALL_TIMEOUT_SEC = 35s，每 5s 检查进度是否停滞
  → 停滞 → FarmEnterPreloader.resetStuckPreload()（作废挂起 Promise，防永久卡死）
  → toast unstable_network_login_1
  → LOAD_RETRY_DELAY_SEC = 2s 后重新 loadRes()
```

- 配置键：`farm_land_config`、`seed_config`、`farm_level_config`

## 3. 等待农场数据

```
FarmModel s2c push_farm_info
  → 校正 gowup→mature
  → is_my：写 my_lands；他人：visit_lands
  → dispatch NetEvt.push_farm_info

LoadingView.s2cPushFarmInfo
  → is_get_all_data = true
  → tryEnterFarm()

条件：is_get_all_data && is_load_res_complete → goToFarm()

goToFarm 完成前：
  → oops.login.user_info.farm_level = GameUtil.getFarmLevel(farm_exp)（Loading 内回写等级）
```

**陷阱**：

- Loading 期间若 `push_farm_info` 已到，后台重连可提前 `finishBackgroundReconnect`
- `my_lands == null` 时 Loading `start()` 认为尚未拿到数据

## 4. 进入 FarmView 首屏

```
FarmView.onShow
  → hideActionButtonsImmediately()：隐藏 btnList/seedNode/一键/开垦等，防 FarmGuide 异步加载前误点
  → checkGuide()
       新号 isGuideStep(1) → showUI(FarmGuide)，暂不 enterMyFarm
       老号 → enterMyFarm()：cur_uid、is_my_farm=true、updateLandInfo、updateFarmUI…

引导结束 farm_guide_closed → FarmViewNetwork.handleFarmGuideClosed
  → enterMyFarm() + scheduleFarmExtraUI()

FarmView.onInitEvent（ earlier ）
  → FarmViewNetwork.register()  // 含 push_farm_info、net_connect 等
```

拜访他人、重连恢复农场 **不在** Loading 内，见 `reconnect-visit.md`、`rank-follow.md`。

### 已在农场内的重连（与 Loading 无关）

```
FarmViewNetwork.handleNetConnect
  → clearReconnectLocks()（req_seed_map / req_pick_up_map / is_pick_all_pending）
  → 自己农场：refreshSeedPanelAfterReconnect() + reqBagpackData()
  → 他人农场：visit_bio 恢复流程（见 reconnect-visit.md §3）
```

**陷阱**：进 Loading 前若已在 Farm，重连走上述路径而非 `LoadingView.finishBackgroundReconnect`。

## 改此流程时的 Grep 关键词

```
startBusinessFlow | C2SLogin | UILoading | goToFarm
FarmEnterPreloader | ensureAssetsReady | startEarlyPreload | shouldPreloadTextures | resetStuckPreload
LoadingPromptStage | LOAD_STALL_TIMEOUT_SEC | LOAD_RETRY_DELAY_SEC
push_farm_info | is_get_all_data | tryEnterFarm
reqBagpackData | showUI\(UIDef\.Farm
enterMyFarm | checkGuide else / farm_guide_closed / onClickHome | getFarmLevel
```

## 建议手测

1. 冷启动：Loading 进度 → 进农场 → 土地/种子栏正常
2. 弱网：Loading 超时重试、toast unstable_network
3. 自动登录 token 失效 → 回登录页
4. 进农场后立即播种：背包已初始化无崩溃
5. 后台切回：Loading 未再现时 Farm 重连见 `reconnect-visit.md`

