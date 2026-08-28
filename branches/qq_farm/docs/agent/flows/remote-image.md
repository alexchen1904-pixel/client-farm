# 远程图片 / 头像（DownloadRemoteImg）

> GameFrame 能力，Farm 内 **TopCurrency、排行榜、佣金、分享** 等大量使用。

## 调用入口

```
GameUtil.set_head_img(sprite, img_url, face_id?)
  → face_id > 0：优先 loadDefaultHeadSprite(face_id)
       → texture/farmHead/touxiang 图集帧 img_touxiang{face_id%46}
         （face_id≠0 且整除 46 时用 5；图集失败再回退 head_def）
  → face_id 无效且 url 空：loadDefaultHeadSprite(0)
  → face_id 无效且 url 有值：
       setSpriteExpectedUrl(sprite, url)
       若 URL 变化：先 nextHeadFallbackGen + loadDefaultHeadSprite(0)（占位）
       → set_sprite_by_url → DownloadRemoteImg.imageLoadSprite

GameUtil.set_sprite_by_url(sprite, url, fallback?)
  → imageLoadSprite 回调 success → _spriteLoadedUrl 记录 + invalidateHeadFallback
  → 失败 → loadDefaultHeadSprite(fallback.face_id)（_headFallbackGen 防异步覆盖）

GameUtil.set_head_img_bio(sprite, user_bio)
  → set_head_img(icon, user_bio.img_url, user_bio.face_id)

GameUtil.resolveFaceHeadIndex(face_id)
  → 0..45 默认头像下标
```

**Farm 使用处（Grep `set_head_img`）**：


| 文件                        | 场景                                            |
| ------------------------- | --------------------------------------------- |
| `TopCurrency.ts`          | 自己头像 / 拜访他人 playerIcon                        |
| `FarmRankItem.ts`         | 排行榜头像                                         |
| `FarmMemberListItem.ts`   | 佣金成员头像                                        |
| `FarmMyCommissionNode.ts` | 佣金页自己头像                                       |
| `FarmShareView.ts`        | 分享页头像                                         |
| `InviteItem.ts`           | 团队预览（`setHead(avatar, face_id)`；avatar 空则默认图） |


## 平台差异


| 平台               | 路径                                                                           |
| ---------------- | ---------------------------------------------------------------------------- |
| **H5 / WebView** | `assetManager.loadRemote(url)` → `SpriteFrame.createWithImage`               |
| **原生**           | 本地 `writablePath/gameCommonImage/{md5(url)}.png`；不存在则 XHR 下载落盘再 `loadRemote` |


**关联文件**：

- `GameUtil.ts` — 业务入口、默认图、`_spriteLoadedUrl` / `_headFallbackGen`
- `DownloadRemoteImg.ts` — 下载、落盘、`_spriteExpectedUrl` 校验

**注意**：项目内**无** `WebImageDiskCache`、IndexedDB `farm_remote_image`、全局 `_imageAssetCache`、`_inflightUrls`、失败 60s 冷却。

## 并发与列表复用


| 机制                            | 作用                             |
| ----------------------------- | ------------------------------ |
| `_spriteExpectedUrl`（WeakMap） | 列表滚动复用 Sprite 时，旧请求回调不会覆盖新 URL |
| `_spriteLoadedUrl`（WeakMap）   | 同 Sprite 同 URL 已成功加载则跳过重复请求    |
| `_headFallbackGen`（WeakMap）   | 默认图异步加载完成前若远程图已成功，不覆盖远程图       |
| `XHR_TIMEOUT_MS`（30s）         | 原生下载单请求超时                      |


落图前必须 `isSpriteExpectingUrl(sprite, url)` 为 true（`applySpriteFrameIfExpecting`）。

## 失败回退

```
imageLoadSprite / loadRemote / 本地缓存读失败
  → callback(false)
  → GameUtil.set_sprite_by_url 内 loadDefaultHeadSprite（head_def）

本地缓存文件损坏
  → deleteLocalFile 后 callback(false)
```

**无**全局 URL 失败冷却；错误 URL 每次 `set_head_img` 仍会重试网络。

## 改此流程时的 Grep 关键词

```
set_head_img | set_head_img_bio | set_sprite_by_url
DownloadRemoteImg | imageLoadSprite | imageLoadTool
setSpriteExpectedUrl | isSpriteExpectingUrl
_spriteLoadedUrl | _headFallbackGen | loadDefaultHeadSprite | resolveFaceHeadIndex
gameCommonImage | head_def | farmHead/touxiang | img_touxiang
```

## 建议手测

1. 排行榜滚动：头像不错乱、不闪旧图
2. H5：CDN 需 CORS，否则 loadRemote 失败回默认图
3. 错误 URL：显示 head_def；快速滚动不应远程图被默认图覆盖
4. 拜访他人：TopCurrency playerIcon 与 visit_bio 一致
5. 原生包：重启 App 后头像仍从 `gameCommonImage/{md5}.png` 加载

