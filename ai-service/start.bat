@echo off
echo Starting Heritage Nexus AI Service...
cd /d "%~dp0"
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
pause
