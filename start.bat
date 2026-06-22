@echo off
echo Starting Roma's Kitchen...
cd backend
pip install -r requirements.txt
start "Roma's Kitchen API" cmd /k "uvicorn main:app --reload --port 8000"
cd ..
echo.
echo Backend API running at http://127.0.0.1:8000
echo Open frontend\index.html in your browser, or run: python -m http.server 3000
echo.
cd frontend
start "" python -m http.server 3000
echo Frontend running at http://localhost:3000
pause
