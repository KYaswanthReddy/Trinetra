-- Trinetra Relational Database Schema (SQLite)
-- Migration: 001_initial_schema

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS image_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS scan_sessions (
    id TEXT PRIMARY KEY,
    mode TEXT NOT NULL CHECK (mode IN ('upload', 'live')),
    source_platform TEXT NOT NULL CHECK (source_platform IN ('web', 'mobile', 'api')),
    filename TEXT,
    mime_type TEXT NOT NULL,
    resolution TEXT,
    detected_image_type TEXT NOT NULL,
    top_confidence REAL NOT NULL CHECK (top_confidence >= 0.0 AND top_confidence <= 1.0),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS detected_objects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    scan_id TEXT NOT NULL,
    category_slug TEXT,
    label TEXT NOT NULL,
    confidence REAL NOT NULL CHECK (confidence >= 0.0 AND confidence <= 1.0),
    bbox_x REAL,
    bbox_y REAL,
    bbox_width REAL,
    bbox_height REAL,
    FOREIGN KEY (scan_id) REFERENCES scan_sessions(id) ON DELETE CASCADE,
    FOREIGN KEY (category_slug) REFERENCES image_categories(slug) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_scan_sessions_created_at ON scan_sessions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_detected_objects_scan_id ON detected_objects(scan_id);
