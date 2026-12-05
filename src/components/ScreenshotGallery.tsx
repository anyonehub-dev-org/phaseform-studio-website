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
  { id: 'all', label: 'All Screenshots', count: CURATED_SCREENSHOTS.length, accent: '#38BDF8' },
  {
    id: 'daw',
    label: 'Desktop Studio (Win · Mac · Linux)',
    count: CURATED_SCREENSHOTS.filter((s) => s.platform === 'daw').length,
    accent: '#38BDF8',
  },
  {
    id: 'midi',
    label: 'Android App',
    count: CURATED_SCREENSHOTS.filter((s) => s.platform === 'midi').length,
    accent: '#A855F7',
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
      className="w-full py-16 sm:py-20 bg-[#07090F] border-b border-[#1E2638]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        {/* Header & Filter Tablist */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-5 border-b border-[#1E2638]">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#38BDF8] mb-2">
              INSIDE THE STUDIO
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F1F5F9] mb-3">
              Real In-App Screenshots — Desktop &amp; Android
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              No fake mockups. Click any screenshot below to zoom in full screen and flip through
              with your arrow keys.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter screenshots by platform"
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
                      ? 'text-[#F1F5F9] bg-[#10141F]'
                      : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                  }`}
                >
                  {tab.id === 'all' && <Grid2x2 className="w-3.5 h-3.5" aria-hidden="true" />}
                  {tab.id === 'daw' && <Monitor className="w-3.5 h-3.5" aria-hidden="true" />}
                  {tab.id === 'midi' && <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{tab.label}</span>
                  <span className="text-[10px] text-[#94A3B8] tabular-nums">({tab.count})</span>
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
            const badgeColor = isMidi ? '#A855F7' : '#38BDF8';
            return (
              <article
                key={shot.id}
                className="rounded-xl titanium-panel overflow-hidden flex flex-col hover:border-[#38BDF8]/50 transition-colors group"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(shot.id)}
                  aria-label={`Open full-screen view for ${shot.title}`}
                  className="relative block w-full aspect-video bg-[#07090F] overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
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
                      className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300 block"
                    />
                  </picture>

                  <span
                    className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#07090F]/90 border border-[#1E2638] text-[10px] font-mono font-semibold"
                    style={{ color: badgeColor }}
                  >
                    {shot.badge}
                  </span>

                  <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#07090F]/90 border border-[#1E2638] text-[10px] font-mono text-[#F1F5F9] opacity-90 group-hover:border-[#38BDF8]">
                    <Maximize2 className="w-3 h-3 text-[#38BDF8]" aria-hidden="true" />
                    <span>Zoom</span>
                  </span>
                </button>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#F1F5F9] mb-1 leading-snug">
                      {shot.title}
                    </h3>
                    <p className="text-[11px] font-mono text-[#94A3B8] mb-2">{shot.subtitle}</p>
                    <p className="text-xs text-[#94A3B8] leading-relaxed line-clamp-3">
                      {shot.caption}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#1E2638] flex items-center justify-between gap-2 font-mono text-[10px] text-[#94A3B8]">
                    <span>Click to Expand</span>
                    <span className="uppercase" style={{ color: badgeColor }}>
                      {isMidi ? 'Android Companion' : 'Win · macOS · Linux'}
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
