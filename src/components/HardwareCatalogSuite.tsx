// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React, { useState, useMemo, useRef } from 'react';
import { Maximize2, Search, Sparkles } from 'lucide-react';
import { HARDWARE_UNITS_32 } from '../constants/catalog';
import { SCREENSHOT_BY_ID } from '../constants/screenshots';
import type { HardwareSuiteTier } from '../types/phaseform';

interface HardwareCatalogSuiteProps {
  onOpenLightbox: (screenshotId: string) => void;
}

type TierFilter = 'all' | HardwareSuiteTier;

const TIER_TABS: { id: TierFilter; label: string; count: number; accent: string }[] = [
  { id: 'all', label: 'All 32 Units', count: 32, accent: '#06B6D4' },
  { id: 'sound-design', label: 'Flagship Sound-Design (8)', count: 8, accent: '#F59E0B' },
  { id: 'mixing-mastering', label: 'Mixing, Spectral & Master (18)', count: 18, accent: '#06B6D4' },
  { id: 'performance-hosting', label: 'Sequencers, Hosting & Live (6)', count: 6, accent: '#F59E0B' },
];

const SPOTLIGHT_CARDS = [
  {
    unitLabel: 'UNITS #01 & #02',
    title: 'PhaseForge WT-3D & Square4 Reactor',
    description:
      'Dual isometric 3D wavetable synthesis with ZDF morphing filters paired with the forged-obsidian Molten Plasma Core bass reactor and 1-Click Multi-Stem Drag-to-Timeline.',
    screenshotId: 'daw-square4-and-wt3d',
  },
  {
    unitLabel: 'UNIT #30 · SHELLFORGE-DR',
    title: '4-Lane Genre Drum & Flow Workstation',
    description:
      'Kick, Snares & Claps, Percs & FX, and Cymbals & Rides engineered for Tearout, Riddim, UKG, Neuro, Hybrid Trap, and Melodic Dubstep with genuine PCM scopes & 1-Click 4-Stem Drag.',
    screenshotId: 'daw-shellforge-dr',
  },
  {
    unitLabel: 'UNIT #31 · ORDNANCE-X1',
    title: '4-Layer Ballistic Tearout Bass Generator',
    description:
      'Crimson-anodized Noise, Transient, Mid, and Sub layers with Flow mutation, <110 Hz phase-locked chest sub anchor, OTT / Clipper / Comb Post-FX deck, and 2-octave 3D keybed.',
    screenshotId: 'daw-ordnance-x1',
  },
  {
    unitLabel: 'UNIT #32 · CHROMAFORGE-32',
    title: 'Color-Bass Spectral Pitch-Mapper',
    description:
      'CNC-milled carbon-violet 2048-point PFFFT phase-vocoder featuring a sunken -9 mm 12-semitone Pitch-Prism waterfall, live MIDI chord input, Purify extraction, and Delta Listen.',
    screenshotId: 'daw-chromaforge-32',
  },
] as const;

