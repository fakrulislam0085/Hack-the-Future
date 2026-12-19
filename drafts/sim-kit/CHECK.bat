@echo off
cd /d "%~dp0"
echo Press PLAY in the KUKA simulator now. Watching for 30 seconds...
".venv\Scripts\python.exe" live_check.py iisy11.urdf 30
if not "%1"=="nopause" pause
