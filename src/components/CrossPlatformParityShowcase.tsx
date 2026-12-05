// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Columns2,
  LayoutGrid,
  Maximize2,
  MoveHorizontal,
  RotateCcw,
} from 'lucide-react';
import { PARITY_DOCK_VIEWS, PARITY_OS_META } from '../constants/parity';
import type { ParityOsId } from '../types/phaseform';

interface CrossPlatformParityShowcaseProps {
  onOpenLightbox: (screenshotId: string) => void;
}

type ViewMode = 'slider' | 'grid';

interface OsPair {
  id: string;
  label: string;
  left: ParityOsId;
  right: ParityOsId;
}

const OS_PAIRS: OsPair[] = [
  { id: 'win-mac', label: 'Windows vs. macOS', left: 'windows', right: 'macos' },
  { id: 'win-linux', label: 'Windows vs. Linux', left: 'windows', right: 'linux' },
  { id: 'mac-linux', label: 'macOS vs. Linux', left: 'macos', right: 'linux' },
];

const OS_ORDER: ParityOsId[] = ['windows', 'macos', 'linux'];

export const CrossPlatformParityShowcase: React.FC<
  CrossPlatformParityShowcaseProps
> = ({ onOpenLightbox }) => {
  const [activeDockIndex, setActiveDockIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('slider');
  const [pairId, setPairId] = useState<string>(OS_PAIRS[0].id);
  const [splitPct, setSplitPct] = useState<number>(50);
  const [isDragging, setIsDragging] = useState(false);

  const dockTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeDock = PARITY_DOCK_VIEWS[activeDockIndex] ?? PARITY_DOCK_VIEWS[0];
  const activePair = OS_PAIRS.find((p) => p.id === pairId) ?? OS_PAIRS[0];
  const leftCapture = activeDock.captures[activePair.left];
  const rightCapture = activeDock.captures[activePair.right];

  const handleDockKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    let nextIdx = activeDockIndex;
    if (e.key === 'ArrowRight') {
      nextIdx = (activeDockIndex + 1) % PARITY_DOCK_VIEWS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx =
        (activeDockIndex - 1 + PARITY_DOCK_VIEWS.length) %
        PARITY_DOCK_VIEWS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = PARITY_DOCK_VIEWS.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActiveDockIndex(nextIdx);
    dockTabRefs.current[nextIdx]?.focus();
  };

  const updateSplitFromClientX = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, Math.round(raw * 10) / 10));
    setSplitPct(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  return (
    <section
      id="parity"
      className="w-full py-16 sm:py-20 bg-[#07090F] border-b border-[#1E2638]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#38BDF8] mb-2">
              WINDOWS · MACOS (APPLE SILICON) · LINUX — 100% VISUAL PARITY
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F1F5F9] mb-3">
              5 Tactile 3D Hardware Studios — Identical on Every Operating System
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              No watered-down ports or missing racks. Drag the live split-curtain slider or switch
              to 3-OS side-by-side mode across all 5 verified 1920×1080 hardware studios to see
              exact parity on Windows, macOS, and Linux.
            </p>
          </div>

          {/* View Mode Switcher */}
          <div
            className="inline-flex items-center p-1 rounded-lg bg-[#10141F] border border-[#1E2638] self-start lg:self-end font-mono text-xs shrink-0"
            role="group"
            aria-label="Choose comparison layout mode"
          >
            <button
              type="button"
              onClick={() => setViewMode('slider')}
              aria-pressed={viewMode === 'slider'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded transition-colors cursor-pointer ${
                viewMode === 'slider'
                  ? 'bg-[#2563EB]/25 text-[#38BDF8] border border-[#38BDF8]/50 font-semibold'
                  : 'text-[#94A3B8] hover:text-[#F1F5F9] border border-transparent'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Split Slider</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#A855F7]/25 text-[#D8B4FE] border border-[#A855F7]/50 font-semibold'
                  : 'text-[#94A3B8] hover:text-[#F1F5F9] border border-transparent'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>3-OS Side-by-Side</span>
            </button>
          </div>
        </div>

        {/* Main Interactive Parity Frame */}
        <div className="rounded-xl titanium-panel overflow-hidden shadow-2xl">
          {/* Top Bar: 5 Studio Dock Tabs */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 px-4 py-3 bg-[#0B0E17] border-b border-[#1E2638]">
            <div
              role="tablist"
              aria-label="Switch between all 5 tactile 3D hardware studios"
              {...({ focusgroup: 'tablist nomemory' } as Record<string, string>)}
              onKeyDown={handleDockKeyDown}
              className="flex items-center gap-1 overflow-x-auto pf-tablist-scroll"
            >
              {PARITY_DOCK_VIEWS.map((dock, idx) => {
                const selected = idx === activeDockIndex;
                return (
                  <button
                    key={dock.id}
                    ref={(el) => {
                      dockTabRefs.current[idx] = el;
                    }}
                    id={`parity-dock-tab-${dock.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    {...(selected ? { focusgroupstart: '' } : {})}
                    onClick={() => setActiveDockIndex(idx)}
                    style={{ '--tab-accent': '#38BDF8' } as React.CSSProperties}
                    className={`pf-tab px-3 py-2 text-xs font-mono whitespace-nowrap transition-colors cursor-pointer ${
                      selected
                        ? 'text-[#38BDF8] bg-[#10141F] font-semibold'
                        : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                    }`}
                  >
                    <span className="text-[#94A3B8] mr-1.5">{dock.index}</span>
                    <span>{dock.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Pair Selector (Slider Mode) or Hint (Grid Mode) */}
            {viewMode === 'slider' ? (
              <div className="flex flex-wrap items-center gap-1.5 font-mono">
                {OS_PAIRS.map((pair) => {
                  const active = pair.id === activePair.id;
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      onClick={() => setPairId(pair.id)}
                      className={`px-2.5 py-1.5 rounded text-[11px] border whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#2563EB]/20 border-[#38BDF8] text-[#38BDF8] font-semibold'
                          : 'bg-[#10141F] border-[#1E2638] text-[#94A3B8] hover:text-[#F1F5F9]'
                      }`}
                    >
                      {pair.label}
                    </button>
                  );
                })}
                {Math.round(splitPct) !== 50 && (
                  <button
                    type="button"
                    onClick={() => setSplitPct(50)}
                    aria-label="Reset comparison slider to 50 percent"
                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded border border-[#1E2638] hover:border-[#38BDF8]/60 bg-[#10141F] text-[11px] text-[#94A3B8] hover:text-[#F1F5F9] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>50/50</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="text-[11px] font-mono text-[#94A3B8]">
                Click any OS screen below to inspect full-size 1920×1080 capture
              </div>
            )}
          </div>

          {/* Active Dock Panel */}
          <div
            role="tabpanel"
            aria-labelledby={`parity-dock-tab-${activeDock.id}`}
          >
            {viewMode === 'slider' ? (
              <div className="bg-[#07090F]">
                {/* Split-Curtain Interactive Stage */}
                <div
                  ref={stageRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerEnd}
                  onPointerCancel={handlePointerEnd}
                  className={`relative w-full aspect-video overflow-hidden select-none touch-pan-y bg-[#04060B] ${
                    isDragging ? 'cursor-grabbing' : 'cursor-ew-resize'
                  }`}
                >
                  {/* Right-Side Base OS Image */}
                  <picture className="block w-full h-full">
                    <source srcSet={rightCapture.webpSrc} type="image/webp" />
                    <img
                      src={rightCapture.pngSrc}
                      alt={`${activeDock.title} running on ${rightCapture.label}`}
                      width={activeDock.width}
                      height={activeDock.height}
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-cover block pointer-events-none"
                    />
                  </picture>

                  {/* Left-Side Clipped OS Image */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                  >
                    <picture className="block w-full h-full">
                      <source srcSet={leftCapture.webpSrc} type="image/webp" />
                      <img
                        src={leftCapture.pngSrc}
                        alt={`${activeDock.title} running on ${leftCapture.label}`}
                        width={activeDock.width}
                        height={activeDock.height}
                        decoding="async"
                        draggable={false}
                        className="w-full h-full object-cover block pointer-events-none"
                      />
                    </picture>
                  </div>

                  {/* Floating Left OS Badge */}
                  <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded bg-[#07090F]/90 backdrop-blur-md border border-[#1E2638] text-[11px] font-mono shadow-lg">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: leftCapture.accent }}
                    />
                    <span className="text-[#F1F5F9] font-bold">
                      {leftCapture.label}
                    </span>
                  </div>

                  {/* Floating Right OS Badge */}
                  <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-2 px-3 py-1.5 rounded bg-[#07090F]/90 backdrop-blur-md border border-[#1E2638] text-[11px] font-mono shadow-lg">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: rightCapture.accent }}
                    />
                    <span className="text-[#F1F5F9] font-bold">
                      {rightCapture.label}
                    </span>
                  </div>

                  {/* Split Curtain Line & Grab Handle */}
                  <div
                    className="pointer-events-none absolute inset-y-0 z-10"
                    style={{ left: `${splitPct}%` }}
                  >
                    <div className="w-0.5 h-full -translate-x-1/2 bg-gradient-to-b from-[#38BDF8] via-white to-[#A855F7] shadow-[0_0_16px_rgba(56,189,248,0.85)]" />
                    <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#07090F]/95 border-2 border-[#38BDF8] text-[#F1F5F9] flex items-center justify-center shadow-[0_0_24px_rgba(56,189,248,0.55)]">
                      <MoveHorizontal className="w-4 h-4 sm:w-5 sm:h-5 text-[#38BDF8]" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* Accessible Range Control & Quick Zoom Bar */}
                <div className="px-4 sm:px-6 py-3 bg-[#0B0E17] border-t border-[#1E2638] flex flex-col md:flex-row md:items-center justify-between gap-3 font-mono text-[11px]">
                  <div className="flex items-center gap-3 flex-1 max-w-md">
                    <label
                      htmlFor="parity-split-range"
                      className="text-[#94A3B8] whitespace-nowrap"
                    >
                      Split Position:
                    </label>
                    <input
                      id="parity-split-range"
                      type="range"
                      min={4}
                      max={96}
                      step={1}
                      value={Math.round(splitPct)}
                      onChange={(e) => setSplitPct(Number(e.target.value))}
                      aria-label={`Slide comparison between ${leftCapture.label} and ${rightCapture.label}`}
                      className="w-full accent-[#38BDF8] cursor-pointer"
                    />
                    <span className="text-[#F1F5F9] tabular-nums w-10 text-right">
                      {Math.round(splitPct)}%
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(leftCapture.lightboxId)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#1E2638] hover:border-[#38BDF8] bg-[#10141F] text-[#F1F5F9] transition-colors cursor-pointer"
                    >
                      <Maximize2
                        className="w-3 h-3"
                        style={{ color: leftCapture.accent }}
                        aria-hidden="true"
                      />
                      <span>Zoom {leftCapture.shortLabel}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(rightCapture.lightboxId)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#1E2638] hover:border-[#A855F7] bg-[#10141F] text-[#F1F5F9] transition-colors cursor-pointer"
                    >
                      <Maximize2
                        className="w-3 h-3"
                        style={{ color: rightCapture.accent }}
                        aria-hidden="true"
                      />
                      <span>Zoom {rightCapture.shortLabel}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* 3-OS Side-by-Side Grid Mode */
              <div className="p-4 sm:p-5 bg-[#07090F] grid grid-cols-1 lg:grid-cols-3 gap-4">
                {OS_ORDER.map((osId) => {
                  const cap = activeDock.captures[osId];
                  return (
                    <article
                      key={osId}
                      className="rounded-lg border border-[#1E2638] bg-[#10141F] overflow-hidden flex flex-col hover:border-[#38BDF8]/60 transition-colors group"
                    >
                      <div className="flex items-center justify-between px-3 py-2 bg-[#0B0E17] border-b border-[#1E2638] font-mono text-[11px]">
                        <span className="inline-flex items-center gap-2 font-bold text-[#F1F5F9]">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: cap.accent }}
                          />
                          <span>{cap.label}</span>
                        </span>
                        <span className="text-[10px] text-[#94A3B8]">1920×1080</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenLightbox(cap.lightboxId)}
                        aria-label={`Open full-screen ${cap.label} capture for ${activeDock.title}`}
                        className="relative block w-full aspect-video bg-[#04060B] overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
                      >
                        <picture>
                          <source srcSet={cap.webpSrc} type="image/webp" />
                          <img
                            src={cap.pngSrc}
                            alt={`${activeDock.title} on ${cap.label}`}
                            width={activeDock.width}
                            height={activeDock.height}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300 block"
                          />
                        </picture>
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#07090F]/90 border border-[#1E2638] text-[10px] font-mono text-[#F1F5F9]">
                          <Maximize2
                            className="w-3 h-3"
                            style={{ color: cap.accent }}
                            aria-hidden="true"
                          />
                          <span>Full Screen</span>
                        </span>
                      </button>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Studio Dock Caption Footer */}
            <div className="px-4 sm:px-6 py-4 bg-[#10141F] border-t border-[#1E2638] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#38BDF8]">
                    {activeDock.badge}
                  </span>
                  <span className="text-[#2E3A54]">/</span>
                  <span className="text-[11px] font-mono text-[#94A3B8]">
                    {activeDock.subtitle}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#F1F5F9]">
                  {activeDock.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 max-w-3xl leading-relaxed">
                  {activeDock.caption}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] shrink-0">
                <span className="px-2 py-1 rounded bg-[#07090F] border border-[#1E2638] text-[#38BDF8]">
                  Windows 10/11
                </span>
                <span className="px-2 py-1 rounded bg-[#07090F] border border-[#1E2638] text-[#D8B4FE]">
                  macOS Apple Silicon
                </span>
                <span className="px-2 py-1 rounded bg-[#07090F] border border-[#1E2638] text-[#FDA4AF]">
                  Linux 64-Bit
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Plain-English 3-OS Readiness Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {OS_ORDER.map((osId) => {
            const meta = PARITY_OS_META[osId];
            return (
              <div
                key={meta.id}
                className="p-5 rounded-xl titanium-panel flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] mb-2">
                    <span
                      className="font-bold uppercase tracking-wider"
                      style={{ color: meta.accent }}
                    >
                      {meta.platformTag}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#07090F] border border-[#1E2638] text-[10px] text-[#94A3B8]">
                      100% FREE
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#F1F5F9] mb-2">
                    {meta.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-4">
                    {meta.summary}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-3 border-t border-[#1E2638] font-mono text-[11px] text-[#F1F5F9]">
                  {meta.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: meta.accent }}
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
