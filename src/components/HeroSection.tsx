// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React, { useState, useRef } from 'react';
import {
  ArrowRight,
  Disc3,
  ExternalLink,
  Layers,
  Maximize2,
  Monitor,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { CURATED_SCREENSHOTS, SCREENSHOT_BY_ID } from '../constants/screenshots';
import { HARDWARE_UNITS_34 } from '../constants/catalog';
import { CONTACT_INFO } from '../constants/assets';
import type { ScreenshotItem } from '../types/phaseform';

interface HeroSectionProps {
  onScrollToSection: (sectionId: string) => void;
  onOpenLightbox: (screenshotId: string) => void;
}

const DAW_HERO_IDS = [
  'desktop-hero-arranger-pf49',
  'desktop-pf-kontrol8-mixer',
  'desktop-pearl-dd1200',
  'desktop-pf909-rhythm',
] as const;

const MIDI_HERO_IDS = [
  'android-pads-3d',
  'android-split-pf-kontrol8',
  'android-keys-pf49',
] as const;

const PRODUCER_HIGHLIGHTS = [
  {
    label: '5 TACTILE 3D STUDIOS',
    value: 'Win · macOS · Linux Parity',
    sub: 'Same hardware feel & 6 skins on every OS',
    accent: '#38BDF8',
    icon: Sparkles,
  },
  {
    label: `${HARDWARE_UNITS_34.length} BUILT-IN SYNTHS & FX`,
    value: 'Synths, 909 Drums & Decks',
    sub: 'Square4 · FormantGrowl · PF-909 · DD-1200',
    accent: '#F43F5E',
    icon: Disc3,
  },
  {
    label: '862 WAVS · 16 STEMKITS · 21 PACKS',
    value: '5-Stem & Crowd Removal',
    sub: 'Split tracks & clean live festival rips',
    accent: '#A855F7',
    icon: Layers,
  },
  {
    label: '100% FREE · ZERO PAYWALLS',
    value: 'CLAP + Safe VST3 & Android',
    sub: 'Zero subscriptions · wireless QR mobile sync',
    accent: '#38BDF8',
    icon: ShieldCheck,
  },
] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollToSection,
  onOpenLightbox,
}) => {
  const [surfaceTab, setSurfaceTab] = useState<'daw' | 'midi'>('daw');
  const [dawSlideId, setDawSlideId] = useState<string>(DAW_HERO_IDS[0]);
  const [midiSlideId, setMidiSlideId] = useState<string>(MIDI_HERO_IDS[0]);
  const dawTabRef = useRef<HTMLButtonElement | null>(null);
  const midiTabRef = useRef<HTMLButtonElement | null>(null);

  const activeIds = surfaceTab === 'daw' ? DAW_HERO_IDS : MIDI_HERO_IDS;
  const activeId = surfaceTab === 'daw' ? dawSlideId : midiSlideId;
  const activeShot: ScreenshotItem =
    SCREENSHOT_BY_ID[activeId] ?? CURATED_SCREENSHOTS[0];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (
      e.key === 'ArrowRight' ||
      e.key === 'ArrowLeft' ||
      e.key === 'Home' ||
      e.key === 'End'
    ) {
      e.preventDefault();
      const next = surfaceTab === 'daw' ? 'midi' : 'daw';
      setSurfaceTab(next);
      (next === 'daw' ? dawTabRef : midiTabRef).current?.focus();
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-[#1E2638] bg-[#07090F] bg-studio-grid overflow-hidden"
    >
      {/* Subtle Studio Glows */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-[32rem] h-[32rem] rounded-full bg-[#2563EB]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-12 right-1/5 w-[26rem] h-[26rem] rounded-full bg-[#A855F7]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 w-[24rem] h-[24rem] rounded-full bg-[#F43F5E]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6">
        {/* Top Studio Pill */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#94A3B8] mb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#10141F] border border-[#1E2638] text-[#38BDF8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              PHASEFORM STUDIO v2.4
            </span>
            <span className="text-[#2E3A54]">/</span>
            <span className="text-[#A855F7] font-semibold">
              100% FREE · ZERO PAYWALLS · ZERO SUBSCRIPTIONS
            </span>
          </div>
          <div className="text-[#94A3B8]">
            WINDOWS · MACOS (APPLE SILICON) · LINUX + ANDROID COMPANION
          </div>
        </div>

        {/* Hero Value Proposition */}
        <div className="max-w-4xl mb-8">
          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#F1F5F9] leading-[1.06] mb-4 text-balance">
            A 100% Free 3D Music Studio That{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-[#A855F7] to-[#F43F5E]">
              Feels Like Real Hardware.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-3xl mb-6">
            Five tactile 3D hardware studios with identical native parity on{' '}
            <strong className="text-[#F1F5F9]">Windows, macOS (Apple Silicon), and Linux</strong>.
            Build heavyweight drops with <strong className="text-[#F1F5F9]">Square4</strong>,{' '}
            <strong className="text-[#F1F5F9]">FormantGrowl 2D</strong>, and{' '}
            <strong className="text-[#F1F5F9]">PhaseForge</strong>, punch in{' '}
            <strong className="text-[#F1F5F9]">PF-909</strong> drums, scratch on dual{' '}
            <strong className="text-[#F1F5F9]">Pearl DD-1200</strong> vinyl decks, and produce with{' '}
            <strong className="text-[#F1F5F9]">
              862 studio-ready WAVs, 16 StemKits &amp; 21 free in-app packs
            </strong>{' '}
            — completely free, with every synth and pack included.
          </p>

          {/* Showcase-Only Primary Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onScrollToSection('parity')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded bg-gradient-to-r from-[#2563EB] to-[#7C3AED] hover:brightness-110 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_24px_rgba(37,99,235,0.3)]"
            >
              <span>Compare Windows, macOS &amp; Linux Live</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onScrollToSection('hardware-suite')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#10141F] hover:bg-[#161C2B] text-[#F1F5F9] border border-[#1E2638] hover:border-[#A855F7]/70 font-mono font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>Explore {HARDWARE_UNITS_34.length} Built-In Synths &amp; FX</span>
            </button>

            <button
              type="button"
              onClick={() => onScrollToSection('midi-deck')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded bg-transparent hover:bg-[#10141F] text-[#94A3B8] hover:text-[#F1F5F9] border border-[#1E2638] font-mono text-xs transition-colors cursor-pointer"
            >
              <Smartphone className="w-3.5 h-3.5 text-[#A855F7]" aria-hidden="true" />
              <span>Android Companion App</span>
            </button>
          </div>
        </div>

        {/* Interactive Studio Screenshot Viewport */}
        <div className="rounded-xl titanium-panel overflow-hidden shadow-2xl mb-8">
          {/* Top Switcher Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-4 py-3 bg-[#0B0E17] border-b border-[#1E2638]">
            <div
              role="tablist"
              aria-label="Switch between Desktop DAW and Android Companion screenshots"
              {...({ focusgroup: 'tablist nomemory' } as Record<string, string>)}
              onKeyDown={handleTabKeyDown}
              className="flex items-center gap-1 overflow-x-auto pf-tablist-scroll"
            >
              <button
                ref={dawTabRef}
                id="hero-tab-daw"
                type="button"
                role="tab"
                aria-selected={surfaceTab === 'daw'}
                tabIndex={surfaceTab === 'daw' ? 0 : -1}
                {...(surfaceTab === 'daw' ? { focusgroupstart: '' } : {})}
                onClick={() => setSurfaceTab('daw')}
                style={{ '--tab-accent': '#38BDF8' } as React.CSSProperties}
                className={`pf-tab inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                  surfaceTab === 'daw'
                    ? 'text-[#38BDF8] bg-[#10141F]'
                    : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Desktop Studio (Win · Mac · Linux)</span>
              </button>

              <button
                ref={midiTabRef}
                id="hero-tab-midi"
                type="button"
                role="tab"
                aria-selected={surfaceTab === 'midi'}
                tabIndex={surfaceTab === 'midi' ? 0 : -1}
                {...(surfaceTab === 'midi' ? { focusgroupstart: '' } : {})}
                onClick={() => setSurfaceTab('midi')}
                style={{ '--tab-accent': '#A855F7' } as React.CSSProperties}
                className={`pf-tab inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                  surfaceTab === 'midi'
                    ? 'text-[#A855F7] bg-[#10141F]'
                    : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Android Companion</span>
              </button>
            </div>

            {/* Scene Selector Pills + Fullscreen Button */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 overflow-x-auto pf-tablist-scroll">
                {activeIds.map((id, idx) => {
                  const shot = SCREENSHOT_BY_ID[id];
                  if (!shot) return null;
                  const isCurrent = id === activeShot.id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() =>
                        surfaceTab === 'daw' ? setDawSlideId(id) : setMidiSlideId(id)
                      }
                      className={`px-2.5 py-1 rounded text-[11px] font-mono border whitespace-nowrap transition-colors cursor-pointer ${
                        isCurrent
                          ? surfaceTab === 'daw'
                            ? 'bg-[#2563EB]/20 border-[#38BDF8] text-[#38BDF8]'
                            : 'bg-[#A855F7]/20 border-[#A855F7] text-[#D8B4FE]'
                          : 'bg-[#10141F] border-[#1E2638] text-[#94A3B8] hover:text-[#F1F5F9]'
                      }`}
                    >
                      0{idx + 1} · {shot.badge}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onOpenLightbox(activeShot.id)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#1E2638] hover:border-[#38BDF8]/60 bg-[#10141F] text-[11px] font-mono text-[#F1F5F9] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3 h-3 text-[#38BDF8]" aria-hidden="true" />
                <span>Full Screen</span>
              </button>
            </div>
          </div>

          {/* Active Viewport Tabpanel */}
          <div
            role="tabpanel"
            aria-labelledby={surfaceTab === 'daw' ? 'hero-tab-daw' : 'hero-tab-midi'}
          >
            <div className="relative bg-[#07090F] group">
              <button
                type="button"
                onClick={() => onOpenLightbox(activeShot.id)}
                aria-label={`Open full-screen view for ${activeShot.title}`}
                className="block w-full text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
              >
                <picture>
                  {activeShot.webpSrc && (
                    <source srcSet={activeShot.webpSrc} type="image/webp" />
                  )}
                  <img
                    src={activeShot.src}
                    alt={activeShot.title}
                    width={activeShot.width}
                    height={activeShot.height}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-auto aspect-video object-contain bg-[#07090F] block"
                  />
                </picture>
              </button>

              <div className="pointer-events-none absolute top-3 left-3 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded bg-[#07090F]/88 backdrop-blur-md border border-[#1E2638] text-[11px] font-mono">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: surfaceTab === 'daw' ? '#38BDF8' : '#A855F7',
                  }}
                />
                <span className="text-[#F1F5F9] font-semibold">{activeShot.badge}</span>
                <span className="text-[#2E3A54]">|</span>
                <span className="text-[#94A3B8]">ACTUAL IN-APP CAPTURE</span>
              </div>
            </div>

            {/* Viewport Caption Footer */}
            <div className="px-4 sm:px-6 py-4 bg-[#10141F] border-t border-[#1E2638] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-[#F1F5F9]">
                  {activeShot.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 max-w-3xl leading-relaxed">
                  {activeShot.caption}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {surfaceTab === 'midi' && (
                  <a
                    href={CONTACT_INFO.googlePlayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-gradient-to-r from-[#7C3AED] to-[#E11D48] hover:brightness-110 text-white font-mono font-bold text-[11px] uppercase tracking-wider transition-all whitespace-nowrap"
                  >
                    <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Get on Google Play</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
                {activeShot.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-[#07090F] border border-[#1E2638] text-[10px] font-mono text-[#94A3B8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Quick Producer Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 font-mono">
          {PRODUCER_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="p-4 rounded-lg titanium-panel flex items-start gap-3"
              >
                <div
                  className="p-2 rounded bg-[#07090F] border border-[#1E2638] shrink-0"
                  style={{ color: item.accent }}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-wider text-[#94A3B8]">
                    {item.label}
                  </div>
                  <div className="text-xs sm:text-[13px] font-semibold text-[#F1F5F9] mt-0.5">
                    {item.value}
                  </div>
                  <div className="text-[11px] text-[#94A3B8] mt-0.5">{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
