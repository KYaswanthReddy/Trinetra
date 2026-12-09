# Trinetra REST API Specification

Base URL (local development): `http://localhost:8000`

## 1. Health Check
- **Method & Path:** `GET /health`
- **Response (`200 OK`):**
```json
{
  "status": "ok",
  "service": "Trinetra Vision API",
  "version": "0.1.0",
  "environment": "development"
}
```

## 2. Detect Uploaded Image
- **Method & Path:** `POST /api/v1/detect/upload`
- **Content-Type:** `multipart/form-data` (`file` field)
- **Response (`200 OK`):**
```json
{
  "scan_id": "uuid-v4",
  "mode": "upload",
  "image_type": "Document / Scanned Page",
  "confidence": 0.94,
  "mime_type": "image/png",
  "resolution": "800 x 1100",
  "detections": [
    {
      "label": "Document Region",
      "category": "document-scan",
      "confidence": 0.94,
      "bbox": { "x": 0.08, "y": 0.06, "width": 0.84, "height": 0.88 }
    }
  ]
}
```

## 3. Detect Live Camera Frame
- **Method & Path:** `POST /api/v1/detect/live`
- **Content-Type:** `multipart/form-data` (`frame` field)
- **Returns:** `DetectionResponse` with `mode: "live"` and bounding boxes.

## 4. List Supported Image Categories
- **Method & Path:** `GET /api/v1/categories`
- **Returns:** Array of `CategoryInfo` objects (`slug`, `name`, `description`).
