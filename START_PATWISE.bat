
@echo off
title PathWise Launcher

echo ======================================
echo       STARTING PATHWISE
echo ======================================

cd /d "%~dp0"

echo Starting FastAPI Backend...
start "PathWise Backend" cmd /k "cd /d backend && .venv\Scripts\python.exe -m uvicorn api:app --reload"

echo Starting Next.js Frontend...
start "PathWise Frontend" cmd /k "cd /d frontend && npm run dev"

echo Waiting for servers to start...
timeout /t 8 /nobreak >nul

echo Opening PathWise in browser...
start "" "http://localhost:3000"

echo PathWise launched!
exit