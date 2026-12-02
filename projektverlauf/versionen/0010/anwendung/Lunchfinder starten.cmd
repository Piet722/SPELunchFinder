@echo off
setlocal
if not exist "%~dp0index.html" (
  echo Die Datei index.html fehlt. Bitte die Startdatei im Lunchfinder-Ordner lassen.
  pause
  exit /b 1
)
start "" "%~dp0index.html"
exit /b %errorlevel%
