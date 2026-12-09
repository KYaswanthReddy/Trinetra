"""FastAPI routes for image upload detection, live frame scanning, and taxonomy."""

from fastapi import APIRouter, File, HTTPException, UploadFile

from app.schemas.detection import CategoryInfo, DetectionResponse
from app.services.classifier import SUPPORTED_CATEGORIES, classify_image_bytes

router = APIRouter(prefix="/api/v1", tags=["vision-detection"])


def _validate_image_upload(file: UploadFile) -> str:
    content_type = file.content_type or "application/octet-stream"
    if not content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported media type '{content_type}'. Please upload an image.",
        )
    return content_type


@router.post("/detect/upload", response_model=DetectionResponse)
async def detect_uploaded_image(file: UploadFile = File(...)) -> DetectionResponse:
    """Detect image category and objects for a static uploaded image."""
    mime_type = _validate_image_upload(file)
    raw_bytes = await file.read()
    if not raw_bytes:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    try:
        return classify_image_bytes(
            raw_bytes,
            filename=file.filename or "upload.jpg",
            mime_type=mime_type,
            mode="upload",
        )
    except Exception as exc:
        raise HTTPException(status_code=422, detail=f"Unable to process image: {exc}") from exc


@router.post("/detect/live", response_model=DetectionResponse)
async def detect_live_frame(frame: UploadFile = File(...)) -> DetectionResponse:
    """Detect objects and scene context from a live camera frame."""
    mime_type = _validate_image_upload(frame)
    raw_bytes = await frame.read()
    if not raw_bytes:
        raise HTTPException(status_code=400, detail="Live camera frame is empty.")

    try:
        return classify_image_bytes(
            raw_bytes,
            filename=frame.filename or "live-frame.jpg",
            mime_type=mime_type,
            mode="live",
        )
    except Exception as exc:
        raise HTTPException(status_code=422, detail=f"Unable to decode camera frame: {exc}") from exc


@router.get("/categories", response_model=list[CategoryInfo])
def list_supported_categories() -> list[CategoryInfo]:
    """Return all supported Trinetra image classification categories."""
    return SUPPORTED_CATEGORIES
