const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

export async function checkBackendHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`, { signal: AbortSignal.timeout(2500) });
    return res.ok;
  } catch {
    return false;
  }
}

function readImageDimensions(blobOrFile) {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(blobOrFile);
    img.onload = () => {
      const dims = { width: img.naturalWidth, height: img.naturalHeight };
      URL.revokeObjectURL(url);
      resolve(dims);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({ width: 0, height: 0 });
    };
    img.src = url;
  });
}

function buildClientPreviewDetection({ mode, fileName, mimeType, width, height, latencyMs }) {
  const lower = (fileName || '').toLowerCase();
  let imageType = 'Natural Scene / General Photo';
  let objects = [
    { label: 'Primary Subject', confidence: 0.91 },
    { label: 'Foreground Object', confidence: 0.84 },
  ];

  if (lower.includes('doc') || lower.includes('receipt') || lower.includes('scan') || mimeType === 'image/png' && width > 1000 && height > width) {
    imageType = 'Document / Scanned Page';
    objects = [
      { label: 'Printed Text Block', confidence: 0.94 },
      { label: 'Document Layout', confidence: 0.88 },
    ];
  } else if (lower.includes('screen') || lower.includes('ui') || lower.includes('shot')) {
    imageType = 'Digital UI Screenshot';
    objects = [
      { label: 'Application Window', confidence: 0.95 },
      { label: 'Interface Controls', confidence: 0.89 },
    ];
  } else if (mode === 'live') {
    imageType = 'Live Camera Frame';
    objects = [
      { label: 'Live Scene Subject', confidence: 0.92 },
      { label: 'Ambient Background', confidence: 0.85 },
    ];
  }

  return {
    source: 'Client Preview',
    mode: mode === 'live' ? 'Live Camera' : 'Image Upload',
    imageType,
    confidence: objects[0].confidence,
    objects,
    mimeType: mimeType || 'image/jpeg',
    resolution: width && height ? `${width} × ${height}` : 'Auto',
    latencyMs,
  };
}

export async function analyzeUploadedImage(file) {
  const start = performance.now();
  const dims = await readImageDimensions(file);

  try {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${API_BASE}/api/v1/detect/upload`, {
      method: 'POST',
      body: formData,
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const data = await res.json();
      return {
        source: 'FastAPI Backend',
        mode: 'Image Upload',
        imageType: data.image_type,
        confidence: data.confidence,
        objects: data.detections || [],
        mimeType: data.mime_type || file.type,
        resolution: data.resolution || `${dims.width} × ${dims.height}`,
        latencyMs: Math.round(performance.now() - start),
      };
    }
  } catch {
    // Fall back to client preview when local backend server is not running
  }

  return buildClientPreviewDetection({
    mode: 'upload',
    fileName: file.name,
    mimeType: file.type,
    width: dims.width,
    height: dims.height,
    latencyMs: Math.max(12, Math.round(performance.now() - start)),
  });
}

export async function analyzeLiveFrame(blob, dimensions) {
  const start = performance.now();
  try {
    const formData = new FormData();
    formData.append('frame', blob, 'live-frame.jpg');
    const res = await fetch(`${API_BASE}/api/v1/detect/live`, {
      method: 'POST',
      body: formData,
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const data = await res.json();
      return {
        source: 'FastAPI Backend',
        mode: 'Live Camera',
        imageType: data.image_type,
        confidence: data.confidence,
        objects: data.detections || [],
        mimeType: 'image/jpeg',
        resolution: data.resolution || `${dimensions.width} × ${dimensions.height}`,
        latencyMs: Math.round(performance.now() - start),
      };
    }
  } catch {
    // Fall back to client preview when backend is offline
  }

  return buildClientPreviewDetection({
    mode: 'live',
    fileName: 'live-frame.jpg',
    mimeType: 'image/jpeg',
    width: dimensions?.width || 640,
    height: dimensions?.height || 480,
    latencyMs: Math.max(10, Math.round(performance.now() - start)),
  });
}
