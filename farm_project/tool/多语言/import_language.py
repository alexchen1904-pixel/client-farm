# -*- coding: utf-8 -*-
"""从 多语言.xlsx 生成 json/LanguageZH.json、LanguageEN.json，再拷贝到 assets"""
from __future__ import annotations

import json
import shutil
import sys
from collections import OrderedDict
from pathlib import Path

try:
    import openpyxl
except ImportError:
    print("[ERROR] Missing openpyxl. Run: pip install openpyxl")
    sys.exit(1)

TOOL_DIR = Path(__file__).resolve().parent
ROOT = TOOL_DIR.parent.parent
XLSX = TOOL_DIR / "多语言.xlsx"
LOCAL_JSON_DIR = TOOL_DIR / "json"
LOCAL_ZH = LOCAL_JSON_DIR / "LanguageZH.json"
LOCAL_EN = LOCAL_JSON_DIR / "LanguageEN.json"
TARGET_DIR = ROOT / "assets" / "GameFrame" / "Json" / "Language"
TARGET_ZH = TARGET_DIR / "LanguageZH.json"
TARGET_EN = TARGET_DIR / "LanguageEN.json"


def _cell_str(value) -> str:
    if value is None:
        return ""
    return str(value).strip()


def _load_old_zh() -> dict[str, str]:
    for path in (LOCAL_ZH, TARGET_ZH):
        if path.is_file():
            with open(path, encoding="utf-8") as f:
                return json.load(f)
    return {}


def load_xlsx() -> tuple[list[str], OrderedDict[str, str], OrderedDict[str, str]]:
    if not XLSX.is_file():
        print(f"[ERROR] Excel not found: {XLSX}")
        sys.exit(1)

    wb = openpyxl.load_workbook(XLSX, read_only=True, data_only=True)
    ws = wb.active
    rows = list(ws.iter_rows(values_only=True))
    wb.close()

    if not rows:
        print("[ERROR] Excel is empty")
        sys.exit(1)

    header = [_cell_str(c) for c in rows[0]]
    col_key, col_zh, col_en = 0, 1, 2
    for i, h in enumerate(header):
        hu = h.upper()
        if hu == "KEY":
            col_key = i
        elif hu == "ZH":
            col_zh = i
        elif hu == "EN":
            col_en = i

    old_zh = _load_old_zh()
    zh: OrderedDict[str, str] = OrderedDict()
    en: OrderedDict[str, str] = OrderedDict()
    keys: list[str] = []

    for row in rows[1:]:
        if not row:
            continue
        key = _cell_str(row[col_key] if col_key < len(row) else None)
        if not key:
            continue
        z = _cell_str(row[col_zh] if col_zh < len(row) else None)
        e = _cell_str(row[col_en] if col_en < len(row) else None)
        if key not in zh and key not in en:
            keys.append(key)
        if z:
            zh[key] = z
        elif key in old_zh and _cell_str(old_zh[key]):
            zh[key] = old_zh[key]
        if e:
            en[key] = e

    return keys, zh, en


def write_json(path: Path, data: OrderedDict[str, str]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        json.dump(data, f, ensure_ascii=False, indent=4)
        f.write("\n")


def copy_to_assets(local: Path, target: Path) -> None:
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(local, target)


def main() -> int:
    keys, zh, en = load_xlsx()
    missing_zh = [k for k in keys if k not in zh]
    missing_en = [k for k in keys if k not in en]

    if missing_zh:
        print("[WARN] Missing ZH, skipped:", ", ".join(missing_zh[:10]))
        if len(missing_zh) > 10:
            print(f"       ... total {len(missing_zh)}")
    if missing_en:
        print("[WARN] Missing EN, skipped:", ", ".join(missing_en[:10]))
        if len(missing_en) > 10:
            print(f"       ... total {len(missing_en)}")

    # Step 1: generate under tool/多语言/json/
    write_json(LOCAL_ZH, zh)
    write_json(LOCAL_EN, en)
    print(f"[OK] Excel rows: {len(keys)}")
    print(f"     LanguageZH.json: {len(zh)} -> {LOCAL_ZH}")
    print(f"     LanguageEN.json: {len(en)} -> {LOCAL_EN}")

    # Step 2: copy to assets
    copy_to_assets(LOCAL_ZH, TARGET_ZH)
    copy_to_assets(LOCAL_EN, TARGET_EN)
    print(f"[OK] Copied to assets:")
    print(f"     {TARGET_ZH}")
    print(f"     {TARGET_EN}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
