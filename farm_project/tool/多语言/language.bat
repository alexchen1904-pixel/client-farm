@echo off
setlocal EnableExtensions

cd /d "%~dp0"

echo ========================================
echo   Sync: xlsx -^> json\ -^> assets\Language\
echo ========================================
echo.

where python >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python not found. Install Python and add to PATH.
    pause
    exit /b 1
)

python -c "import openpyxl" >nul 2>&1
if errorlevel 1 (
    echo [INFO] Installing openpyxl...
    python -m pip install openpyxl -q
    if errorlevel 1 (
        echo [ERROR] Failed to install openpyxl.
        pause
        exit /b 1
    )
)

python "%~dp0import_language.py"
if errorlevel 1 (
    echo.
    echo [FAILED] Import exited with error.
    pause
    exit /b 1
)

echo.
echo [OK] Import finished.
pause
exit /b 0
