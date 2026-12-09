import React from 'react';
import { Globe, Server, Database, Smartphone } from 'lucide-react';
import './ArchitectureSection.css';

const MODULES = [
  {
    icon: Globe,
    folder: 'frontend/',
    name: 'Web Homepage & Studio',
    stack: 'React 19 · Vite · WebRTC',
    summary:
      'Responsive homepage featuring live browser camera scanning, drag-and-drop image upload, and real-time classification telemetry.',
  },
  {
    icon: Server,
    folder: 'backend/',
    name: 'Vision Inference API',
    stack: 'FastAPI · Python · Pydantic',
    summary:
      'High-speed REST endpoints for live frame inspection, uploaded image classification, health monitoring, and persistence.',
  },
  {
    icon: Database,
    folder: 'database/',
    name: 'Relational Storage Layer',
    stack: 'PostgreSQL · SQLite · SQL',
    summary:
      'Normalized schemas, migrations, and taxonomy seeds storing scan history, detected objects, bounding boxes, and image metadata.',
  },
  {
    icon: Smartphone,
    folder: 'app/',
    name: 'Mobile Companion App',
    stack: 'React Native · Expo',
    summary:
      'Dedicated cross-platform iOS & Android app built for on-device live object scanning and instant gallery image uploads.',
  },
];

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="section">
      <div className="container">
        <div className="section-badge">
          <span>Modular Monorepo</span>
        </div>
        <h2 className="section-title">Decoupled Four-Tier Architecture</h2>
        <p className="section-subtitle">
          Each layer lives in its own isolated folder so web, API, database, and mobile teams
          can evolve and deploy independently.
        </p>

        <div className="arch-grid">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <div key={mod.folder} className="glass-card arch-card">
                <div className="arch-head">
                  <div className="arch-icon">
                    <Icon size={20} />
                  </div>
                  <code className="arch-folder">{mod.folder}</code>
                </div>
                <h3>{mod.name}</h3>
                <span className="arch-stack">{mod.stack}</span>
                <p>{mod.summary}</p>
              </div>
            );
          })}
        </div>

        <div id="mobile-app" className="glass-card mobile-banner">
          <div>
            <span className="section-badge">Mobile Ready</span>
            <h3>Trinetra Mobile App (iOS &amp; Android)</h3>
            <p>
              Scaffolded in <code>app/</code> with Expo &amp; React Native — sharing the exact
              same FastAPI backend and detection taxonomy as the web homepage.
            </p>
          </div>
          <div className="mobile-chips">
            <span>Live Camera Lens</span>
            <span>Gallery Upload</span>
            <span>Scan History Sync</span>
          </div>
        </div>
      </div>
    </section>
  );
}
