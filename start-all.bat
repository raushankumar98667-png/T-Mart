@echo off
title Launch E-Commerce Ecosystem
echo Launching Spring Boot Backend, Customer Storefront, and Owner Portal...
start "Backend API (8080)" cmd /k "call "%~dp0start-backend.bat""
start "Customer Storefront (5500)" cmd /k "call "%~dp0start-user-portal.bat""
start "Owner Dashboard (5501)" cmd /k "call "%~dp0start-owner-portal.bat""
echo All services launched!
echo - Customer Storefront: http://localhost:5500
echo - Owner Dashboard:     http://localhost:5501
echo - Backend REST API:    http://localhost:8080
