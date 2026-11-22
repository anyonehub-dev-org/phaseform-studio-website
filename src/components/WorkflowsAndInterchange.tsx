// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React from 'react';
import { CheckCircle2, Maximize2 } from 'lucide-react';
import { WORKFLOW_CAPABILITIES } from '../constants/catalog';
import { SCREENSHOT_BY_ID } from '../constants/screenshots';

interface WorkflowsAndInterchangeProps {
  onOpenLightbox: (screenshotId: string) => void;
}

export const WorkflowsAndInterchange: React.FC<WorkflowsAndInterchangeProps> = ({
  onOpenLightbox,
}) => {
  return (
    <section
      id="workflows"
      className="w-full py-16 sm:py-20 bg-[#080A0F] border-b border-[#1E2534]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#06B6D4] mb-2">
            [03 // NEXT-GEN ARRANGER, PIANO ROLL, AI DEMIX &amp; INTERCHANGE]
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F3F4F6] mb-3">
            High-Velocity Studio Workflows Built for Modern Sound Design
          </h2>
          <p className="text-sm sm:text-base text-[#8E9BB0] leading-relaxed">
            From sample-exact WSOLA clip warping, loop-record swipe comping, and non-destructive
            Track Freeze to hybrid ONNX/STFT 4-stem separation, microtonal Piano Roll editing,
            24-dimension MFCC similarity matching, open{' '}
            <code className="text-[#06B6D4] font-mono">.dawproject</code> interchange, and
            zero-cable OBS/Discord broadcasting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {WORKFLOW_CAPABILITIES.map((wf, index) => {
            const shot = SCREENSHOT_BY_ID[wf.screenshotId];
            const accentHex = index % 2 === 0 ? '#06B6D4' : '#F59E0B';
            return (
              <article
                key={wf.id}
                className="rounded-xl border border-[#1E2534] bg-[#11151E] overflow-hidden flex flex-col"
              >
                {shot && (
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(shot.id)}
                    aria-label={`Inspect capture for ${wf.title}`}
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
                    <span
                      className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#080A0F]/90 border border-[#1E2534] text-[10px] font-mono font-bold"
                      style={{ color: accentHex }}
                    >
                      {wf.index}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded bg-[#080A0F]/85 border border-[#1E2534] text-[10px] font-mono text-[#F3F4F6]">
                      <Maximize2 className="w-3 h-3 text-[#06B6D4]" aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  </button>
                )}

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#F3F4F6] mb-2">{wf.title}</h3>
                    <p className="text-xs sm:text-sm text-[#8E9BB0] leading-relaxed mb-4">
                      {wf.summary}
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-4 border-t border-[#1E2534] font-mono text-[11px] text-[#F3F4F6]">
                    {wf.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: accentHex }}
                          aria-hidden="true"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
