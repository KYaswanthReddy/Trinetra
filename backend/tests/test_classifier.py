"""Unit tests for Trinetra vision classifier and schemas."""

import io
import unittest
from PIL import Image

from app.services.classifier import SUPPORTED_CATEGORIES, classify_image_bytes


def _make_png_bytes(width: int, height: int, color: tuple[int, int, int]) -> bytes:
    buf = io.BytesIO()
    img = Image.new("RGB", (width, height), color=color)
    img.save(buf, format="PNG")
    return buf.getvalue()


class ClassifierTests(unittest.TestCase):
    def test_upload_document_classification(self) -> None:
        raw = _make_png_bytes(800, 1100, (240, 240, 240))
        res = classify_image_bytes(raw, filename="invoice_doc.png", mime_type="image/png", mode="upload")
        self.assertEqual(res.mode, "upload")
        self.assertEqual(res.image_type, "Document / Scanned Page")
        self.assertEqual(res.resolution, "800 x 1100")
        self.assertGreaterEqual(len(res.detections), 1)

    def test_upload_screenshot_classification(self) -> None:
        raw = _make_png_bytes(1440, 900, (18, 24, 42))
        res = classify_image_bytes(raw, filename="dashboard_screen.png", mime_type="image/png", mode="upload")
        self.assertEqual(res.image_type, "Digital UI Screenshot")
        self.assertGreater(res.confidence, 0.8)

    def test_live_camera_frame_classification(self) -> None:
        raw = _make_png_bytes(640, 480, (90, 120, 150))
        res = classify_image_bytes(raw, filename="live-frame.jpg", mime_type="image/jpeg", mode="live")
        self.assertEqual(res.mode, "live")
        self.assertEqual(res.image_type, "Live Camera Object Frame")
        self.assertIsNotNone(res.detections[0].bbox)

    def test_supported_categories_non_empty(self) -> None:
        self.assertGreaterEqual(len(SUPPORTED_CATEGORIES), 5)


if __name__ == "__main__":
    unittest.main()
