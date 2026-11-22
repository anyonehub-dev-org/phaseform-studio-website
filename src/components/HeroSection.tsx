// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React, { useState, useRef } from 'react';
import {
  ArrowRight,
  Cpu,
  ExternalLink,
  Layers,
  Maximize2,
  Monitor,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { CURATED_SCREENSHOTS, SCREENSHOT_BY_ID } from '../constants/screenshots';
import { CONTACT_INFO } from '../constants/assets';
import type { ScreenshotItem } from '../types/phaseform';

interface HeroSectionProps {
  onScrollToSection: (sectionId: string) => void;
  onOpenLightbox: (screenshotId: string) => void;
}

const DAW_HERO_IDS = [
  'daw-arranger-workspace',
  'daw-32unit-catalog',
  'daw-square4-and-wt3d',
  'daw-shellforge-dr',
] as const;

const MIDI_HERO_IDS = [
  'midi-landscape-mpc-pads',
  'midi-landscape-wavetable-synth',
  'midi-landscape-daw-controller',
] as const;

const TELEMETRY_READOUTS = [
  {
    label: 'DSP & UI ENGINE',
    value: 'C++26 · CryEngine 5.7.1 DX11 PBR',
    sub: '100% GPU-Offloaded UI (100+ FPS)',
    accent: '#06B6D4',
    icon: Cpu,
  },
  {
    label: 'AUDIO SPINE',
    value: '64-Track DAG · Headless JUCE 9.0.5',
    sub: 'AVX2 SIMD · 65,536-Smp Auto-PDC',
    accent: '#F59E0B',
    icon: Layers,
  },
  {
    label: 'PLUGIN ISOLATION',
    value: 'Out-of-Process VST3 & CLAP 1.2',
    sub: '~23 µs Shared-Mem IPC · 1-Click Respawn',
    accent: '#06B6D4',
    icon: ShieldCheck,
  },
  {
    label: 'BUILT-IN HARDWARE',
    value: '32 Units (4×8) + MIDI Deck :9088',
    sub: 'Win 10/11 x64 + Android & Foldables',
    accent: '#F59E0B',
    icon: Sparkles,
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
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      const next = surfaceTab === 'daw' ? 'midi' : 'daw';
      setSurfaceTab(next);
      (next === 'daw' ? dawTabRef : midiTabRef).current?.focus();
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-[#1E2534] bg-[#080A0F] bg-studio-grid overflow-hidden"
    >
      {/* Subtle Studio Edge Accents */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-[32rem] h-[32rem] rounded-full bg-[#06B6D4]/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/5 w-[28rem] h-[28rem] rounded-full bg-[#F59E0B]/7 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6">
        {/* Top Engineering Status Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#8E9BB0] mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#11151E] border border-[#1E2534] text-[#06B6D4]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" aria-hidden="true" />
              ANYONE-HUB LLC
            </span>
            <span className="text-[#2C364A]">/</span>
            <span className="text-[#F59E0B] font-semibold">
              C++26 · CRYENGINE 5.7.1 DX11 PBR · JUCE 9.0.5 AVX2
            </span>
          </div>
          <div className="tabular-nums text-[#8E9BB0]">
            WINDOWS 10/11 x64 WORKSTATION + ANDROID COMPANION
          </div>
        </div>

        {/* Hero Value Proposition */}
        <div className="max-w-4xl mb-8">
          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#F3F4F6] leading-[1.06] mb-5 text-balance">
            Discrete-GPU 3D Hardware DAW.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] via-[#E5EEF7] to-[#F59E0B]">
              Zero-Compromise C++26 Audio Spine.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[#8E9BB0] leading-relaxed max-w-3xl mb-7">
            <strong className="text-[#F3F4F6] font-semibold">PhaseForm Studio</strong> offloads
            100% of its 3D PBR hardware racks, multi-resolution PCM waveforms, and real-time
            spectral metrology directly to your discrete GPU at 100+ FPS—leaving CPU cores strictly
            dedicated to a lock-free 64-track AVX2 DSP engine, crash-isolated VST3/CLAP 1.2
            sandboxing, 32 built-in hardware units, and the{' '}
            <strong className="text-[#F3F4F6] font-semibold">PhaseForm MIDI Deck</strong> Android
            &amp; foldable companion.
          </p>

          {/* Showcase-Only Primary Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onScrollToSection('hardware-suite')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#06B6D4] hover:bg-[#08C7E8] text-[#080A0F] font-mono font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>Explore 32-Unit Suite</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onScrollToSection('gallery')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#11151E] hover:bg-[#161C28] text-[#F3F4F6] border border-[#1E2534] hover:border-[#F59E0B]/60 font-mono font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>Inspect Real Captures</span>
              <span className="text-[#F59E0B] tabular-nums">({CURATED_SCREENSHOTS.length})</span>
            </button>

            <a
              href={`mailto:${CONTACT_INFO.engineerEmail}`}
              className="inline-flex items-center gap-2 px-4 py-3 rounded bg-transparent hover:bg-[#11151E] text-[#8E9BB0] hover:text-[#F3F4F6] border border-[#1E2534] font-mono text-xs transition-colors"
            >
              <span>Lead Engineer: {CONTACT_INFO.engineerEmail}</span>
            </a>
          </div>
        </div>

        {/* Interactive Hardware Showcase Viewport */}
        <div className="rounded-xl border border-[#1E2534] bg-[#11151E] overflow-hidden shadow-2xl mb-8">
          {/* Hardware Bezel Top Control Strip */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-4 py-3 bg-[#0C0F16] border-b border-[#1E2534]">
            {/* Accessible Surface Toggle Tablist */}
            <div
              role="tablist"
              aria-label="Select PhaseForm showcase surface"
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
                style={{ '--tab-accent': '#06B6D4' } as React.CSSProperties}
                className={`pf-tab inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                  surfaceTab === 'daw'
                    ? 'text-[#06B6D4] bg-[#11151E]'
                    : 'text-[#8E9BB0] hover:text-[#F3F4F6]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                <span>PhaseForm Studio DAW</span>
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
                style={{ '--tab-accent': '#F59E0B' } as React.CSSProperties}
                className={`pf-tab inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                  surfaceTab === 'midi'
                    ? 'text-[#F59E0B] bg-[#11151E]'
                    : 'text-[#8E9BB0] hover:text-[#F3F4F6]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>PhaseForm MIDI Deck (Android)</span>
              </button>
            </div>

            {/* Scene Selector Pills + Fullscreen Inspect Button */}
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
                            ? 'bg-[#06B6D4]/15 border-[#06B6D4] text-[#06B6D4]'
                            : 'bg-[#F59E0B]/15 border-[#F59E0B] text-[#F59E0B]'
                          : 'bg-[#11151E] border-[#1E2534] text-[#8E9BB0] hover:text-[#F3F4F6]'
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
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#1E2534] hover:border-[#06B6D4]/60 bg-[#11151E] text-[11px] font-mono text-[#F3F4F6] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3 h-3 text-[#06B6D4]" aria-hidden="true" />
                <span>Inspect Full-Res</span>
              </button>
            </div>
          </div>

          {/* Active Viewport Tabpanel */}
          <div
            role="tabpanel"
            aria-labelledby={surfaceTab === 'daw' ? 'hero-tab-daw' : 'hero-tab-midi'}
          >
            <div className="relative bg-[#080A0F] group">
              <button
                type="button"
                onClick={() => onOpenLightbox(activeShot.id)}
                aria-label={`Open full-resolution lightbox for ${activeShot.title}`}
                className="block w-full text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
              >
                <img
                  src={activeShot.src}
                  alt={activeShot.title}
                  width={activeShot.width}
                  height={activeShot.height}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-auto aspect-video object-contain bg-[#080A0F] block"
                />
              </button>

              {/* Corner Telemetry Badge */}
              <div className="pointer-events-none absolute top-3 left-3 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded bg-[#080A0F]/88 backdrop-blur-md border border-[#1E2534] text-[11px] font-mono">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: surfaceTab === 'daw' ? '#06B6D4' : '#F59E0B',
                  }}
                />
                <span className="text-[#F3F4F6] font-semibold">{activeShot.badge}</span>
                <span className="text-[#2C364A]">|</span>
                <span className="text-[#8E9BB0] tabular-nums">
                  {activeShot.width}×{activeShot.height} LIVE CAPTURE
                </span>
              </div>
            </div>

            {/* Viewport Caption Footer */}
            <div className="px-4 sm:px-6 py-4 bg-[#11151E] border-t border-[#1E2534] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-[#F3F4F6]">
                  {activeShot.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#8E9BB0] mt-1 max-w-4xl leading-relaxed">
                  {activeShot.caption}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {surfaceTab === 'midi' && (
                  <a
                    href={CONTACT_INFO.googlePlayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#F59E0B] hover:bg-[#FBBF24] text-[#080A0F] font-mono font-bold text-[11px] uppercase tracking-wider transition-colors whitespace-nowrap"
                  >
                    <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Get PhaseForm MIDI on Google Play</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
                {activeShot.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-[#080A0F] border border-[#1E2534] text-[10px] font-mono text-[#8E9BB0]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Verified Technical Telemetry Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 font-mono">
          {TELEMETRY_READOUTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="p-4 rounded-lg bg-[#11151E] border border-[#1E2534] flex items-start gap-3"
              >
                <div
                  className="p-2 rounded bg-[#080A0F] border border-[#1E2534] shrink-0"
                  style={{ color: item.accent }}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-wider text-[#8E9BB0]">
                    {item.label}
                  </div>
                  <div className="text-xs sm:text-[13px] font-semibold text-[#F3F4F6] mt-0.5 tabular-nums">
                    {item.value}
                  </div>
                  <div className="text-[11px] text-[#8E9BB0] mt-0.5">{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
