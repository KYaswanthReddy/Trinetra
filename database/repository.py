"""SQLite repository helper for initializing and querying Trinetra scan history."""

from __future__ import annotations

import sqlite3
from pathlib import Path
from typing import Any

DB_DIR = Path(__file__).resolve().parent
SQLITE_SCHEMA_PATH = DB_DIR / "schema" / "sqlite" / "001_initial_schema.sql"
SEEDS_PATH = DB_DIR / "seeds" / "001_categories.sql"


class ScanRepository:
    """Lightweight persistence layer backed by SQLite."""

    def __init__(self, db_path: str | Path) -> None:
        self.db_path = str(db_path)

    def _connect(self) -> sqlite3.Connection:
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys = ON;")
        return conn

    def initialize(self) -> None:
        """Apply SQLite schema and category seeds."""
        with self._connect() as conn:
            conn.executescript(SQLITE_SCHEMA_PATH.read_text(encoding="utf-8"))
            conn.executescript(SEEDS_PATH.read_text(encoding="utf-8"))

    def save_scan(
        self,
        *,
        scan_id: str,
        mode: str,
        source_platform: str,
        filename: str | None,
        mime_type: str,
        resolution: str,
        detected_image_type: str,
        top_confidence: float,
        detections: list[dict[str, Any]],
    ) -> None:
        """Persist a scan session and its detected object rows."""
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO scan_sessions (
                    id, mode, source_platform, filename, mime_type,
                    resolution, detected_image_type, top_confidence
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    scan_id,
                    mode,
                    source_platform,
                    filename,
                    mime_type,
                    resolution,
                    detected_image_type,
                    top_confidence,
                ),
            )
            for item in detections:
                bbox = item.get("bbox") or {}
                conn.execute(
                    """
                    INSERT INTO detected_objects (
                        scan_id, category_slug, label, confidence,
                        bbox_x, bbox_y, bbox_width, bbox_height
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        scan_id,
                        item.get("category"),
                        item["label"],
                        item["confidence"],
                        bbox.get("x"),
                        bbox.get("y"),
                        bbox.get("width"),
                        bbox.get("height"),
                    ),
                )

    def list_recent_scans(self, limit: int = 20) -> list[dict[str, Any]]:
        """Return recent scan sessions ordered newest first."""
        with self._connect() as conn:
            rows = conn.execute(
                "SELECT * FROM scan_sessions ORDER BY created_at DESC LIMIT ?",
                (limit,),
            ).fetchall()
            return [dict(row) for row in rows]

    def list_categories(self) -> list[dict[str, Any]]:
        """Return seeded image categories."""
        with self._connect() as conn:
            rows = conn.execute(
                "SELECT slug, name, description FROM image_categories ORDER BY id ASC"
            ).fetchall()
            return [dict(row) for row in rows]
