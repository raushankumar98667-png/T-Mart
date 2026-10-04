@echo off
title Owner Dashboard (Port 5501)
echo Starting Owner Dashboard on http://localhost:5501 ...
cd /d "%~dp0website-owner"
python -m http.server 5501
pause
