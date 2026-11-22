// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React, { useState } from 'react';
import { Mail, Menu, X, Cpu } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO } from '../constants/assets';

interface StudioHeaderProps {
  activeSection: string;
  onScrollToSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'architecture', label: 'Architecture' },
  { id: 'hardware-suite', label: '32-Unit Suite' },
  { id: 'workflows', label: 'Workflows' },
  { id: 'gallery', label: 'Captures' },
  { id: 'midi-deck', label: 'MIDI Deck' },
  { id: 'contact', label: 'Contact' },
] as const;

export const StudioHeader: React.FC<StudioHeaderProps> = ({
  activeSection,
  onScrollToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (id: string) => {
    setMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#080A0F]/92 backdrop-blur-md border-b border-[#1E2534]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNav('hero');
          }}
          className="flex items-center gap-3 shrink-0 group"
        >
          <img
            src={BRAND_ASSETS.phaseformStudioLogo}
            alt="PhaseForm Studio emblem"
            width={34}
            height={34}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded border border-[#1E2534] object-cover group-hover:border-[#06B6D4]/60 transition-colors"
          />
          <div className="flex flex-col leading-none">
            <span className="text-sm sm:text-base font-bold tracking-tight text-[#F3F4F6] group-hover:text-[#06B6D4] transition-colors whitespace-nowrap">
              PHASEFORM STUDIO
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8E9BB0] mt-0.5">
              C++26 DAW · MIDI DECK
            </span>
          </div>
        </a>

        {/* Desktop Single-Row Navigation */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-6 text-[11px] font-mono uppercase tracking-wider text-[#8E9BB0]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                className={`py-1 transition-colors whitespace-nowrap border-b-2 ${
                  isActive
                    ? 'text-[#06B6D4] border-[#06B6D4] font-semibold'
                    : 'border-transparent hover:text-[#F3F4F6]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Telemetry Badge + Direct Engineer Contact */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden xl:flex items-center gap-2 text-[11px] font-mono text-[#8E9BB0] border-r border-[#1E2534] pr-3.5">
            <Cpu className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
            <span className="tabular-nums">WIN64 · DX11 PBR · ANDROID</span>
          </div>

          <a
            href={`mailto:${CONTACT_INFO.engineerEmail}`}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 bg-[#11151E] hover:bg-[#161C28] text-[#F3F4F6] border border-[#1E2534] hover:border-[#06B6D4]/60 rounded text-xs font-mono font-medium transition-colors whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5 text-[#06B6D4]" aria-hidden="true" />
            <span>Contact Engineer</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-studio-nav"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-[#1E2534] bg-[#11151E] text-[#F3F4F6] hover:border-[#06B6D4]/60 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile / Foldable Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-studio-nav"
          className="lg:hidden border-t border-[#1E2534] bg-[#080A0F] px-4 py-4 space-y-2 font-mono"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  className={`px-3 py-2.5 rounded border text-xs uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[#11151E] border-[#06B6D4] text-[#06B6D4] font-semibold'
                      : 'bg-[#11151E]/60 border-[#1E2534] text-[#8E9BB0] hover:text-[#F3F4F6]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <a
            href={`mailto:${CONTACT_INFO.engineerEmail}`}
            className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded border border-[#06B6D4]/50 bg-[#11151E] text-xs text-[#06B6D4] font-semibold"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{CONTACT_INFO.engineerEmail}</span>
          </a>
        </div>
      )}
    </header>
  );
};
