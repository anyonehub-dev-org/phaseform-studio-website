// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React from 'react';
import {
  CheckCircle2,
  Headphones,
  Palette,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  STUDIO_COMPATIBILITY,
  STUDIO_EXPERIENCE_PILLARS,
  STUDIO_UI_SKINS,
} from '../constants/catalog';

interface CoreEngineArchitectureProps {
  onOpenLightbox: (screenshotId: string) => void;
}

export const CoreEngineArchitecture: React.FC<CoreEngineArchitectureProps> = ({
  onOpenLightbox,
}) => {
  return (
    <section
      id="architecture"
      className="w-full py-16 sm:py-20 bg-[#07090F] border-b border-[#1E2638]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#38BDF8] mb-2">
            SPEED, SOUND &amp; CREATIVE FLOW
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F1F5F9] mb-3">
            Built to Keep You in the Zone — 100% Free on Windows, macOS &amp; Linux
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            No buried menus, no tangled floating windows, no paywalls, and no sudden session
            crashes. PhaseForm Studio keeps everything fast, tactile, and right under your
            fingertips from your first drum loop to your final club master.
          </p>
        </div>

        {/* 4 Core Producer Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {STUDIO_EXPERIENCE_PILLARS.map((pillar) => {
            const accentHex =
              pillar.accent === 'sapphire'
                ? '#38BDF8'
                : pillar.accent === 'crimson'
                  ? '#F43F5E'
                  : '#A855F7';
            return (
              <div
                key={pillar.title}
                className="p-5 rounded-xl titanium-panel flex flex-col justify-between"
              >
                <div>
                  <div
                    className="text-[10px] font-mono uppercase tracking-wider font-bold mb-2"
                    style={{ color: accentHex }}
                  >
                    {pillar.tag}
                  </div>
                  <h3 className="text-base font-bold text-[#F1F5F9] mb-2">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                </div>
                <ul className="space-y-1.5 pt-3 border-t border-[#1E2638] font-mono text-[11px] text-[#F1F5F9]">
                  {pillar.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: accentHex }}
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* 6 Customizable Studio Looks + Plug-and-Play Studio Compatibility */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 6 Studio Looks */}
          <div className="lg:col-span-7 rounded-xl titanium-panel p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#1E2638] mb-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A855F7] font-semibold">
                <Palette className="w-4 h-4" aria-hidden="true" />
                <span>6 Built-In Studio Skins + Custom Themes</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox('desktop-formant-growl-2d')}
                className="text-[11px] font-mono text-[#38BDF8] hover:underline text-left sm:text-right cursor-pointer"
              >
                See Studio Skin Close-Up →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {STUDIO_UI_SKINS.map((skin) => (
                <div
                  key={skin.code}
                  className="p-3 rounded-lg border border-[#1E2638] bg-[#07090F]"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] mb-1">
                    <span className="font-bold text-[#F1F5F9]">{skin.name}</span>
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: skin.accent }}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[11px] text-[#94A3B8] leading-relaxed">{skin.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Plug-and-Play Studio Readiness */}
          <div className="lg:col-span-5 rounded-xl titanium-panel p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-semibold mb-2">
                <Headphones className="w-4 h-4" aria-hidden="true" />
                <span>PLUG IN &amp; PRODUCE ON ANY OS</span>
              </div>
              <h3 className="text-lg font-bold text-[#F1F5F9] mb-2">
                Works With Your Interfaces, CLAP &amp; VST3 Plugins
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-4">
                Bring your favorite modern CLAP instruments, VST3 effects, MIDI keyboards, audio
                interfaces, and sample folders straight into PhaseForm Studio on Windows, macOS, or
                Linux.
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#F1F5F9]">
                {STUDIO_COMPATIBILITY.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-[#94A3B8]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 mt-5 border-t border-[#1E2638] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-[#F43F5E]">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Modern CLAP + Crash-Protected VST3</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
                <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                <span>100% Free · Zero Paywalls</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
