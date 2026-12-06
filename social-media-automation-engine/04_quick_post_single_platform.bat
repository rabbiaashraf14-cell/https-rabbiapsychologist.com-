@echo off
cd /d "%~dp0"
setlocal enabledelayedexpansion
title Social Media Automation Engine - Single Platform Post

echo ===============================================================================
echo     SOCIAL MEDIA AUTOMATION ENGINE - SELECTIVE PLATFORM DISPATCH
echo ===============================================================================
echo.
echo Select target platform:
echo   [1] Twitter / X
echo   [2] LinkedIn
echo   [3] Pinterest
echo   [4] Instagram
echo   [5] All Platforms
echo.
set /p TARGET_CHOICE="Enter selection [1-5]: "

set TARGET_PLATFORM=all
if "%TARGET_CHOICE%"=="1" set TARGET_PLATFORM=twitter
if "%TARGET_CHOICE%"=="2" set TARGET_PLATFORM=linkedin
if "%TARGET_CHOICE%"=="3" set TARGET_PLATFORM=pinterest
if "%TARGET_CHOICE%"=="4" set TARGET_PLATFORM=instagram
if "%TARGET_CHOICE%"=="5" set TARGET_PLATFORM=all

echo.
echo Selected Platform: %TARGET_PLATFORM%
echo.
echo Select campaign file:
echo   [1] Default Active Campaign (campaigns\active_campaign.json)
echo   [2] Single Image Infographic (campaigns\sample_campaign_image.json)
echo   [3] Animated GIF Campaign (campaigns\sample_campaign_gif.json)
echo   [4] Multi Slide Carousel (campaigns\sample_campaign_carousel.json)
echo   [5] Text Only Dispatch (campaigns\sample_campaign_text_only.json)
echo   [6] Custom File Path
echo.
set /p CAMPAIGN_CHOICE="Enter selection [1-6]: "

set TARGET_CAMPAIGN=.\campaigns\active_campaign.json
if "%CAMPAIGN_CHOICE%"=="1" set TARGET_CAMPAIGN=.\campaigns\active_campaign.json
if "%CAMPAIGN_CHOICE%"=="2" set TARGET_CAMPAIGN=.\campaigns\sample_campaign_image.json
if "%CAMPAIGN_CHOICE%"=="3" set TARGET_CAMPAIGN=.\campaigns\sample_campaign_gif.json
if "%CAMPAIGN_CHOICE%"=="4" set TARGET_CAMPAIGN=.\campaigns\sample_campaign_carousel.json
if "%CAMPAIGN_CHOICE%"=="5" set TARGET_CAMPAIGN=.\campaigns\sample_campaign_text_only.json
if "%CAMPAIGN_CHOICE%"=="6" (
    set /p TARGET_CAMPAIGN="Enter custom campaign file path: "
)

echo.
echo ===============================================================================
echo Executing: %TARGET_PLATFORM% using %TARGET_CAMPAIGN%
echo ===============================================================================
echo.

node lib\orchestrator.js --campaign "%TARGET_CAMPAIGN%" --platform "%TARGET_PLATFORM%"

echo.
echo ===============================================================================
echo Operation completed. Audit receipts saved in results\ and proofs in proofs\
echo ===============================================================================
echo.
pause
