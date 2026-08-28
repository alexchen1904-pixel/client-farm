# 多语言工具说明

用于维护项目多语言表：在 Excel 中编辑，一键同步到游戏使用的 JSON 文件。

## 目录结构

```
tool/多语言/
├── 多语言.xlsx              # 编辑源（列：key / ZH / EN）
├── language.bat             # 导入：xlsx → json → assets
├── export_language.bat      # 导出：JSON → xlsx
├── import_language.py
├── export_language.py
├── json/                    # 导入时先生成的中间文件
│   ├── LanguageZH.json
│   └── LanguageEN.json
└── README.md
```

游戏运行时读取的最终路径：

```
assets/GameFrame/Json/Language/LanguageZH.json
assets/GameFrame/Json/Language/LanguageEN.json
```

## 环境要求

- 已安装 **Python 3**，并加入系统 PATH
- 首次运行会自动安装依赖：`openpyxl`

手动安装：

```bat
pip install openpyxl
```

## 导入（常用）

1. 用 Excel 打开并编辑 `多语言.xlsx`
2. 保存后双击 **`language.bat`**
3. 执行流程：
   - 从 xlsx 生成 `json/LanguageZH.json`、`json/LanguageEN.json`
   - 再复制到 `assets/GameFrame/Json/Language/`

可在 `json/` 目录先检查生成结果，确认无误后 assets 目录会同步更新。

### Excel 格式

| 列名 | 说明 |
|------|------|
| key | 多语言键，与代码中 `getLangByID("xxx")` 一致 |
| ZH | 简体中文 |
| EN | 英文 |

- 第一行为表头，从第二行起为数据
- 某行 `key` 为空则跳过
- ZH 为空、EN 有值：该 key 不会写入中文 JSON（控制台会提示）
- ZH 为空且本地/ assets 中已有该 key：保留原中文（避免误删）

## 导出

双击 **`export_language.bat`**：

- **优先读取** `assets/GameFrame/Json/Language/` 下的 JSON（游戏实际使用的文件）
- 仅当 assets 中不存在时，才回退到 `json/` 下的中间文件
- 导出覆盖当前目录的 `多语言.xlsx`

适用于：在 assets 里新增/修改 key 后，回填到 Excel 给策划/翻译修改。

> 若导出后 xlsx 缺少新 key，请确认已保存 `assets/.../LanguageZH.json`，且不要误以为必须先改 `tool/多语言/json/`。

## 命令行（可选）

在 `tool/多语言` 目录打开终端：

```bat
python import_language.py
python export_language.py
```

## 常见问题

### 双击 bat 报乱码或「不是内部或外部命令」

- 请使用当前目录下的 `language.bat`（已为纯英文，避免 CMD 编码问题）
- 若仍失败，直接运行：`python import_language.py`

### 条数不一致

- 导入条数以 Excel 有效数据行为准
- 确保每条都有 `key`，且需要同步的语言列不为空（ZH 空值规则见上）

### 修改未生效

1. 确认 xlsx 已保存
2. 重新运行 `language.bat`
3. 在 Cocos 编辑器中刷新资源或重新构建
