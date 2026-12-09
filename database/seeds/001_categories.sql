-- Initial image category taxonomy seeds for Trinetra

INSERT INTO image_categories (slug, name, description) VALUES
    ('hardware-object', 'Hardware & Everyday Objects', 'Electronics, accessories, tools, and physical objects.'),
    ('document-scan', 'Documents, Receipts & Forms', 'High-contrast portrait scans, invoices, and printed pages.'),
    ('ui-screenshot', 'Digital UI Screenshot', 'Desktop or mobile application interfaces and crisp vector graphics.'),
    ('natural-scene', 'Natural Scene & Photography', 'Outdoor landscapes, people, flora, fauna, and general photography.'),
    ('live-stream-frame', 'Live Camera Object Frame', 'Real-time frames captured from webcam or mobile camera feeds.')
ON CONFLICT (slug) DO NOTHING;
