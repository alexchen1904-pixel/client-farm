# GameFrame — Agent 指南

Cocos Creator 游戏框架层。Farm / Loading 等业务代码依赖本目录。**改此处影响全项目。**

Farm 玩法 UI 见 `assets/Farm/AGENTS.md` 与 `docs/agent/`。

跨模块 flow：`docs/agent/flows/login-entry.md`（登录进农场）、`docs/agent/flows/remote-image.md`（远程头像）。

## 启动与初始化顺序

```
InitStart（StartEntry）预加载 Bundle（GameFrame、Loading）
  → InitStart 挂载 UICanvas（持久化）
  → AppEntry extends Root.onLoad
       initBasicModules：res, config, log, message, random
       loadGameConfig → config.json
       initAfterConfigLoaded：
         storage, audio, timer, language
         oops.net = NetMgr.inst（实例已创建，协议尚未注入）
         http, login, ping, bag, ui (UIMgr)
       initLifecycle：GAME_ENTER/EXIT
  → AppEntry.onInit → loadNetworkProtocols
       加载 common bundle → c2s/s2c 协议文件
       oops.net.init(c2s, s2c)
       ModelMgr.init(net) ← 各 Model.registProto（须在此之后）
       startBusinessFlow → 登录/进农场
```

**单例入口**：业务代码通过 `oops.xxx` 访问，避免直接 new / 循环 import。字段声明见 `Oops.ts`，赋值在 `Root.ts` / `AppEntry.ts`。

## 目录地图


| 目录/文件                       | 职责                               | 修改风险         |
| --------------------------- | -------------------------------- | ------------ |
| `Oops.ts` / `Root.ts`       | 框架入口与初始化                         | 极高           |
| `Net/NetMgr.ts`             | WebSocket、sproto、重连              | 极高           |
| `Models/*.ts`               | 协议 c2s/s2c、数据缓存、req*             | 高            |
| `Event/EventMessage.ts`     | NetEvt / InterEvt / EventMessage | 高 — 字符串不可改   |
| `Event/MessageManager.ts`   | 全局消息 bus                         | 中            |
| `UI/UIMgr.ts` / `BasePanel` | 面板生命周期、show/hide                 | 高            |
| `UIDef.ts`                  | UI 路径、层级、Bundle                  | 中 — 新增 UI 必改 |
| `Config/`                   | JSON 配置加载与读取                     | 中            |
| `Managers/`                 | Audio、Storage、CommonHelper 等     | 中            |
| `NativePlatform/`           | App WebView、跳转、Platform          | 中            |
| `Loader/ResLoader.ts`       | Bundle / 资源加载                    | 中            |
| `Component/`                | ListView、GameComponent 等通用组件     | 低～中          |




## Model 体系

`ModelMgr.init` 注册顺序：


| Model      | 主要职责                 | oops 入口          |
| ---------- | -------------------- | ---------------- |
| LoginModel | 登录、重连、user_info、引导步骤 | `oops.login`     |
| PingModel  | 心跳                   | `oops.ping`      |
| FlowModel  | 流程/流水（非 Farm 主链）     | —                |
| ShareModel | 推广任务、客服/渠道配置         | —                |
| FarmModel  | 农场土地、排行、佣金、拜访        | `FarmModel.inst` |
| BagModel   | 背包、化肥 CD             | `oops.bag`       |




### 协议注册约定（NetMgr 注释）

- **每个 sproto 协议名只注册一个 c2s/s2c 处理函数**，在对应 Model 的 `registProto` 里
- Model c2s：解析 `error_code`、更新 Model 缓存、必要时改 `login` 金币/经验
- 然后 `oops.message.dispatchEvent(NetEvt.xxx, data)` 通知 View
- **View 禁止**直接 `oops.net.sendData`（除极特殊场景）；应调 `Model.req*()`



### 新增协议 checklist

