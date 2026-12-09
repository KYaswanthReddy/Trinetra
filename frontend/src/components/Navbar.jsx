import React from 'react';
import { Camera, Activity } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ apiOnline, onSelectMode }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="Trinetra Home">
          <span className="brand-mark" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="16" stroke="url(#triGrad)" strokeWidth="2.2" />
              <path
                d="M7 18C10.2 12.2 14 9.5 18 9.5C22 9.5 25.8 12.2 29 18C25.8 23.8 22 26.5 18 26.5C14 26.5 10.2 23.8 7 18Z"
                stroke="#22d3ee"
                strokeWidth="1.8"
              />
              <circle cx="18" cy="18" r="4" fill="#22d3ee" />
              <circle cx="18" cy="9.5" r="2.2" fill="#f59e0b" />
              <defs>
                <linearGradient id="triGrad" x1="2" y1="2" x2="34" y2="34">
                  <stop stopColor="#22d3ee" />
                  <stop offset="0.6" stopColor="#6366f1" />
                  <stop offset="1" stopColor="#f59e0b" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="brand-text">
            TRINETRA
            <span className="brand-sub">VISION AI</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#scanner">Live &amp; Upload</a>
          <a href="#capabilities">Image Types</a>
          <a href="#architecture">Architecture</a>
          <a href="#mobile-app">Mobile App</a>
        </nav>

        <div className="nav-actions">
          <div
            className={`status-pill ${apiOnline ? 'online' : 'standby'}`}
            title={
              apiOnline
                ? 'FastAPI Backend Connected'
                : 'Backend offline — Client preview mode active'
            }
          >
            <Activity size={13} />
            <span>{apiOnline ? 'API Connected' : 'Preview Mode'}</span>
          </div>
          <a
            href="#scanner"
            className="btn-primary nav-cta"
            onClick={() => onSelectMode?.('live')}
          >
            <Camera size={16} />
            <span>Launch Scanner</span>
          </a>
        </div>
      </div>
    </header>
  );
}
