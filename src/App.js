import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { LanguageProvider } from './context/LanguageContext';
import { UIProvider, useUI } from './context/UIContext';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import ServiceDetail from './components/ServiceDetail';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import ArchitectureModal from './components/ArchitectureModal';
import LivePreviewModal from './components/LivePreviewModal';
import './App.css';

function AppShell({ darkTheme, toggleTheme }) {
  const [menuActive, setMenuActive] = useState(false);
  const location = useLocation();
  const { toast } = useUI();

  useEffect(() => {
    setMenuActive(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const toggleMenu = () => setMenuActive((prev) => !prev);

  return (
    <div className="relative min-h-screen bg-[#F6F4EE] text-[#0E1015] dark:bg-[#07080A] dark:text-[#F4F3EF] transition-colors duration-300 selection:bg-[#E07A38]/25 selection:text-[#E07A38]">
      {/* Architectural Grid Hairlines */}
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none fixed inset-0 z-0"
      />

      {/* Ambient SVG Noise Texture */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.025] dark:opacity-[0.04]"
      >
        <filter id="arch-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#arch-noise)" />
      </svg>

      <Header
        menuActive={menuActive}
        darkTheme={darkTheme}
        toggleMenu={toggleMenu}
        toggleTheme={toggleTheme}
      />

      <main className="relative z-10 min-h-[calc(100dvh-160px)]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceId" element={<ServiceDetail />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />

      {/* Global Interactive UX Overlays */}
      <CommandPalette />
      <ArchitectureModal />
      <LivePreviewModal />

      {/* Clipboard / Action Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 end-4 z-50 inline-flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-xl border border-[#10B981]/40 bg-[#0E1015] px-4 py-2.5 font-mono text-xs text-[#F4F3EF] shadow-xl break-words animate-reveal"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
          <span className="break-words">{toast}</span>
        </div>
      )}
    </div>
  );
}

function App() {
  const [darkTheme, setDarkTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkTheme) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
  }, [darkTheme]);

  // Layer 3 Mobile Zoom Lock: block iOS Safari gesture events, multi-touch pinch, and Ctrl+wheel zoom
  useEffect(() => {
    const preventGesture = (e) => e.preventDefault();
    const preventMultiTouch = (e) => {
      if (e.touches && e.touches.length > 1) {
        e.preventDefault();
      }
    };
    const preventCtrlWheel = (e) => {
      if (e.ctrlKey) {
        e.preventDefault();
      }
    };

    document.addEventListener('gesturestart', preventGesture, { passive: false });
    document.addEventListener('gesturechange', preventGesture, { passive: false });
    document.addEventListener('gestureend', preventGesture, { passive: false });
    document.addEventListener('touchstart', preventMultiTouch, { passive: false });
    document.addEventListener('touchmove', preventMultiTouch, { passive: false });
    window.addEventListener('wheel', preventCtrlWheel, { passive: false });

    return () => {
      document.removeEventListener('gesturestart', preventGesture);
      document.removeEventListener('gesturechange', preventGesture);
      document.removeEventListener('gestureend', preventGesture);
      document.removeEventListener('touchstart', preventMultiTouch);
      document.removeEventListener('touchmove', preventMultiTouch);
      window.removeEventListener('wheel', preventCtrlWheel);
    };
  }, []);

  const toggleTheme = () => {
    setDarkTheme((prev) => {
      const next = !prev;
      localStorage.setItem('portfolio-theme', next ? 'dark' : 'light');
      return next;
    });
  };

  return (
    <LanguageProvider>
      <UIProvider darkTheme={darkTheme} toggleTheme={toggleTheme}>
        <AppShell darkTheme={darkTheme} toggleTheme={toggleTheme} />
      </UIProvider>
    </LanguageProvider>
  );
}

export default App;
