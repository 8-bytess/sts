@echo off
echo ========================================================
echo   Starting Seattle Staged To Sell Local Clone Server...
echo ========================================================
echo.
echo Opening browser at http://localhost:8080/
start http://localhost:8080/
python serve.py
pause
