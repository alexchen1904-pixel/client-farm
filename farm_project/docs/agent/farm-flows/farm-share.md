# 分享面板（FarmShareView）

> 推广二维码/链接分享，从邀请、佣金、任务等多处打开。依赖 **ShareModel 客服配置**里的 `channel_config_json`。

## 入口

| 来源 | 调用 |
|------|------|
| `InviteItem.onClickHead` | `UIDef.FarmShare` |
| `FarmMyCommissionNode` | 分享按钮 |
| `FarmTaskListItem` | `invite_share` / `invite_recharge_*` / `team_recharge_amount` |
| 其他 | Grep `UIDef.FarmShare` |

## channel_config 加载时序（URL 为空根因）

```
LoadingView.goToFarm()
  → ShareModel.reqGetCustomerServiceConfig()   // 与进 Farm 并行，不阻塞 showUI(Farm)

ShareModel c2s req_customer_service_config 成功
  → customerServiceConfig = JSON.stringify(data)
  → dispatch NetEvt.req_customer_service_config

ShareModel.getChannelConfig()
  → getCustomerServiceConfig()?.channel_config_json
  → JSON.parse → { share_link, share_content, ... }
```

**关联文件**：`LoadingView.ts`（goToFarm）、`ShareModel.ts`、`FarmShareView.ts`

### FarmShareView.onShow + 回包刷新

```
onInitEvent → on(NetEvt.req_customer_service_config, refreshShareQRCode)

onShow
  → myname / invite_code Label、GameUtil.set_head_img(icon)
  → refreshShareQRCode()（getShareUrl → qrcode.string）
  → 若 getShareUrl() 为空 → ShareModel.reqGetCustomerServiceConfig()

getShareUrl()
  share_link 有值 → share_link + "?t=" + channel + "&a=" + invite_code
  否则 → log "channel_config is null"，返回 ""

回包 → onCustomerServiceConfig → refreshShareQRCode()（无需关 Panel 重开）
```

**陷阱**：
- **服务端 `share_link` 为空或请求失败**：二维码仍为空（客户端无法拼 URL）
- **冷启动立刻开分享**：会先空，配置回包后自动刷新（勿再依赖关开 Panel）
- `getShareContent()` 同样依赖 `channel_config`；TG/WhatsApp 可能只有空 text
- `share_link` / `invite_code` 任一缺失 → 返回空或无效（`user_invite_code` 来自 login）

### 时序示意

```
正常：Loading goToFarm → req_customer_service_config → 回包缓存 → 用户稍后开分享 → URL 正常

曾有时序 bug（已修）：任务立刻 showUI(FarmShare) → onShow 无缓存 → 补 req + 监听 NetEvt → 回包后 refreshShareQRCode
```

## 分享动作

| 按钮 | 行为 |
|------|------|
| 保存图片 | `ScreenshotManager.captureCurrentPageToAlbum`（整页截图到相册） |
| 保存链接 | `copyToClipboard(getShareMessage())` — 复制 **文案+URL** 全文（非仅 URL） |
| Telegram | `getShareMessage()` 全文复制 + 打开 `tg://msg?text=`（**非** `t.me/share`） |
| WhatsApp | 同上 + 打开 `https://wa.me/?text=` |

`getShareMessage()`：`text && url` 才拼接换行；仅一侧则返回非空那一侧。

## 与客服配置复用

`FarmMyCommissionNode.onClickCustomerService` 读同一 `getCustomerServiceConfig().redirect_url`（非 channel_config）。

## 改此流程时的 Grep 关键词

```
FarmShareView | UIDef.FarmShare | getChannelConfig | getCustomerServiceConfig
reqGetCustomerServiceConfig | NetEvt.req_customer_service_config | customerServiceConfig
share_link | user_invite_code | getShareUrl | refreshShareQRCode | goToFarm
```

## 建议手测

1. 正常进农场后开分享：二维码与 `?t=&a=` 参数正确
2. **冷启动后立刻**从任务跳分享：先空 → 配置回包后二维码自动刷新
3. 配置回包后**保持 Panel 打开**：应自动出码（无需关开）
4. `share_link` 为空字符串时日志与复制行为
5. H5 / App 外链跳转
