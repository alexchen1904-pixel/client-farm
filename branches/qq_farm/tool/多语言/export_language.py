# -*- coding: utf-8 -*-
"""从 LanguageZH.json / LanguageEN.json 导出到 多语言.xlsx"""
from __future__ import annotations

import json
import sys
from pathlib import Path

try:
    import openpyxl
    from openpyxl.styles import Alignment, Font
except ImportError:
    print("[错误] 缺少 openpyxl，请执行: pip install openpyxl")
    sys.exit(1)

TOOL_DIR = Path(__file__).resolve().parent
ROOT = TOOL_DIR.parent.parent
XLSX = TOOL_DIR / "多语言.xlsx"
LOCAL_ZH = TOOL_DIR / "json" / "LanguageZH.json"
LOCAL_EN = TOOL_DIR / "json" / "LanguageEN.json"
TARGET_ZH = ROOT / "assets" / "GameFrame" / "Json" / "Language" / "LanguageZH.json"
TARGET_EN = ROOT / "assets" / "GameFrame" / "Json" / "Language" / "LanguageEN.json"


def _resolve_json() -> tuple[Path, Path]:
    """导出以 assets 内游戏用 JSON 为准（开发常直接改 assets）；tool/json 仅作备选。"""
    if TARGET_ZH.is_file() and TARGET_EN.is_file():
        return TARGET_ZH, TARGET_EN
    if LOCAL_ZH.is_file() and LOCAL_EN.is_file():
        return LOCAL_ZH, LOCAL_EN
    return TARGET_ZH, TARGET_EN


def main() -> int:
    zh_path, en_path = _resolve_json()
    if not zh_path.is_file() or not en_path.is_file():
        print("[ERROR] LanguageZH.json or LanguageEN.json not found")
        return 1
    print(f"[INFO] 读取: {zh_path.parent}")

    with open(zh_path, encoding="utf-8") as f:
        zh = json.load(f)
    with open(en_path, encoding="utf-8") as f:
        en = json.load(f)

    keys = list(zh.keys())
    for k in en:
        if k not in zh:
            keys.append(k)

    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Sheet1"
    ws.append(["key", "ZH", "EN"])
    for cell in ws[1]:
        cell.font = Font(bold=True)
        cell.alignment = Alignment(horizontal="center")

    for k in keys:
        ws.append([k, zh.get(k, ""), en.get(k, "")])

    ws.column_dimensions["A"].width = 42
    ws.column_dimensions["B"].width = 80
    ws.column_dimensions["C"].width = 80

    wb.save(XLSX)
    print(f"[完成] 已导出 {len(keys)} 条 -> {XLSX}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
