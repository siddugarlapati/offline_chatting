@echo off
echo ========================================
echo   SecureChat - Starting Application
echo ========================================
echo.

echo Checking MongoDB...
mongod --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] MongoDB not found! Please install MongoDB first.
    pause
    exit /b 1
)
echo [OK] MongoDB detected

echo.
echo Starting application...
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Press Ctrl+C to stop all servers
echo.

npm run dev
