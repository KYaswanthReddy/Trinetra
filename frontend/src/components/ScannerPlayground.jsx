import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Upload,
  ScanLine,
  CheckCircle2,
  RefreshCw,
  Image as ImageIcon,
  StopCircle,
} from 'lucide-react';
import { analyzeUploadedImage, analyzeLiveFrame } from '../services/visionApi';
import './ScannerPlayground.css';

export default function ScannerPlayground({ activeMode, onModeChange }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [result, setResult] = useState(null);

  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  useEffect(() => {
    if (activeMode !== 'live' && cameraActive) {
      stopCamera();
    }
  }, [activeMode]);

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }

  async function startCamera() {
    setCameraError('');
    setResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });
    } catch (err) {
      setCameraError(
        'Camera permission denied or no camera available. You can still upload an image to test detection.'
      );
      setCameraActive(false);
    }
  }

  async function captureLiveFrame() {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    setIsScanning(true);
    try {
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
      const detection = await analyzeLiveFrame(blob, {
        width: canvas.width,
        height: canvas.height,
      });
      setResult(detection);
    } finally {
      setIsScanning(false);
    }
  }

  async function handleFileSelect(file) {
    if (!file) return;
    setSelectedFile(file);
    setResult(null);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    setIsScanning(true);
    try {
      const detection = await analyzeUploadedImage(file);
      setResult(detection);
    } finally {
      setIsScanning(false);
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile && droppedFile.type.startsWith('image/')) {
      handleFileSelect(droppedFile);
    }
  }

  return (
    <section id="scanner" className="section">
      <div className="container">
        <div className="scanner-header">
          <div>
            <div className="section-badge">
              <ScanLine size={14} />
              <span>Interactive Vision Studio</span>
            </div>
            <h2 className="section-title">Test Live Scanning or Image Classification</h2>
            <p className="section-subtitle">
              Switch between live camera object scanning and static image upload. Trinetra
              detects the image category, primary subjects, and metadata in real time.
            </p>
          </div>

          <div className="mode-tabs" role="tablist" aria-label="Scanner Mode">
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'upload'}
              className={`mode-tab ${activeMode === 'upload' ? 'active' : ''}`}
              onClick={() => onModeChange('upload')}
            >
              <Upload size={16} />
              <span>Upload Image</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'live'}
              className={`mode-tab ${activeMode === 'live' ? 'active' : ''}`}
              onClick={() => onModeChange('live')}
            >
              <Camera size={16} />
              <span>Live Camera Scan</span>
            </button>
          </div>
        </div>

        <div className="scanner-grid">
          <div className="glass-card scanner-stage">
            {activeMode === 'upload' ? (
              <div
                className="dropzone"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => handleFileSelect(e.target.files?.[0])}
                />

                {previewUrl ? (
                  <div className="preview-wrapper">
                    <img src={previewUrl} alt="Uploaded preview" className="preview-image" />
                    <div className="preview-overlay">
                      <span>{selectedFile?.name}</span>
                      <button
                        type="button"
                        className="btn-secondary small-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          fileInputRef.current?.click();
                        }}
                      >
                        <RefreshCw size={14} /> Change Image
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="dropzone-empty">
                    <div className="dropzone-icon">
                      <ImageIcon size={32} />
                    </div>
                    <h3>Drop an image here or click to browse</h3>
                    <p>Supports PNG, JPG, WEBP, GIF — detects image type &amp; objects</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="live-stage">
                {cameraActive ? (
                  <div className="video-wrapper">
                    <video ref={videoRef} autoPlay playsInline muted className="live-video" />
                    <div className="live-reticle" />
                    <div className="live-controls">
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={captureLiveFrame}
                        disabled={isScanning}
                      >
                        <ScanLine size={16} />
                        <span>{isScanning ? 'Detecting...' : 'Capture & Detect Frame'}</span>
                      </button>
                      <button type="button" className="btn-secondary" onClick={stopCamera}>
                        <StopCircle size={16} />
                        <span>Stop Camera</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="dropzone-empty">
                    <div className="dropzone-icon">
                      <Camera size={32} />
                    </div>
                    <h3>Live Object Scanner Ready</h3>
                    <p>
                      Enable your device camera to scan objects in real time and identify
                      scene types.
                    </p>
                    {cameraError && <p className="camera-error">{cameraError}</p>}
                    <button type="button" className="btn-primary" onClick={startCamera}>
                      <Camera size={16} />
                      <span>Enable Camera Feed</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <aside className="glass-card results-panel">
            <div className="results-header">
              <span className="results-title">Detection Output</span>
              <span className="results-badge">
                {isScanning ? 'Analyzing...' : result ? result.source : 'Awaiting Input'}
              </span>
            </div>

            {result ? (
              <div className="results-body">
                <div className="result-primary-card">
                  <span className="result-label">Detected Image Type</span>
                  <h3 className="result-type">{result.imageType}</h3>
                  <div className="confidence-row">
                    <span>Confidence</span>
                    <strong>{Math.round(result.confidence * 100)}%</strong>
                  </div>
                  <div className="confidence-bar">
                    <div
                      className="confidence-fill"
                      style={{ width: `${Math.round(result.confidence * 100)}%` }}
                    />
                  </div>
                </div>

                <div className="result-section">
                  <span className="result-label">Detected Objects &amp; Tags</span>
                  <div className="tag-list">
                    {result.objects.map((obj, idx) => (
                      <div key={idx} className="object-chip">
                        <CheckCircle2 size={14} />
                        <span>{obj.label}</span>
                        <span className="chip-score">{Math.round(obj.confidence * 100)}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="result-section">
                  <span className="result-label">Image Telemetry</span>
                  <dl className="telemetry-grid">
                    <div>
                      <dt>Mode</dt>
                      <dd>{result.mode}</dd>
                    </div>
                    <div>
                      <dt>Format / MIME</dt>
                      <dd>{result.mimeType || 'image/jpeg'}</dd>
                    </div>
                    <div>
                      <dt>Resolution</dt>
                      <dd>{result.resolution || 'Auto'}</dd>
                    </div>
                    <div>
                      <dt>Latency</dt>
                      <dd>{result.latencyMs} ms</dd>
                    </div>
                  </dl>
                </div>
              </div>
            ) : (
              <div className="results-empty">
                <p>
                  Upload an image or capture a live camera frame to inspect detected objects,
                  image type classification, confidence scores, and telemetry.
                </p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
