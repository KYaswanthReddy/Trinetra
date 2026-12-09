# Trinetra System Architecture

## Overview
Trinetra ("Three Eyes") is a multi-platform vision intelligence platform built around a decoupled four-tier monorepo:

1. **Web Frontend (`frontend/`)** — React 19 + Vite homepage and interactive vision studio supporting live browser camera feeds (`getUserMedia`) and static image drag-and-drop uploads.
2. **Mobile App (`app/`)** — Expo / React Native client providing native camera scanning (`expo-camera`) and photo gallery uploads (`expo-image-picker`).
3. **Backend API (`backend/`)** — FastAPI Python service exposing `/health`, `/api/v1/detect/upload`, `/api/v1/detect/live`, and `/api/v1/categories`.
4. **Database (`database/`)** — Normalized SQLite & PostgreSQL schemas (`image_categories`, `scan_sessions`, `detected_objects`), initial SQL taxonomy seeds, and a Python `ScanRepository` helper.

## Request & Detection Flow

```text
[Web Browser / Mobile App]
         │
         │  multipart/form-data (image file or live frame)
         ▼
[FastAPI Backend: /api/v1/detect/upload | /api/v1/detect/live]
         │
         │  Pillow inspection + classification pipeline
         ▼
[DetectionResponse JSON] ──▶ [ScanRepository (SQLite / PostgreSQL)]
         │
         ▼
[Frontend HUD / Mobile Results Card]
```
