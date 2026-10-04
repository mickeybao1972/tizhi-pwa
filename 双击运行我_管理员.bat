@echo off
REM ============================================================
REM  双击本文件 -> 自动弹出管理员确认框(UAC) -> 点是
REM  然后会自动以管理员身份运行优化脚本
REM ============================================================

cd /d "%~dp0"

echo Requesting administrator rights...
powershell -NoProfile -Command "Start-Process -FilePath '%~dp0solidworks_admin_optimize.bat' -Verb RunAs"

echo.
echo If a UAC popup appeared, click YES.
echo If nothing happened, please tell the assistant.
echo.
pause
