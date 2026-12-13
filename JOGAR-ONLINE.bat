@echo off
chcp 65001 >nul
title Fala, Professor!
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo O modo online precisa do Node.js: https://nodejs.org
  echo Abrindo a versao sem servidor. Carreira e desafio por codigo funcionam normalmente.
  start "" index.html
  pause
  exit /b
)
start "" http://localhost:8080
node server.js
pause
