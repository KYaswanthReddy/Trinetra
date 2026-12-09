-- Trinetra Relational Database Schema (PostgreSQL)
-- Migration: 001_initial_schema

CREATE TABLE IF NOT EXISTS image_categories (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(64) NOT NULL UNIQUE,
    name VARCHAR(128) NOT NULL,
    description TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS scan_sessions (
    id UUID PRIMARY KEY,
    mode VARCHAR(16) NOT NULL CHECK (mode IN ('upload', 'live')),
    source_platform VARCHAR(16) NOT NULL CHECK (source_platform IN ('web', 'mobile', 'api')),
    filename VARCHAR(255),
    mime_type VARCHAR(64) NOT NULL,
    resolution VARCHAR(32),
    detected_image_type VARCHAR(128) NOT NULL,
    top_confidence DOUBLE PRECISION NOT NULL CHECK (top_confidence >= 0.0 AND top_confidence <= 1.0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS detected_objects (
    id BIGSERIAL PRIMARY KEY,
    scan_id UUID NOT NULL REFERENCES scan_sessions(id) ON DELETE CASCADE,
    category_slug VARCHAR(64) REFERENCES image_categories(slug) ON DELETE SET NULL,
    label VARCHAR(128) NOT NULL,
    confidence DOUBLE PRECISION NOT NULL CHECK (confidence >= 0.0 AND confidence <= 1.0),
    bbox_x DOUBLE PRECISION,
    bbox_y DOUBLE PRECISION,
    bbox_width DOUBLE PRECISION,
    bbox_height DOUBLE PRECISION
);

CREATE INDEX IF NOT EXISTS idx_scan_sessions_created_at ON scan_sessions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_detected_objects_scan_id ON detected_objects(scan_id);
