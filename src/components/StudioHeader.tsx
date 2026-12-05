// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React, { useState } from 'react';
import { Mail, Menu, X, Music2 } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO } from '../constants/assets';

interface StudioHeaderProps {
  activeSection: string;
  onScrollToSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'parity', label: 'Win · Mac · Linux' },
  { id: 'architecture', label: 'Why PhaseForm' },
  { id: 'hardware-suite', label: 'Synths & Gear' },
  { id: 'workflows', label: 'Workflows' },
  { id: 'gallery', label: 'Screenshots' },
  { id: 'midi-deck', label: 'Android App' },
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
    <header className="sticky top-0 z-40 w-full bg-[#07090F]/92 backdrop-blur-md border-b border-[#1E2638]">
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
            className="w-8 h-8 sm:w-9 sm:h-9 rounded border border-[#2E3A54] object-cover group-hover:border-[#38BDF8]/70 transition-colors"
          />
          <div className="flex flex-col leading-none">
            <span className="text-sm sm:text-base font-bold tracking-tight text-[#F1F5F9] group-hover:text-[#38BDF8] transition-colors whitespace-nowrap">
              PHASEFORM STUDIO
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#94A3B8] mt-0.5">
              WINDOWS · MACOS · LINUX · ANDROID
            </span>
          </div>
        </a>

        {/* Desktop Single-Row Navigation */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-5 text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]"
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
                    ? 'text-[#38BDF8] border-[#38BDF8] font-semibold'
                    : 'border-transparent hover:text-[#F1F5F9]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Badge + Direct Creator Contact */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden xl:flex items-center gap-2 text-[11px] font-mono text-[#94A3B8] border-r border-[#1E2638] pr-3.5">
            <Music2 className="w-3.5 h-3.5 text-[#A855F7]" aria-hidden="true" />
            <span>100% FREE · ZERO PAYWALLS</span>
          </div>

          <a
            href={`mailto:${CONTACT_INFO.engineerEmail}`}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 bg-[#10141F] hover:bg-[#161C2B] text-[#F1F5F9] border border-[#1E2638] hover:border-[#38BDF8]/60 rounded text-xs font-mono font-medium transition-colors whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>Say Hello</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-studio-nav"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-[#1E2638] bg-[#10141F] text-[#F1F5F9] hover:border-[#38BDF8]/60 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile / Foldable Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-studio-nav"
          className="lg:hidden border-t border-[#1E2638] bg-[#07090F] px-4 py-4 space-y-2 font-mono"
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
                      ? 'bg-[#10141F] border-[#38BDF8] text-[#38BDF8] font-semibold'
                      : 'bg-[#10141F]/60 border-[#1E2638] text-[#94A3B8] hover:text-[#F1F5F9]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <a
            href={`mailto:${CONTACT_INFO.engineerEmail}`}
            className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded border border-[#38BDF8]/50 bg-[#10141F] text-xs text-[#38BDF8] font-semibold"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{CONTACT_INFO.engineerEmail}</span>
          </a>
        </div>
      )}
    </header>
  );
};