export const HardwareCatalogSuite: React.FC<HardwareCatalogSuiteProps> = ({
  onOpenLightbox,
}) => {
  const [activeTier, setActiveTier] = useState<TierFilter>('all');
  const [query, setQuery] = useState('');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const filteredUnits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HARDWARE_UNITS_32.filter((unit) => {
      if (activeTier !== 'all' && unit.tier !== activeTier) return false;
      if (!q) return true;
      return (
        unit.name.toLowerCase().includes(q) ||
        (unit.alias?.toLowerCase().includes(q) ?? false) ||
        unit.summary.toLowerCase().includes(q) ||
        unit.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [activeTier, query]);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = TIER_TABS.findIndex((t) => t.id === activeTier);
    if (idx < 0) return;
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % TIER_TABS.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + TIER_TABS.length) % TIER_TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = TIER_TABS.length - 1;
    else return;
    e.preventDefault();
    setActiveTier(TIER_TABS[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <section
      id="hardware-suite"
      className="w-full py-16 sm:py-20 bg-[#080A0F] border-b border-[#1E2534]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#F59E0B] mb-2">
              [02 // COMPLETE 32-UNIT (4×8) 3D HARDWARE CATALOG]
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F3F4F6] mb-3">
              32 Built-In 3D Hardware Instruments, Spectral FX &amp; Mastering Racks
            </h2>
            <p className="text-sm sm:text-base text-[#8E9BB0] leading-relaxed">
              Every instrument, bus compressor, spectral pitch-mapper, and performance deck is
              natively compiled in C++26 and lit in real-time DirectX 11 PBR—with zero third-party
              plugins required to produce, mix, and master club-ready releases.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenLightbox('daw-32unit-catalog')}
            className="inline-flex items-center gap-2 self-start lg:self-end px-4 py-2.5 rounded border border-[#1E2534] hover:border-[#06B6D4] bg-[#11151E] text-xs font-mono text-[#F3F4F6] transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#06B6D4]" aria-hidden="true" />
            <span>View Full 4×8 Catalog Screenshot</span>
          </button>
        </div>

        {/* 4 Flagship Hardware Spotlight Cards with Real Captures */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          {SPOTLIGHT_CARDS.map((card) => {
            const shot = SCREENSHOT_BY_ID[card.screenshotId];
            if (!shot) return null;
            return (
              <article
                key={card.title}
                className="rounded-xl border border-[#1E2534] bg-[#11151E] overflow-hidden flex flex-col hover:border-[#06B6D4]/50 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(shot.id)}
                  aria-label={`Inspect ${card.title} screenshot in lightbox`}
                  className="relative block w-full bg-[#080A0F] overflow-hidden cursor-zoom-in group"
                >
                  <img
                    src={shot.src}
                    alt={shot.title}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-video object-cover object-center group-hover:scale-[1.015] transition-transform duration-300 block"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#080A0F]/90 border border-[#1E2534] text-[10px] font-mono font-semibold text-[#F59E0B]">
                    {card.unitLabel}
                  </span>
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#F3F4F6] mb-2">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#8E9BB0] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <div className="pt-3 mt-4 border-t border-[#1E2534] flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#8E9BB0]">CryEngine DX11 PBR · Native C++26</span>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(shot.id)}
                      className="text-[#06B6D4] hover:underline cursor-pointer"
                    >
                      Zoom Capture →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Filter Bar & Live Search for All 32 Units */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#1E2534] mb-6">
          <div
            role="tablist"
            aria-label="Filter 32 hardware suite units by category"
            {...({ focusgroup: 'tablist nomemory' } as Record<string, string>)}
            onKeyDown={handleTabKeyDown}
            className="flex items-center gap-1 overflow-x-auto pf-tablist-scroll"
          >
            {TIER_TABS.map((tab, idx) => {
              const selected = activeTier === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`suite-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  {...(selected ? { focusgroupstart: '' } : {})}
                  onClick={() => setActiveTier(tab.id)}
                  style={{ '--tab-accent': tab.accent } as React.CSSProperties}
                  className={`pf-tab px-3.5 py-2 text-xs font-mono whitespace-nowrap transition-colors cursor-pointer ${
                    selected
                      ? 'text-[#F3F4F6] bg-[#11151E]'
                      : 'text-[#8E9BB0] hover:text-[#F3F4F6]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-3.5 h-3.5 text-[#8E9BB0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter 32 units (e.g. PFFFT, Tube, SSL)..."
              aria-label="Filter the 32 built-in hardware units"
              className="w-full pl-9 pr-3 py-2 rounded bg-[#11151E] border border-[#1E2534] focus:border-[#06B6D4] focus:outline-none text-xs font-mono text-[#F3F4F6] placeholder:text-[#8E9BB0]/70"
            />
          </div>
        </div>

        {/* 32-Unit Compact Precision Grid */}
        <div
          role="tabpanel"
          aria-labelledby={`suite-tab-${activeTier}`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5"
        >
          {filteredUnits.map((unit) => {
            const tierAccent =
              unit.tier === 'sound-design'
                ? '#F59E0B'
                : unit.tier === 'mixing-mastering'
                  ? '#06B6D4'
                  : '#F59E0B';
            return (
              <div
                key={unit.number}
                className="p-4 rounded-lg bg-[#11151E] border border-[#1E2534] hover:border-[#2C364A] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] mb-2">
                    <span
                      className="font-bold tabular-nums"
                      style={{ color: tierAccent }}
                    >
                      #{String(unit.number).padStart(2, '0')}
                    </span>
                    {unit.isFlagshipNew ? (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#F59E0B]/15 border border-[#F59E0B]/50 text-[#F59E0B] font-semibold">
                        <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                        NEW
                      </span>
                    ) : unit.alias ? (
                      <span className="text-[#8E9BB0] truncate">{unit.alias}</span>
                    ) : null}
                  </div>

                  <h3 className="text-sm font-bold text-[#F3F4F6] mb-1.5">{unit.name}</h3>
                  <p className="text-xs text-[#8E9BB0] leading-relaxed mb-3">{unit.summary}</p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {unit.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.5 rounded bg-[#080A0F] border border-[#1E2534] text-[10px] font-mono text-[#8E9BB0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {unit.screenshotId && SCREENSHOT_BY_ID[unit.screenshotId] && (
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(unit.screenshotId!)}
                      className="text-[11px] font-mono text-[#06B6D4] hover:underline cursor-pointer"
                    >
                      View Real Capture →
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredUnits.length === 0 && (
          <div className="p-8 text-center rounded-lg border border-[#1E2534] bg-[#11151E] font-mono text-xs text-[#8E9BB0]">
            No hardware units matched &ldquo;{query}&rdquo;. Clear search to view all 32 units.
          </div>
        )}
      </div>
    </section>
  );
};
