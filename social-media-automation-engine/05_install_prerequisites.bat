@echo off
cd /d "%~dp0"
setlocal enabledelayedexpansion
title Social Media Automation Engine - Prerequisite Installation

echo ===============================================================================
echo     SOCIAL MEDIA AUTOMATION ENGINE - PREREQUISITE INSTALLATION
echo ===============================================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in your PATH.
    echo Please install Node.js from https://nodejs.org before continuing.
    pause
    exit /b 1
)

echo [INFO] Step 1: Installing Playwright package...
call npm install

echo.
echo [INFO] Step 2: Ensuring browser automation binaries are ready...
call npx playwright install chromium

echo.
echo ===============================================================================
echo Prerequisites successfully installed!
echo You can now run 01_setup_and_login.bat to log into your social platforms.
echo ===============================================================================
echo.
pause
