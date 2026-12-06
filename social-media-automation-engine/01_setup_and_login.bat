@echo off
cd /d "%~dp0"
setlocal enabledelayedexpansion
title Social Media Automation Engine - Setup and One Time Login

echo ===============================================================================
echo     SOCIAL MEDIA AUTOMATION ENGINE - ACCOUNT SETUP AND ONE TIME LOGIN
echo ===============================================================================
echo.

:: 1. Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in your PATH.
    echo Please download and install Node.js from https://nodejs.org
    echo After installing Node.js, run this script again.
    echo.
    pause
    exit /b 1
)

:: 2. Check dependencies
if not exist "node_modules" (
    echo [INFO] Local dependencies not detected. Installing Playwright...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] npm install encountered an error.
        pause
        exit /b 1
    )
)

:: 3. Launch interactive login browser session
echo [INFO] Launching persistent browser profile session...
echo [INFO] Tabs will open for Twitter, LinkedIn, Pinterest, and Instagram.
echo.
node lib\verify_sessions.js --open

echo.
echo ===============================================================================
echo Setup session closed. All credentials and cookies are stored securely.
echo You can now run 02_verify_accounts.bat to verify all active connections.
echo ===============================================================================
echo.
pause
