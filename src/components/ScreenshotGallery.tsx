// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React, { useState, useMemo, useRef } from 'react';
import { Maximize2, Monitor, Smartphone, Grid2x2 } from 'lucide-react';
import { CURATED_SCREENSHOTS } from '../constants/screenshots';
import type { ScreenshotPlatform } from '../types/phaseform';

interface ScreenshotGalleryProps {
  onOpenLightbox: (screenshotId: string) => void;
}

type GalleryFilter = 'all' | ScreenshotPlatform;

const FILTER_TABS: {
  id: GalleryFilter;
  label: string;
  count: number;
  accent: string;
}[] = [
  { id: 'all', label: 'All Captures', count: CURATED_SCREENSHOTS.length, accent: '#06B6D4' },
  {
    id: 'daw',
    label: 'PhaseForm Studio DAW',
    count: CURATED_SCREENSHOTS.filter((s) => s.platform === 'daw').length,
    accent: '#06B6D4',
  },
  {
    id: 'midi',
    label: 'PhaseForm MIDI Deck',
    count: CURATED_SCREENSHOTS.filter((s) => s.platform === 'midi').length,
    accent: '#F59E0B',
  },
];

export const ScreenshotGallery: React.FC<ScreenshotGalleryProps> = ({
  onOpenLightbox,
}) => {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visibleShots = useMemo(
    () =>
      filter === 'all'
        ? CURATED_SCREENSHOTS
        : CURATED_SCREENSHOTS.filter((shot) => shot.platform === filter),
    [filter]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = FILTER_TABS.findIndex((t) => t.id === filter);
    if (idx < 0) return;
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % FILTER_TABS.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + FILTER_TABS.length) % FILTER_TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = FILTER_TABS.length - 1;
    else return;
    e.preventDefault();
    setFilter(FILTER_TABS[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <section
      id="gallery"
      className="w-full py-16 sm:py-20 bg-[#080A0F] border-b border-[#1E2534]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        {/* Header & Filter Tablist */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-5 border-b border-[#1E2534]">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#06B6D4] mb-2">
              [04 // CURATED HIGH-DPI PRODUCTION CAPTURES]
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F3F4F6] mb-3">
              Real Unretouched Software &amp; Companion Captures
            </h2>
            <p className="text-sm sm:text-base text-[#8E9BB0] leading-relaxed">
              Curated selection of {CURATED_SCREENSHOTS.length} native high-DPI captures across
              PhaseForm Studio&apos;s CryEngine 5.7.1 PBR workspace, flagship synths, mastering
              racks, 3D turntables, and PhaseForm MIDI Deck Android screens. Click any frame to open
              the zoomable full-screen inspector (supports Left/Right/Esc keys).
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter captures by product"
            {...({ focusgroup: 'tablist nomemory' } as Record<string, string>)}
            onKeyDown={handleKeyDown}
            className="flex items-center gap-1 overflow-x-auto pf-tablist-scroll shrink-0"
          >
            {FILTER_TABS.map((tab, idx) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`gallery-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  {...(selected ? { focusgroupstart: '' } : {})}
                  onClick={() => setFilter(tab.id)}
                  style={{ '--tab-accent': tab.accent } as React.CSSProperties}
                  className={`pf-tab inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono whitespace-nowrap transition-colors cursor-pointer ${
                    selected
                      ? 'text-[#F3F4F6] bg-[#11151E]'
                      : 'text-[#8E9BB0] hover:text-[#F3F4F6]'
                  }`}
                >
                  {tab.id === 'all' && <Grid2x2 className="w-3.5 h-3.5" aria-hidden="true" />}
                  {tab.id === 'daw' && <Monitor className="w-3.5 h-3.5" aria-hidden="true" />}
                  {tab.id === 'midi' && <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{tab.label}</span>
                  <span className="text-[10px] text-[#8E9BB0] tabular-nums">({tab.count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Curated Gallery Grid */}
        <div
          role="tabpanel"
          aria-labelledby={`gallery-tab-${filter}`}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {visibleShots.map((shot) => {
            const isMidi = shot.platform === 'midi';
            const badgeColor = isMidi ? '#F59E0B' : '#06B6D4';
            return (
              <article
                key={shot.id}
                className="rounded-xl border border-[#1E2534] bg-[#11151E] overflow-hidden flex flex-col hover:border-[#06B6D4]/50 transition-colors group"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(shot.id)}
                  aria-label={`Open full-screen lightbox for ${shot.title}`}
                  className="relative block w-full aspect-video bg-[#080A0F] overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
                >
                  <img
                    src={shot.src}
                    alt={shot.title}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full ${
                      shot.orientation === 'portrait'
                        ? 'object-contain bg-[#06080D]'
                        : 'object-cover object-center group-hover:scale-[1.02]'
                    } transition-transform duration-300 block`}
                  />

                  <span
                    className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#080A0F]/90 border border-[#1E2534] text-[10px] font-mono font-semibold"
                    style={{ color: badgeColor }}
                  >
                    {shot.badge}
                  </span>

                  <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#080A0F]/90 border border-[#1E2534] text-[10px] font-mono text-[#F3F4F6] opacity-90 group-hover:border-[#06B6D4]">
                    <Maximize2 className="w-3 h-3 text-[#06B6D4]" aria-hidden="true" />
                    <span>Zoom</span>
                  </span>
                </button>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#F3F4F6] mb-1 leading-snug">
                      {shot.title}
                    </h3>
                    <p className="text-[11px] font-mono text-[#8E9BB0] mb-2">{shot.subtitle}</p>
                    <p className="text-xs text-[#8E9BB0] leading-relaxed line-clamp-3">
                      {shot.caption}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#1E2534] flex items-center justify-between gap-2 font-mono text-[10px] text-[#8E9BB0]">
                    <span className="tabular-nums">
                      {shot.width}×{shot.height} PNG
                    </span>
                    <span className="uppercase" style={{ color: badgeColor }}>
                      {isMidi ? 'Android Companion' : 'Windows x64 DAW'}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
