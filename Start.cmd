@echo off
setlocal

rem Start from the folder containing this script.
cd /d "%~dp0" || exit /b 1

python start.py
if errorlevel 1 (
    pause
    exit /b 1
)
endlocal
