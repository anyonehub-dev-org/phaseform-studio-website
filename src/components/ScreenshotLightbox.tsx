// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React, { useEffect, useId, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ScreenshotItem } from '../types/phaseform';

interface ScreenshotLightboxProps {
  screenshots: ScreenshotItem[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onClose: () => void;
}

export const ScreenshotLightbox: React.FC<ScreenshotLightboxProps> = ({
  screenshots,
  activeId,
  onSelect,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const [zoomed, setZoomed] = useState(false);

  const activeIndex = activeId
    ? screenshots.findIndex((shot) => shot.id === activeId)
    : -1;
  const activeShot = activeIndex >= 0 ? screenshots[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeShot) {
      setZoomed(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeShot]);

  useEffect(() => {
    setZoomed(false);
  }, [activeId]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleNativeClose);

    const supportsClosedBy =
      typeof HTMLDialogElement !== 'undefined' &&
      'closedBy' in HTMLDialogElement.prototype;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    if (!supportsClosedBy) {
      dialog.addEventListener('pointerdown', handlePointerDown);
      dialog.addEventListener('pointerup', handlePointerUp);
    }

    return () => {
      dialog.removeEventListener('close', handleNativeClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener('pointerdown', handlePointerDown);
        dialog.removeEventListener('pointerup', handlePointerUp);
      }
    };
  }, [onClose]);

  const navigatePrev = () => {
    if (activeIndex < 0 || screenshots.length === 0) return;
    const prevIdx = (activeIndex - 1 + screenshots.length) % screenshots.length;
    onSelect(screenshots[prevIdx].id);
  };

  const navigateNext = () => {
    if (activeIndex < 0 || screenshots.length === 0) return;
    const nextIdx = (activeIndex + 1) % screenshots.length;
    onSelect(screenshots[nextIdx].id);
  };

  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (!activeShot) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      navigatePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      navigateNext();
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      setZoomed(true);
    } else if (e.key === '-' || e.key === '0') {
      e.preventDefault();
      setZoomed(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      onKeyDown={handleDialogKeyDown}
      className="pf-lightbox"
    >
      {activeShot && (
        <div className="rounded-xl border border-[#2E3A54] bg-[#07090F] shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]">
          {/* Top Inspector Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#10141F] border-b border-[#1E2638]">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="px-2 py-0.5 rounded text-[10px] font-mono font-bold border border-[#1E2638] bg-[#07090F] shrink-0"
                style={{
                  color: activeShot.platform === 'midi' ? '#A855F7' : '#38BDF8',
                }}
              >
                {activeShot.badge}
              </span>
              <h2
                id={titleId}
                className="text-xs sm:text-sm font-bold text-[#F1F5F9] truncate"
              >
                {activeShot.title}
              </h2>
              <span className="hidden md:inline text-[11px] font-mono text-[#94A3B8] tabular-nums shrink-0">
                {activeIndex + 1} / {screenshots.length} · {activeShot.width}×{activeShot.height}
              </span>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-xs shrink-0">
              <button
                type="button"
                onClick={navigatePrev}
                aria-label="Previous capture"
                className="p-2 rounded border border-[#1E2638] bg-[#07090F] hover:border-[#38BDF8] text-[#F1F5F9] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={navigateNext}
                aria-label="Next capture"
                className="p-2 rounded border border-[#1E2638] bg-[#07090F] hover:border-[#38BDF8] text-[#F1F5F9] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Reset zoom to fit' : 'Zoom in to inspect detail'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded border text-[11px] transition-colors cursor-pointer ${
                  zoomed
                    ? 'border-[#A855F7] bg-[#A855F7]/20 text-[#D8B4FE]'
                    : 'border-[#1E2638] bg-[#07090F] text-[#F1F5F9] hover:border-[#38BDF8]'
                }`}
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Fit</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">2× Zoom</span>
                  </>
                )}
              </button>
              {zoomed && (
                <button
                  type="button"
                  onClick={() => setZoomed(false)}
                  aria-label="Reset zoom"
                  className="p-2 rounded border border-[#1E2638] bg-[#07090F] text-[#94A3B8] hover:text-[#F1F5F9] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                ref={closeButtonRef}
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Close lightbox"
                className="p-2 rounded border border-[#1E2638] bg-[#07090F] hover:border-[#F43F5E] text-[#F1F5F9] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* High-Resolution Image Viewport */}
          <div className="flex-1 overflow-auto bg-[#04060B] flex items-center justify-center p-2 sm:p-4">
            <picture className={zoomed ? 'block w-[165%] sm:w-[140%]' : 'contents'}>
              {activeShot.webpSrc && <source srcSet={activeShot.webpSrc} type="image/webp" />}
              <img
                src={activeShot.src}
                alt={activeShot.title}
                width={activeShot.width}
                height={activeShot.height}
                onClick={() => setZoomed((z) => !z)}
                className={
                  zoomed
                    ? 'max-w-none w-full h-auto cursor-zoom-out rounded border border-[#1E2638]'
                    : 'max-h-[68dvh] max-w-full w-auto h-auto object-contain cursor-zoom-in rounded border border-[#1E2638]'
                }
              />
            </picture>
          </div>

          {/* Caption & Keyboard Hint Bar */}
          <div className="px-4 sm:px-6 py-3.5 bg-[#10141F] border-t border-[#1E2638] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono text-[#38BDF8] mb-0.5">
                {activeShot.subtitle}
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed max-w-4xl">
                {activeShot.caption}
              </p>
            </div>
            <div className="text-[10px] font-mono text-[#94A3B8] shrink-0">
              ← / → Navigate · Click Image to Zoom · Esc or Click Backdrop to Close
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
