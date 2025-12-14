@echo off
echo ========================================
echo Starting MEDIVISION Backend Server
echo ========================================
cd /d "%~dp0backend"
start "MEDIVISION Backend" cmd /k "node server.js"

timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo Starting MEDIVISION Frontend Server
echo ========================================
cd /d "%~dp0frontend"
start "MEDIVISION Frontend" cmd /k "npm start"

echo.
echo ========================================
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo ========================================
echo.
echo Press any key to exit this window...
pause >nul
