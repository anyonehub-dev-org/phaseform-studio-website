// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React, { useState, useMemo, useRef } from 'react';
import { Maximize2, Search, Sparkles } from 'lucide-react';
import { HARDWARE_UNITS_34 } from '../constants/catalog';
import { SCREENSHOT_BY_ID } from '../constants/screenshots';
import type { HardwareSuiteTier } from '../types/phaseform';

interface HardwareCatalogSuiteProps {
  onOpenLightbox: (screenshotId: string) => void;
}

type TierFilter = 'all' | HardwareSuiteTier;

const TIER_TABS: { id: TierFilter; label: string; count: number; accent: string }[] = [
  {
    id: 'all',
    label: `All ${HARDWARE_UNITS_34.length} Units`,
    count: HARDWARE_UNITS_34.length,
    accent: '#38BDF8',
  },
  {
    id: 'sound-design',
    label: `Synths & Drums (${HARDWARE_UNITS_34.filter((u) => u.tier === 'sound-design').length})`,
    count: HARDWARE_UNITS_34.filter((u) => u.tier === 'sound-design').length,
    accent: '#F43F5E',
  },
  {
    id: 'mixing-mastering',
    label: `Mixing, Stems & Master (${HARDWARE_UNITS_34.filter((u) => u.tier === 'mixing-mastering').length})`,
    count: HARDWARE_UNITS_34.filter((u) => u.tier === 'mixing-mastering').length,
    accent: '#38BDF8',
  },
  {
    id: 'performance-hosting',
    label: `Controllers, Decks & Tools (${HARDWARE_UNITS_34.filter((u) => u.tier === 'performance-hosting').length})`,
    count: HARDWARE_UNITS_34.filter((u) => u.tier === 'performance-hosting').length,
    accent: '#A855F7',
  },
];

