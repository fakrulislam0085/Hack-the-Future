@echo off
title PREFLIGHT - keep open
cd /d "%~dp0"
:again
uv run --with mujoco --with numpy python server.py --no-browser
echo Preflight stopped. Starting again...
timeout /t 2 >nul
goto again
