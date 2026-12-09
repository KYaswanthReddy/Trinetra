"""Unit tests verifying SQLite schema, category seeds, and ScanRepository."""

import tempfile
import unittest
from pathlib import Path

from repository import ScanRepository


class DatabaseRepositoryTests(unittest.TestCase):
    def test_schema_seeds_and_scan_persistence(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            db_file = Path(tmpdir) / "test_trinetra.db"
            repo = ScanRepository(db_file)
            repo.initialize()

            categories = repo.list_categories()
            self.assertEqual(len(categories), 5)

            repo.save_scan(
                scan_id="scan-001",
                mode="upload",
                source_platform="web",
                filename="camera.jpg",
                mime_type="image/jpeg",
                resolution="1280 x 720",
                detected_image_type="Natural Scene / Object Photography",
                top_confidence=0.91,
                detections=[
                    {
                        "category": "hardware-object",
                        "label": "DSLR Camera",
                        "confidence": 0.91,
                        "bbox": {"x": 0.1, "y": 0.2, "width": 0.5, "height": 0.5},
                    }
                ],
            )

            scans = repo.list_recent_scans()
            self.assertEqual(len(scans), 1)
            self.assertEqual(scans[0]["id"], "scan-001")
            self.assertEqual(scans[0]["detected_image_type"], "Natural Scene / Object Photography")


if __name__ == "__main__":
    unittest.main()
