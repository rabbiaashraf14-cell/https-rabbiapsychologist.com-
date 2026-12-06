@echo off
cd /d "%~dp0"
setlocal enabledelayedexpansion
title Social Media Automation Engine - Account Verification

echo ===============================================================================
echo     SOCIAL MEDIA AUTOMATION ENGINE - VERIFY ACTIVE SESSIONS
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

echo [INFO] Checking authentication status across all four platforms...
echo.
node lib\verify_sessions.js

echo.
echo ===============================================================================
echo Verification complete. Review proofs in proofs\session_verification\
echo ===============================================================================
echo.
pause
