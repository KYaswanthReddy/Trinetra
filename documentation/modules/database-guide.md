# Database Module Guide (`database/`)

## Schema Overview
Both SQLite (`database/schema/sqlite/001_initial_schema.sql`) and PostgreSQL (`database/schema/postgres/001_initial_schema.sql`) define three normalized tables:

1. **`image_categories`**: Seeded classification taxonomy (`slug`, `name`, `description`).
2. **`scan_sessions`**: Tracks each uploaded or live scan (`id`, `mode`, `source_platform`, `filename`, `mime_type`, `resolution`, `detected_image_type`, `top_confidence`, `created_at`).
3. **`detected_objects`**: Stores individual detected labels, confidence scores, and normalized bounding box coordinates (`bbox_x`, `bbox_y`, `bbox_width`, `bbox_height`) linked via foreign key to `scan_sessions(id)`.

## Seeds & Persistence Helper
- `database/seeds/001_categories.sql` populates the 5 baseline image categories idempotently (`ON CONFLICT (slug) DO NOTHING`).
- `database/repository.py` exposes `ScanRepository` with `initialize()`, `save_scan()`, `list_recent_scans()`, and `list_categories()`.
- `database/test_database.py` verifies schema initialization, seed count, and scan persistence using an isolated temporary SQLite DB.
