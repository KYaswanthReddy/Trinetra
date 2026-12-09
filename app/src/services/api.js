const API_BASE = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export async function detectUploadedImage(imageUri, fileName = 'upload.jpg') {
  const formData = new FormData();
  formData.append('file', {
    uri: imageUri,
    name: fileName,
    type: 'image/jpeg',
  });

  const response = await fetch(`${API_BASE}/api/v1/detect/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Upload detection failed (${response.status})`);
  }
  return response.json();
}

export async function detectLiveFrame(frameUri) {
  const formData = new FormData();
  formData.append('frame', {
    uri: frameUri,
    name: 'live-frame.jpg',
    type: 'image/jpeg',
  });

  const response = await fetch(`${API_BASE}/api/v1/detect/live`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Live frame detection failed (${response.status})`);
  }
  return response.json();
}
