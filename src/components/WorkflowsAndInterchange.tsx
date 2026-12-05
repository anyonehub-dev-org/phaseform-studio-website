// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React from 'react';
import { CheckCircle2, Maximize2 } from 'lucide-react';
import { WORKFLOW_CAPABILITIES } from '../constants/catalog';
import { SCREENSHOT_BY_ID } from '../constants/screenshots';

interface WorkflowsAndInterchangeProps {
  onOpenLightbox: (screenshotId: string) => void;
}

const ACCENTS = ['#38BDF8', '#F43F5E', '#A855F7', '#38BDF8'] as const;

export const WorkflowsAndInterchange: React.FC<WorkflowsAndInterchangeProps> = ({
  onOpenLightbox,
}) => {
  return (
    <section
      id="workflows"
      className="w-full py-16 sm:py-20 bg-[#07090F] border-b border-[#1E2638]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#38BDF8] mb-2">
            FAST CREATIVE WORKFLOWS
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F1F5F9] mb-3">
            Go From Rough Idea to Finished Track in Record Time
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Split any track into Vocals, Drums, Bass, and Synths — strip crowd noise out of live
            festival rips — browse 862 studio-ready WAVs, 16 StemKits, and 21 free in-app packs —
            and stream live studio audio straight to OBS or Discord in one click.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {WORKFLOW_CAPABILITIES.map((wf, index) => {
            const shot = SCREENSHOT_BY_ID[wf.screenshotId];
            const accentHex = ACCENTS[index % ACCENTS.length];
            return (
              <article
                key={wf.id}
                className="rounded-xl titanium-panel overflow-hidden flex flex-col"
              >
                {shot && (
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(shot.id)}
                    aria-label={`View screenshot for ${wf.title}`}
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
                      className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#07090F]/90 border border-[#1E2638] text-[10px] font-mono font-bold"
                      style={{ color: accentHex }}
                    >
                      {wf.index}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded bg-[#07090F]/85 border border-[#1E2638] text-[10px] font-mono text-[#F1F5F9]">
                      <Maximize2 className="w-3 h-3 text-[#38BDF8]" aria-hidden="true" />
                      <span>Zoom</span>
                    </span>
                  </button>
                )}

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#F1F5F9] mb-2">{wf.title}</h3>
                    <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-4">
                      {wf.summary}
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-4 border-t border-[#1E2638] font-mono text-[11px] text-[#F1F5F9]">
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
