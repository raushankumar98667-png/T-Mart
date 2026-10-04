@echo off
title Spring Boot Backend (Port 8080)
echo Starting Spring Boot Backend API on http://localhost:8080 ...
cd /d "%~dp0backend-api"
if exist "target\backend-api-1.0.0.jar" (
    "D:\Android Studio\jbr\bin\java.exe" -jar target\backend-api-1.0.0.jar
) else (
    "D:\tools\apache-maven-3.9.16\bin\mvn.cmd" spring-boot:run
)
pause
