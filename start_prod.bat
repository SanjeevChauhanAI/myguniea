@echo off
REM Start Vite preview server in background
start "Vite Preview" cmd /k "cd /d %~dp0 && npm run preview"

REM Start Cloudflare Tunnel (update TUNNEL_NAME and PATH_TO_CLOUDFLARED)
REM Replace 'myguinea' with your actual tunnel name and provide the correct path to cloudflared.exe
start "Cloudflare Tunnel" cmd /k "cd /d C:\path\to\cloudflared && cloudflared tunnel run myguinea"

echo Both Vite preview and Cloudflare Tunnel started.
pause