const SPOTLIGHT_CARDS = [
  {
    unitLabel: 'PF-49 · WORKSTATION KEYBED',
    accent: '#38BDF8',
    title: 'PF-49 Keyboard & One-Window Studio',
    description:
      '49 light-guide keys, 12 backlit drum pads, hands-on faders, and an XY morph pad docked right beneath your arrangement on Windows, macOS, and Linux.',
    screenshotId: 'desktop-hero-arranger-pf49',
  },
  {
    unitLabel: 'PF-909 · CLASSIC DRUM MACHINE',
    accent: '#F43F5E',
    title: 'PF-909 16-Step Drum Programming',
    description:
      'Punch in iconic UK Dubstep, House, and Drum & Bass beats on glowing 16-step chase keys with 11 crisp drum voices and 30 live dials.',
    screenshotId: 'desktop-pf909-rhythm',
  },
  {
    unitLabel: 'FORMANTGROWL 2D · TALKING BASS',
    accent: '#A855F7',
    title: 'FormantGrowl 2D Bass & Vocal Growl Rack',
    description:
      'Sweep the center Growl/Morph fader across talking vowel peaks with a live vowel curve and tight club-ready sub bass.',
    screenshotId: 'desktop-formant-growl-2d',
  },
  {
    unitLabel: 'PEARL DD-1200 · VINYL SCRATCHING',
    accent: '#38BDF8',
    title: 'Pearl DD-1200 Dual 3D DJ Turntables',
    description:
      'Drop loops or full tracks onto dual direct-drive 3D vinyl platters (or club CDJ-777 decks), scratch live, and cut across the built-in battle crossfader.',
    screenshotId: 'desktop-pearl-dd1200',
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
    return HARDWARE_UNITS_34.filter((unit) => {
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
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + TIER_TABS.length) % TIER_TABS.length;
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
      className="w-full py-16 sm:py-20 bg-[#07090F] border-b border-[#1E2638]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#A855F7] mb-2">
              {HARDWARE_UNITS_34.length} BUILT-IN INSTRUMENTS, MIXERS &amp; FX — 100% INCLUDED FREE
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F1F5F9] mb-3">
              Heavyweight Synths, Classic 909 Drums, Dual Decks &amp; Pro Mixing
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              Every single unit below ships active and unlocked inside PhaseForm Studio v2.4 with
              zero paywalls — including <strong className="text-[#F1F5F9]">PF-909</strong>,{' '}
              <strong className="text-[#F1F5F9]">PhaseForge WT-3D</strong>,{' '}
              <strong className="text-[#F1F5F9]">Square4 Reactor</strong>,{' '}
              <strong className="text-[#F1F5F9]">FormantGrowl 2D</strong>,{' '}
              <strong className="text-[#F1F5F9]">ShellForge-DR</strong>,{' '}
              <strong className="text-[#F1F5F9]">Ordnance-X1</strong>,{' '}
              <strong className="text-[#F1F5F9]">ChromaForge-32</strong>, and dual{' '}
              <strong className="text-[#F1F5F9]">Pearl DD-1200</strong> turntables.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenLightbox('desktop-armory-vault')}
            className="inline-flex items-center gap-2 self-start lg:self-end px-4 py-2.5 rounded border border-[#1E2638] hover:border-[#38BDF8] bg-[#10141F] text-xs font-mono text-[#F1F5F9] transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>Preview the 21 Free In-App Packs</span>
          </button>
        </div>

        {/* 4 Flagship Spotlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          {SPOTLIGHT_CARDS.map((card) => {
            const shot = SCREENSHOT_BY_ID[card.screenshotId];
            if (!shot) return null;
            return (
              <article
                key={card.title}
                className="rounded-xl titanium-panel overflow-hidden flex flex-col hover:border-[#38BDF8]/50 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(shot.id)}
                  aria-label={`Zoom ${card.title} screenshot`}
                  className="relative block w-full bg-[#07090F] overflow-hidden cursor-zoom-in group"
                >
                  <picture>
                    {shot.webpSrc && <source srcSet={shot.webpSrc} type="image/webp" />}
                    <img
                      src={shot.src}
                      alt={shot.title}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-video object-cover object-center group-hover:scale-[1.015] transition-transform duration-300 block"
                    />
                  </picture>
                  <span
                    className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#07090F]/90 border border-[#1E2638] text-[10px] font-mono font-semibold"
                    style={{ color: card.accent }}
                  >
                    {card.unitLabel}
                  </span>
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#F1F5F9] mb-1.5">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <div className="pt-3 mt-4 border-t border-[#1E2638] flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#94A3B8]">Included Free · Win · Mac · Linux</span>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(shot.id)}
                      className="text-[#38BDF8] hover:underline cursor-pointer"
                    >
                      View Full Size →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Filter Bar & Live Search for All Shipped Units */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#1E2638] mb-6">
          <div
            role="tablist"
            aria-label="Filter built-in instruments and effects by category"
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
                      ? 'text-[#F1F5F9] bg-[#10141F]'
                      : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-3.5 h-3.5 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search synths, drums, FX..."
              aria-label={`Search all ${HARDWARE_UNITS_34.length} built-in synths, drums, and effects`}
              className="w-full pl-9 pr-3 py-2 rounded bg-[#10141F] border border-[#1E2638] focus:border-[#38BDF8] focus:outline-none text-xs font-mono text-[#F1F5F9] placeholder:text-[#94A3B8]/70"
            />
          </div>
        </div>

        {/* Verified Shipped Units Grid */}
        <div
          role="tabpanel"
          aria-labelledby={`suite-tab-${activeTier}`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5"
        >
          {filteredUnits.map((unit) => {
            const tierAccent =
              unit.tier === 'sound-design'
                ? '#F43F5E'
                : unit.tier === 'mixing-mastering'
                  ? '#38BDF8'
                  : '#A855F7';
            return (
              <div
                key={unit.number}
                className="p-4 rounded-lg titanium-panel hover:border-[#2E3A54] transition-colors flex flex-col justify-between"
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
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#A855F7]/15 border border-[#A855F7]/50 text-[#D8B4FE] font-semibold">
                        <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                        FEATURED
                      </span>
                    ) : unit.alias ? (
                      <span className="text-[#94A3B8] truncate">{unit.alias}</span>
                    ) : null}
                  </div>

                  <h3 className="text-sm font-bold text-[#F1F5F9] mb-1.5">{unit.name}</h3>
                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-3">{unit.summary}</p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {unit.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.5 rounded bg-[#07090F] border border-[#1E2638] text-[10px] font-mono text-[#94A3B8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {unit.screenshotId && SCREENSHOT_BY_ID[unit.screenshotId] && (
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(unit.screenshotId!)}
                      className="text-[11px] font-mono text-[#38BDF8] hover:underline cursor-pointer"
                    >
                      See Screenshot →
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredUnits.length === 0 && (
          <div className="p-8 text-center rounded-lg border border-[#1E2638] bg-[#10141F] font-mono text-xs text-[#94A3B8]">
            No gear matched &ldquo;{query}&rdquo;. Clear search to browse all{' '}
            {HARDWARE_UNITS_34.length} units.
          </div>
        )}
      </div>
    </section>
  );
};
