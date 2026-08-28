# 游戏攻略（FarmStrategyView）

> 纯静态说明 Panel，无网络协议、无 Model。

## 入口

```
FarmView.onClickRaiders → FarmViewActions.onClickRaiders()
  → UIDef.FarmStrategy（FarmStrategyView）
```

**关联文件**：`FarmStrategyView.ts`（~25 行）、`FarmViewActions.ts`（`onClickRaiders`）

## 行为

```
ToggleContainer.onToggleChanged(toggle)
  → index = toggleGroup.toggleItems.indexOf(toggle)
  → index === curIndex → return（忽略 Toggle 互斥产生的 unchecked）
  → itemNodeList[旧].active=false；itemNodeList[新].active=true
  → curIndex = index
```

- **无 `onShow` 初始化**：默认展示依赖 prefab 里 Tab0 / 对应 `itemNodeList[0]` 的初始 active
- **无 `onInitEvent` / NetEvt / FarmModel**

## 陷阱

- `@property tgLabel` 代码未使用（prefab 可留绑，勿当逻辑依赖）
- `itemNodeList` 与 Toggle 数量必须一一对应；错位会导致空白或越界（`indexOf` 得 -1 时需防）
- 文案/图全在 prefab；改攻略内容优先改编辑器，不必改 TS

## 维护说明

- prefab 名以工程 `UIDef.FarmStrategy` 绑定为准（常见 `FarmStrategyPanel`）
- 无协议风险；回归只测 Tab 切换与关闭

## 改此流程时的 Grep 关键词

```
FarmStrategyView | onClickRaiders | UIDef.FarmStrategy | onToggleChanged
```

## 建议手测

1. 各 Tab 内容切换正常，快速连点无闪错
2. 关闭 Panel 无残留、再打开默认 Tab 符合 prefab
