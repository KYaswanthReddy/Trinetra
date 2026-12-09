# Local Development & Verification Guide

## 1. Frontend Web Homepage
```bash
cd frontend
npm install
npm run dev      # Starts Vite on http://localhost:5173
npm run build    # Production bundle check
```

## 2. Backend API & Unit Tests
```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
python3 -m unittest discover -s tests -v
```

## 3. Database Initialization & Tests
```bash
cd database
python3 -m unittest test_database.py -v
```

## 4. Mobile App (Expo)
```bash
cd app
npm install
npx expo start
```
