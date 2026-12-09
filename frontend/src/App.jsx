import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ScannerPlayground from './components/ScannerPlayground';
import CapabilitiesGrid from './components/CapabilitiesGrid';
import ArchitectureSection from './components/ArchitectureSection';
import Footer from './components/Footer';
import { checkBackendHealth } from './services/visionApi';

export default function App() {
  const [activeMode, setActiveMode] = useState('upload');
  const [apiOnline, setApiOnline] = useState(false);

  useEffect(() => {
    let mounted = true;
    checkBackendHealth().then((ok) => {
      if (mounted) setApiOnline(ok);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      <Navbar apiOnline={apiOnline} onSelectMode={setActiveMode} />
      <main>
        <HeroSection onSelectMode={setActiveMode} />
        <ScannerPlayground activeMode={activeMode} onModeChange={setActiveMode} />
        <CapabilitiesGrid />
        <ArchitectureSection />
      </main>
      <Footer />
    </>
  );
}
