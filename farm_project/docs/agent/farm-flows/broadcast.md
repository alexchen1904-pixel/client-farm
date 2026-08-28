# 全服广播（BroadCastView）

> 延迟加载的跑马灯，展示全服中奖/大额事件。与 Invite/Rank 同属侧栏 bundle，但是 **独立 Panel**。

## 加载

```
FarmViewSideUI.showFarmExtraUI()
  → showUI(UIDef.BroadCast)  // 与 FarmInvite、FarmRank 并行
```

见 [invite-panel.md](invite-panel.md) 延迟加载；**引导期间不 schedule** `ensureFarmExtraUI`。

## 协议

```
LoginModel / 服务端 s2c sync_broadcast_info
  → dispatch NetEvt.sync_broadcast_info（payload: data.info）

BroadCastView.onInitEvent
  → this.on(sync_broadcast_info, S2CBroadCastInfo)

S2CBroadCastInfo
  → msg_queue.push(args)
  → 若 !is_showing → showNextInfo()
```

**关联文件**：`BroadCastView.ts`、`LoginModel.ts`（s2c）、`FarmViewSideUI.ts`

## 展示逻辑

```
showNextInfo()
  队列空 → bg.active=false；is_showing=false；return
  否则 is_showing=true；bg.active=true
  取队首 → RichText = broadcast_info_{id}(nickname, amount)
       id==1 → quantity 原样；否则 FormatUtil.convertGold(quantity)
  → 若存在则调用 RichText 私有 `_updateRichText()` 刷新布局
  → tween **14s**：x 从 **360** → **-360 - content_width**
  → onComplete → showNextInfo()

onDispose → stopAllByTarget(content)；清空队列；is_showing=false
```

## 陷阱

- **延迟 ~0.5s 才 showUI**：此前 `sync_broadcast_info` **无人听、不补发**（进农场瞬间广播会丢）
- `onShow` 才 `msg_queue = []`；若 Panel 复用需确认不会丢未播完队列（当前销毁清队列）
- `is_showing`：播放中入队只 push，等当前条 tween 完再播，**不打断**
- `_updateRichText` 为引擎私有 API，**升级 Creator/引擎后需回归**
- `start_x=360`、时长 14s 硬编码，改分辨率/适配可能裁切或过快过慢
- 语言 key：`broadcast_info_{id}`，缺 key 会显示异常文案

## 改此流程时的 Grep 关键词

```
sync_broadcast_info | BroadCastView | S2CBroadCastInfo
broadcast_info_ | UIDef.BroadCast | showFarmExtraUI | ensureFarmExtraUI
```

## 建议手测

1. 进农场侧栏加载后广播 Panel 存在
2. 推一条 / 连续多条：排队滚动，不叠播
3. 引导未结束：不加载侧栏则无广播 UI
4. 关农场/销毁：tween 停、无报错
