# Backend Module Guide (`backend/`)

## Stack
- Python 3.9+ / FastAPI / Uvicorn
- Pydantic v2 schemas (`app/schemas/detection.py`)
- Pillow (`PIL.Image`, `PIL.ImageStat`) for image telemetry & classification

## Structure
- `app/main.py` — Creates the FastAPI app, configures CORS, exposes `GET /health`, and mounts `vision_router`.
- `app/core/config.py` — Environment-driven `Settings` dataclass (`TRINETRA_ENV`, `TRINETRA_PORT`, `TRINETRA_DATABASE_URL`, `TRINETRA_ALLOWED_ORIGINS`).
- `app/api/routes.py` — Upload validation and REST route handlers under `/api/v1`.
- `app/services/classifier.py` — `classify_image_bytes()` extracts dimensions, image format, mean luma, and color stddev to classify uploaded images and live frames.
- `tests/test_classifier.py` — `unittest` suite verifying document, UI screenshot, and live frame classification.
