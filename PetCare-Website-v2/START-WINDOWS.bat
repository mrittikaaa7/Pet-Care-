@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (set "PYTHON=python") else (set "PYTHON=py")
%PYTHON% --version
if errorlevel 1 (
  echo Install Python 3.10 or newer from https://www.python.org/downloads/ and try again.
  pause
  exit /b 1
)
if not exist "private\petcare.sqlite3" (
  %PYTHON% server.py setup
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
echo Open http://127.0.0.1:8000/ in your browser.
%PYTHON% server.py serve
pause
