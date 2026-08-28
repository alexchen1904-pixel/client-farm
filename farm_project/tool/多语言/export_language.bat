@echo off
setlocal EnableExtensions

cd /d "%~dp0"

echo ========================================
echo   Export: LanguageZH / LanguageEN -^> xlsx
echo ========================================
echo.

where python >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python not found.
    pause
    exit /b 1
)

python -c "import openpyxl" >nul 2>&1
if errorlevel 1 (
    echo [INFO] Installing openpyxl...
    python -m pip install openpyxl -q
)

python "%~dp0export_language.py"
if errorlevel 1 (
    echo [FAILED] Export exited with error.
    pause
    exit /b 1
)

echo [OK] Export finished.
pause
exit /b 0
