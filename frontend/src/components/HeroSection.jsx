import React from 'react';
import { Camera, Upload, Sparkles, ShieldCheck, Layers } from 'lucide-react';
import './HeroSection.css';

export default function HeroSection({ onSelectMode }) {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Trinetra Vision Platform v0.1</span>
          </div>

          <h1 className="hero-title">
            Scan Any Object Live.
            <br />
            <span className="gradient-text">Identify Any Image Instantly.</span>
          </h1>

          <p className="hero-description">
            Trinetra combines real-time camera object detection with multi-class image type
            recognition. Point your webcam or mobile lens at an object, or upload any image
            to classify its category, domain, and visual attributes in milliseconds.
          </p>

          <div className="hero-cta-row">
            <a
              href="#scanner"
              className="btn-primary"
              onClick={() => onSelectMode?.('live')}
            >
              <Camera size={18} />
              <span>Start Live Object Scan</span>
            </a>
            <a
              href="#scanner"
              className="btn-secondary"
              onClick={() => onSelectMode?.('upload')}
            >
              <Upload size={18} />
              <span>Upload an Image</span>
            </a>
          </div>

          <div className="hero-metrics">
            <div className="metric-item">
              <span className="metric-value">Live + Upload</span>
              <span className="metric-label">Dual Inference Modes</span>
            </div>
            <div className="metric-divider" />
            <div className="metric-item">
              <span className="metric-value">4-Tier Stack</span>
              <span className="metric-label">Web · API · DB · Mobile</span>
            </div>
            <div className="metric-divider" />
            <div className="metric-item">
              <span className="metric-value">12+ Taxonomies</span>
              <span className="metric-label">Image &amp; Object Classes</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glass-card reticle-card">
            <div className="reticle-header">
              <span className="reticle-dot" />
              <span className="reticle-title">TRINETRA_OPTIC_FEED // LIVE_HUD</span>
              <span className="reticle-fps">60 FPS</span>
            </div>

            <div className="reticle-viewport">
              <div className="scan-beam" />
              <div className="bbox bbox-primary">
                <span className="bbox-tag">OBJECT: DSLR Camera · 96.4%</span>
              </div>
              <div className="bbox bbox-secondary">
                <span className="bbox-tag">TYPE: Hardware / Electronics · 93.1%</span>
              </div>
              <div className="reticle-crosshair" />
            </div>

            <div className="reticle-footer">
              <div className="footer-chip">
                <Layers size={14} />
                <span>Image Type: Product Photography</span>
              </div>
              <div className="footer-chip success">
                <ShieldCheck size={14} />
                <span>Verified Schema</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
