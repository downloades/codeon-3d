@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 20 or later first. & pause & exit /b 1)
echo Open http://127.0.0.1:8787 in Chrome or Edge.
echo Open the address shown by the server. No login is required.
node server.mjs
pause
