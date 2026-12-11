@echo off
setlocal
cd /d "%~dp0.."
call npm.cmd test
call npm.cmd run test:e2e
