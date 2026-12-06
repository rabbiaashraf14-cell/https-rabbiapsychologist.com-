@echo off
cd /d "%~dp0"
setlocal enabledelayedexpansion
title Social Media Automation Engine - Campaign Dispatcher

echo ===============================================================================
echo     SOCIAL MEDIA AUTOMATION ENGINE - DISPATCH CAMPAIGN
echo ===============================================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in your PATH.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo [INFO] Installing required dependencies...
    call npm install
)

set CAMPAIGN_FILE=%1
if "%CAMPAIGN_FILE%"=="" (
    set CAMPAIGN_FILE=.\campaigns\active_campaign.json
)

echo [INFO] Target Campaign File: %CAMPAIGN_FILE%
echo [INFO] Beginning automated sequential publishing to active platforms...
echo.

node lib\orchestrator.js --campaign "%CAMPAIGN_FILE%" %2 %3 %4 %5

echo.
echo ===============================================================================
echo Dispatch finished. Audit logs saved in results\ and screenshots in proofs\
echo ===============================================================================
echo.
pause
