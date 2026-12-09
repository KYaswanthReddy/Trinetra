import React from 'react';
import {
  Cpu,
  FileText,
  Car,
  Leaf,
  QrCode,
  Monitor,
} from 'lucide-react';
import './CapabilitiesGrid.css';

const CAPABILITIES = [
  {
    icon: Cpu,
    title: 'Hardware & Everyday Objects',
    category: 'Object Detection',
    description:
      'Recognize laptops, cameras, wearables, tools, and household items live through your webcam or mobile lens.',
  },
  {
    icon: FileText,
    title: 'Documents, Receipts & IDs',
    category: 'Document Vision',
    description:
      'Automatically distinguish scanned documents, invoices, handwritten notes, and printed forms from standard photos.',
  },
  {
    icon: Car,
    title: 'Vehicles & Street Scenes',
    category: 'Mobility & Urban',
    description:
      'Classify cars, motorcycles, bicycles, traffic signs, and outdoor street environments in real time.',
  },
  {
    icon: Leaf,
    title: 'Flora, Fauna & Nature',
    category: 'Natural Imagery',
    description:
      'Identify plants, animals, landscapes, aerial satellite imagery, and natural photography scenes.',
  },
  {
    icon: Monitor,
    title: 'UI Screenshots & Diagrams',
    category: 'Digital Media',
    description:
      'Detect software screenshots, architecture charts, slide decks, and synthetic vector graphics.',
  },
  {
    icon: QrCode,
    title: 'Barcodes, Labels & Packaging',
    category: 'Retail & Logistics',
    description:
      'Spot product packaging, QR markers, shipping labels, and SKU tags for instant inventory workflows.',
  },
];

export default function CapabilitiesGrid() {
  return (
    <section id="capabilities" className="section">
      <div className="container">
        <div className="section-badge">
          <span>Detection Taxonomy</span>
        </div>
        <h2 className="section-title">What Trinetra Detects</h2>
        <p className="section-subtitle">
          Whether streaming live frames or uploading static files, every visual input is
          classified by image type, primary objects, and confidence metrics.
        </p>

        <div className="cap-grid">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <article key={cap.title} className="glass-card cap-card">
                <div className="cap-top">
                  <div className="cap-icon">
                    <Icon size={22} />
                  </div>
                  <span className="cap-category">{cap.category}</span>
                </div>
                <h3>{cap.title}</h3>
                <p>{cap.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
