@echo off
title Customer Storefront (Port 5500)
echo Starting Customer Storefront on http://localhost:5500 ...
cd /d "%~dp0website-user"
python -m http.server 5500
pause