1. Model 内 c2s/s2c Map 增加 handler
2. `EventMessage.ts` 增加 `NetEvt`（若 View 要监听）
3. Model 增加 `public reqXxx()` → `oops.net.sendData`
4. 需要 UI 刷新时：在 Panel `onInitEvent` 里 `this.on(NetEvt.xxx, ...)`
5. Grep 协议名字符串全项目



### Model 清理

- `ModelClear.clearModels()`：Flow / Farm / Share 缓存
- `shutdownGameSession()`：停 ping + 关 net + clearModels（登出/回大厅）



## 事件体系（两套，勿混）


| 类型             | 定义              | 用途                   | 谁 dispatch          |
| -------------- | --------------- | -------------------- | ------------------- |
| `NetEvt`       | EventMessage.ts | 网络回包通知 UI            | Model c2s/s2c       |
| `InterEvt`     | EventMessage.ts | 模块内 UI 协作            | Farm View/Component |
| `EventMessage` | EventMessage.ts | 生命周期 GAME_ENTER/EXIT | Root                |


- **禁止修改已有枚举的字符串值**
- Panel 监听：`BasePanel` → `GameComponent.on()` → `onInitEvent()`；`hide()` 时 `onDestroy` 会 `destroyEvent`
- 同一 `NetEvt` 可被多个 Panel 监听（如 `req_farm_user_info`：FarmView + FarmRankView）



## UI 体系

```
UIDef.xxx → UIInfo(bundle, prefab路径, layer)
oops.ui.showUI(UIDef.Farm, args, callback)
oops.ui.hideUI(UIDef.xxx)

BasePanel 生命周期：
init → onCreated → onInitEvent → start → onShow
hide → onDispose（子类清理触摸等）→ destroy → GameComponent.onDestroy（destroyEvent 清理 this.on 注册）
```

- 业务刷新放 **onShow**，不要只放 onCreated（layout 可能未完成）
- 新增面板：prefab + `@ccclass` + `UIDef` 条目 + 入口按钮



## 配置

- `config.json` → `oops.config.game`（GameConfig）
- 业务表：`oops.config.getXxxConfig()`（Seed、Land、Guide、FarmTaskOnce 等）
- JSON 在 `assets/GameFrame/Json/Config/`



## 与 Farm 的边界


| 层               | 做什么        | 不做什么                  |
| --------------- | ---------- | --------------------- |
| GameFrame Model | 协议、缓存、req* | 不操作 Node/Sprite       |
| Farm View       | 表现、触摸、动画   | 不 sendData、不解析 sproto |
| ShareModel      | 推广任务       | 不是 FarmModel          |
| FarmModel       | 农场/排行/佣金协议 | 不是 ShareModel         |




## 改 GameFrame 前检查

- [ ] Grep 协议名 / NetEvt / 被改 public 方法
- [ ] 是否影响 Login 重连、Farm 全链路、Loading 弹层
- [ ] c2s 是否仍 dispatch NetEvt（删 dispatch 会导致 UI 不刷新）
- [ ] 改 EventMessage 时 grep 全项目 listen + dispatch



## 文档交叉引用


| Farm 业务 | flow 文档                                                                                    |
| ------- | ------------------------------------------------------------------------------------------ |
| 土地/网络   | `docs/agent/farm-flows/plant-harvest.md`                                                   |
| 重连      | `docs/agent/farm-flows/reconnect-visit.md` + `docs/agent/testing/reconnect-manual-test.md` |
| 任务      | `docs/agent/farm-flows/task-system.md`（ShareModel）                                         |
| 佣金/排行   | `commission.md` / `rank-follow.md`                                                         |




## 已知陷阱

- `oops` 上 **没有** `FarmModel` 字段，Farm 用 `FarmModel.inst`
- NetMgr：**一协议一 handler**，不要在 View 再注册 sproto 回调
- `req_promotion_*` 在 ShareModel，`req_farm_*` / `req_commission_*` 在 FarmModel
- 失败回包有时仍 dispatch NetEvt（如 `req_farm_user_info`），View 须处理 error_code
- Root 单例 `isInited`：仅首个 Root 走完整 init

