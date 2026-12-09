"""Schemas for image type detection, live object scanning, and health checks."""

from typing import Literal, Optional
from pydantic import BaseModel, Field


class BoundingBox(BaseModel):
    """Normalized bounding box coordinates in [0.0, 1.0]."""

    x: float = Field(ge=0.0, le=1.0)
    y: float = Field(ge=0.0, le=1.0)
    width: float = Field(ge=0.0, le=1.0)
    height: float = Field(ge=0.0, le=1.0)


class DetectionItem(BaseModel):
    """A single detected object or visual tag."""

    label: str
    category: str
    confidence: float = Field(ge=0.0, le=1.0)
    bbox: Optional[BoundingBox] = None


class DetectionResponse(BaseModel):
    """Response returned by /detect/upload and /detect/live endpoints."""

    scan_id: str
    mode: Literal["upload", "live"]
    image_type: str
    confidence: float = Field(ge=0.0, le=1.0)
    mime_type: str
    resolution: str
    detections: list[DetectionItem]


class CategoryInfo(BaseModel):
    """Supported image classification taxonomy entry."""

    slug: str
    name: str
    description: str


class HealthResponse(BaseModel):
    """Service liveness and readiness status."""

    status: str
    service: str
    version: str
    environment: str
