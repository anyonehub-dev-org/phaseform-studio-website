// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React from 'react';
import {
  Bluetooth,
  Disc3,
  ExternalLink,
  Maximize2,
  QrCode,
  Smartphone,
  Tablet,
  Usb,
  Wifi,
} from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO } from '../constants/assets';
import { CURATED_SCREENSHOTS } from '../constants/screenshots';

interface MidiCompanionShowcaseProps {
  onOpenLightbox: (screenshotId: string) => void;
}

const COMPANION_HIGHLIGHTS = [
  {
    code: '01 · BEATMAKING',
    accent: '#38BDF8',
    title: 'Glowing 3D Drum Pad Rack',
    description:
      'Tap out drums, basses, and FX chops on 16 to 64 velocity-sensitive pads with live filter, drive, and master level right at your thumb.',
  },
  {
    code: '02 · FOLDABLES & TABLETS',
    accent: '#A855F7',
    title: 'Split Studio + PF-KONTROL8 Mixer',
    description:
      'Built for foldables and tablets: play drum pads on one side while riding 8 live color-coded mixer faders on the other — synced to Win, Mac, or Linux.',
  },
  {
    code: '03 · SAME GEAR ON MOBILE',
    accent: '#F43F5E',
    title: 'PF-49 Keys, PF-909, FormantGrowl & DD-1200',
    description:
      'Program 909 beats, swipe talking bass growls, play scale-locked melodies, or scratch on dual vinyl decks — even without a laptop.',
  },
  {
    code: '04 · 100% FREE SOUND VAULT',
    accent: '#38BDF8',
    title: '89 Offline WAVs + 9 Free Mobile Packs',
    description:
      'Ready to jam on a flight with 89 built-in offline WAVs, plus 9 optional free mobile sample packs whenever you want fresh sounds.',
  },
] as const;

export const MidiCompanionShowcase: React.FC<MidiCompanionShowcaseProps> = ({
  onOpenLightbox,
}) => {
  const androidShots = CURATED_SCREENSHOTS.filter((shot) => shot.platform === 'midi');

  return (
    <section
      id="midi-deck"
      className="w-full py-16 sm:py-20 bg-[#07090F] border-b border-[#1E2638]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#A855F7] mb-2">
              FREE ANDROID COMPANION APP · CROSS-OS WIRELESS SYNC
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F1F5F9] mb-3">
              Your Phone or Tablet, Upgraded Into a Wireless Studio Controller &amp; Beatmaker
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              Turn your Android phone, tablet, or foldable into a zero-lag wireless controller for
              PhaseForm Studio on{' '}
              <strong className="text-[#F1F5F9]">Windows, macOS, and Linux</strong>. Scan one QR
              code to pair over Wi-Fi, USB, or Bluetooth — or make full beats offline anywhere with
              89 built-in WAVs and 9 free mobile packs.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg titanium-panel">
              <img
                src={BRAND_ASSETS.phaseformMidiLogo}
                alt="PhaseForm Studio Android app icon"
                width={44}
                height={44}
                loading="lazy"
                className="w-11 h-11 rounded border border-[#1E2638] object-cover"
              />
              <div className="font-mono text-xs">
                <div className="text-[#F1F5F9] font-bold">PhaseForm Companion</div>
                <div className="text-[11px] text-[#38BDF8]">100% Free · Phones &amp; Tablets</div>
              </div>
            </div>

            <a
              href={CONTACT_INFO.googlePlayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#E11D48] hover:brightness-110 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap shadow-[0_0_24px_rgba(124,58,237,0.3)]"
            >
              <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Get PhaseForm MIDI on Google Play</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 3 Fast Connection & Form-Factor Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 font-mono">
          <div className="p-4 rounded-lg titanium-panel">
            <div className="flex items-center gap-2 text-xs text-[#38BDF8] font-semibold mb-1.5">
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <Wifi className="w-4 h-4" aria-hidden="true" />
              <Usb className="w-4 h-4" aria-hidden="true" />
              <Bluetooth className="w-4 h-4" aria-hidden="true" />
              <span>QR PAIR TO WIN, MAC &amp; LINUX</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed font-sans">
              Scan the QR code inside PhaseForm Studio on Windows, macOS, or Linux to connect over
              Wi-Fi in seconds — or plug in over USB or Bluetooth with zero extra drivers.
            </p>
          </div>

          <div className="p-4 rounded-lg titanium-panel">
            <div className="flex items-center gap-2 text-xs text-[#A855F7] font-semibold mb-1.5">
              <Tablet className="w-4 h-4" aria-hidden="true" />
              <Smartphone className="w-4 h-4" aria-hidden="true" />
              <span>BUILT FOR PHONES, TABLETS &amp; FOLDABLES</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed font-sans">
              Adapts effortlessly to your screen — fold your phone halfway into tabletop mode or
              open full Split Studio on tablets for pads + faders together.
            </p>
          </div>

          <div className="p-4 rounded-lg titanium-panel">
            <div className="flex items-center gap-2 text-xs text-[#F43F5E] font-semibold mb-1.5">
              <Disc3 className="w-4 h-4" aria-hidden="true" />
              <span>STANDALONE BEATMAKER ANYWHERE</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed font-sans">
              No laptop nearby? Jam offline with built-in synths, PF-909 drums, FormantGrowl FX,
              Pearl DD-1200 decks, 89 offline WAVs, and 9 free mobile packs.
            </p>
          </div>
        </div>

        {/* 4 Compact Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {COMPANION_HIGHLIGHTS.map((surface) => (
            <div key={surface.code} className="p-4 rounded-lg titanium-panel">
              <div
                className="text-[10px] font-mono font-semibold mb-1"
                style={{ color: surface.accent }}
              >
                {surface.code}
              </div>
              <h3 className="text-sm font-bold text-[#F1F5F9] mb-1.5">{surface.title}</h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">{surface.description}</p>
            </div>
          ))}
        </div>

        {/* All 6 Real Android 3D Screenshots */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {androidShots.map((shot) => (
            <article
              key={shot.id}
              className="rounded-xl titanium-panel overflow-hidden hover:border-[#A855F7]/60 transition-colors group"
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(shot.id)}
                aria-label={`View ${shot.title}`}
                className="relative block w-full aspect-[16/10] bg-[#07090F] overflow-hidden cursor-zoom-in"
              >
                <img
                  src={shot.src}
                  alt={shot.title}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300 block"
                />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#07090F]/90 border border-[#1E2638] text-[10px] font-mono font-semibold text-[#D8B4FE]">
                  {shot.badge}
                </span>
                <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded bg-[#07090F]/85 border border-[#1E2638]">
                  <Maximize2 className="w-3 h-3 text-[#A855F7]" aria-hidden="true" />
                </span>
              </button>
              <div className="p-3.5">
                <h4 className="text-xs sm:text-sm font-bold text-[#F1F5F9] mb-1 line-clamp-1">
                  {shot.title}
                </h4>
                <p className="text-[11px] text-[#94A3B8] line-clamp-2">{shot.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
