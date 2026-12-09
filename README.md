# Trinetra — Live Object & Image Type Detection Platform

**Trinetra** ("Three Eyes") is a multi-platform AI vision system designed to scan objects live via camera or analyze uploaded images to detect and classify image types, objects, and visual categories.

## Project Structure

```text
Trinetra/
├── frontend/        # React + Vite web application (Homepage & Live/Upload Studio)
├── backend/         # FastAPI Python REST & WebSocket vision inference service
├── database/        # PostgreSQL & SQLite relational schemas, migrations, and seeds
├── app/             # React Native (Expo) mobile application for iOS & Android
└── documentation/   # Architecture specs, API docs, module guides, and dated PDF reports
```

## Quick Start

### 1. Frontend (Website)
```bash
cd frontend
npm install
npm run dev
```

### 2. Backend (API)
```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 3. Database (SQLite local dev)
```bash
sqlite3 database/trinetra_dev.db < database/schema/001_initial_schema.sql
sqlite3 database/trinetra_dev.db < database/seeds/001_categories.sql
```

### 4. Mobile App (Expo)
```bash
cd app
npm install
npx expo start
```

## Documentation
See [`documentation/`](documentation/) and [`documentation/reports/Trinetra_Documentation_2026-12-09.pdf`](documentation/reports/Trinetra_Documentation_2026-12-09.pdf) for full architecture, setup, and module documentation.
