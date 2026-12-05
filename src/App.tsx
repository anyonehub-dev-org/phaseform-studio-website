// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React, { useState, useCallback, useMemo } from 'react';
import { StudioHeader } from './components/StudioHeader';
import { HeroSection } from './components/HeroSection';
import { CrossPlatformParityShowcase } from './components/CrossPlatformParityShowcase';
import { CoreEngineArchitecture } from './components/CoreEngineArchitecture';
import { HardwareCatalogSuite } from './components/HardwareCatalogSuite';
import { WorkflowsAndInterchange } from './components/WorkflowsAndInterchange';
import { ScreenshotGallery } from './components/ScreenshotGallery';
import { MidiCompanionShowcase } from './components/MidiCompanionShowcase';
import { EngineerContactSection } from './components/EngineerContactSection';
import { StudioFooter } from './components/StudioFooter';
import { ScreenshotLightbox } from './components/ScreenshotLightbox';
import { CURATED_SCREENSHOTS } from './constants/screenshots';
import { PARITY_LIGHTBOX_ITEMS } from './constants/parity';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const allLightboxShots = useMemo(
    () => [...CURATED_SCREENSHOTS, ...PARITY_LIGHTBOX_ITEMS],
    []
  );

  const scrollToSection = useCallback((id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOpenLightbox = useCallback((screenshotId: string) => {
    setLightboxId(screenshotId);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxId(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#07090F] text-[#F1F5F9] flex flex-col font-sans selection:bg-[#38BDF8]/25 selection:text-[#38BDF8]">
      <StudioHeader
        activeSection={activeSection}
        onScrollToSection={scrollToSection}
      />

      <main className="flex-1 w-full">
        <HeroSection
          onScrollToSection={scrollToSection}
          onOpenLightbox={handleOpenLightbox}
        />
        <CrossPlatformParityShowcase onOpenLightbox={handleOpenLightbox} />
        <CoreEngineArchitecture onOpenLightbox={handleOpenLightbox} />
        <HardwareCatalogSuite onOpenLightbox={handleOpenLightbox} />
        <WorkflowsAndInterchange onOpenLightbox={handleOpenLightbox} />
        <ScreenshotGallery onOpenLightbox={handleOpenLightbox} />
        <MidiCompanionShowcase onOpenLightbox={handleOpenLightbox} />
        <EngineerContactSection />
      </main>

      <StudioFooter />

      <ScreenshotLightbox
        screenshots={allLightboxShots}
        activeId={lightboxId}
        onSelect={handleOpenLightbox}
        onClose={handleCloseLightbox}
      />
    </div>
  );
}
