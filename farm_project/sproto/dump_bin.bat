@echo off
setlocal EnableExtensions
cd /d "%~dp0"

rem 源协议：放在本目录（D:\farm_client\CocosProj\sproto\c2s.sproto / s2c.sproto）
rem TOOL：使用 %~dp0 并标准化，避免尾反斜杠/拼接差异
set "TOOL=%~dp0"
for %%I in ("%TOOL%") do set "TOOL=%%~fI"
set "OUT=%~dp0..\assets\common"
set "DUMP=%~dp0sprotodump"

if not exist "%TOOL%\c2s.sproto" (
    echo [ERROR] missing: "%TOOL%\c2s.sproto"
    exit /b 1
)
if not exist "%TOOL%\s2c.sproto" (
    echo [ERROR] missing: "%TOOL%\s2c.sproto"
    exit /b 1
)
if not exist "%DUMP%\sprotodump.lua" (
    echo [ERROR] missing sprotodump: "%DUMP%"
    exit /b 1
)

where lua >nul 2>&1
if errorlevel 1 (
    echo [ERROR] lua not in PATH. Install Lua 5.x and luarocks install lpeg.
    exit /b 1
)

rem LUA_PATH: sprotodump scripts + luarocks pure-lua modules
set "LUA_PATH=%DUMP%\?.lua;%DUMP%\?\?.lua;%DUMP%\?\init.lua;%APPDATA%\luarocks\share\lua\5.4\?.lua;;"
rem LUA_CPATH: lpeg.dll from luarocks
set "LUA_CPATH=%APPDATA%\luarocks\lib\lua\5.4\?.dll;%LUA_CPATH%"

cd /d "%DUMP%"

echo c2s.sproto -^> "%OUT%\c2s.bin"
lua sprotodump.lua -spb "%TOOL%\c2s.sproto" -o "%OUT%\c2s.bin"
if errorlevel 1 exit /b 1

echo s2c.sproto -^> "%OUT%\s2c.bin"
lua sprotodump.lua -spb "%TOOL%\s2c.sproto" -o "%OUT%\s2c.bin"
if errorlevel 1 exit /b 1

echo Done: "%OUT%\c2s.bin" and "%OUT%\s2c.bin"
exit /b 0
