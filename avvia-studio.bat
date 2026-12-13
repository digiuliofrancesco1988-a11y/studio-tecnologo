@echo off
cd /d "%~dp0"
echo.
echo  Studio Tecnologo Sapienza - codice 011 DSBMC
echo  Su questo PC: http://127.0.0.1:8766/studio/
echo  Dagli altri dispositivi, sulla stessa rete Wi-Fi:
powershell -NoProfile -Command "Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | ForEach-Object { '  http://' + $_.IPAddress + ':8766/studio/' }"
echo.
echo  Porta 8766: studio Tecnologo. Lo studio Senato usa la 8765.
echo  Per chiudere, chiudi questa finestra oppure premi Ctrl+C.
echo.

netstat -ano | findstr ":8766" | findstr "LISTENING" >nul
if %errorlevel%==0 (
  echo  Lo studio Tecnologo e' gia' in esecuzione. Apro solo il browser.
  start "" http://127.0.0.1:8766/studio/index.html
  echo.
  pause
  exit /b 0
)

start "" http://127.0.0.1:8766/studio/index.html
python -m http.server 8766 --bind 0.0.0.0
if errorlevel 1 (
  echo.
  echo  Python non e' partito. Installa Python 3 oppure avvia a mano, da questa cartella:
  echo  python -m http.server 8766 --bind 0.0.0.0
  pause
)
