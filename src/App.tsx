// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React, { useState, useCallback } from 'react';
import { StudioHeader } from './components/StudioHeader';
import { HeroSection } from './components/HeroSection';
import { CoreEngineArchitecture } from './components/CoreEngineArchitecture';
import { HardwareCatalogSuite } from './components/HardwareCatalogSuite';
import { WorkflowsAndInterchange } from './components/WorkflowsAndInterchange';
import { ScreenshotGallery } from './components/ScreenshotGallery';
import { MidiCompanionShowcase } from './components/MidiCompanionShowcase';
import { EngineerContactSection } from './components/EngineerContactSection';
import { StudioFooter } from './components/StudioFooter';
import { ScreenshotLightbox } from './components/ScreenshotLightbox';
import { CURATED_SCREENSHOTS } from './constants/screenshots';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [lightboxId, setLightboxId] = useState<string | null>(null);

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
    <div className="min-h-screen bg-[#080A0F] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#06B6D4]/25 selection:text-[#06B6D4]">
      <StudioHeader
        activeSection={activeSection}
        onScrollToSection={scrollToSection}
      />

      <main className="flex-1 w-full">
        <HeroSection
          onScrollToSection={scrollToSection}
          onOpenLightbox={handleOpenLightbox}
        />
        <CoreEngineArchitecture onOpenLightbox={handleOpenLightbox} />
        <HardwareCatalogSuite onOpenLightbox={handleOpenLightbox} />
        <WorkflowsAndInterchange onOpenLightbox={handleOpenLightbox} />
        <ScreenshotGallery onOpenLightbox={handleOpenLightbox} />
        <MidiCompanionShowcase onOpenLightbox={handleOpenLightbox} />
        <EngineerContactSection />
      </main>

      <StudioFooter />

      <ScreenshotLightbox
        screenshots={CURATED_SCREENSHOTS}
        activeId={lightboxId}
        onSelect={handleOpenLightbox}
        onClose={handleCloseLightbox}
      />
    </div>
  );
}
