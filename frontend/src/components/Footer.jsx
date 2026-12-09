import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong className="footer-brand">TRINETRA</strong>
          <p className="footer-copy">
            Live Object &amp; Image Type Detection Platform · Decoupled Web, API, DB &amp; Mobile
          </p>
        </div>

        <div className="footer-links">
          <a href="#scanner">Scanner</a>
          <a href="#capabilities">Image Types</a>
          <a href="#architecture">Architecture</a>
          <a
            href="https://github.com/KYaswanthReddy/Trinetra"
            target="_blank"
            rel="noreferrer"
          >
            GitHub Repo
          </a>
        </div>
      </div>
    </footer>
  );
}
