import React, { useState, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import BackgroundPattern from './components/BackgroundPattern';
import Intro from './components/Intro';
import Dashboard from './components/Dashboard';
import Lightbox from './components/Lightbox';
import Toast from './components/Toast';
import { getSections } from './constants';
import { SectionId, LightboxState, ToastState } from './types';

function App() {
  const [isIntro, setIsIntro] = useState(true);
  const [activeSectionId, setActiveSectionId] = useState<SectionId>('identity');
  
  const [lightbox, setLightbox] = useState<LightboxState>({ show: false, imageSrc: '' });
  const [toast, setToast] = useState<ToastState>({ show: false, message: '' });

  // Handlers
  const handleImageClick = (src: string) => {
    setLightbox({ show: true, imageSrc: src });
  };

  const handleCopyColor = (hex: string) => {
    navigator.clipboard.writeText(hex).then(() => {
      setToast({ show: true, message: `Copiado: ${hex}` });
      setTimeout(() => setToast(prev => ({ ...prev, show: false })), 2000);
    });
  };

  // Memoize sections to prevent re-creation on render, passing handlers
  const sections = useMemo(() => 
    getSections(handleImageClick, handleCopyColor), 
  []);

  return (
    <div className="relative w-full h-screen text-brand-text font-body overflow-hidden bg-brand-bg">
      <BackgroundPattern />
      
      <AnimatePresence mode="wait">
        {isIntro ? (
          <Intro key="intro" onStart={() => setIsIntro(false)} />
        ) : (
          <Dashboard 
            key="dashboard"
            sections={sections}
            activeSectionId={activeSectionId}
            onSectionChange={setActiveSectionId}
            onExit={() => setIsIntro(true)}
          />
        )}
      </AnimatePresence>

      <Lightbox 
        show={lightbox.show} 
        imageSrc={lightbox.imageSrc} 
        onClose={() => setLightbox(prev => ({ ...prev, show: false }))} 
      />

      <Toast 
        show={toast.show} 
        message={toast.message} 
      />
    </div>
  );
}

export default App;