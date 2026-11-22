// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React from 'react';
import {
  Bluetooth,
  ExternalLink,
  Maximize2,
  QrCode,
  ShieldCheck,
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

const COMPANION_SURFACES = [
  {
    code: 'CTRL-01',
    title: '64-Pad (8×8) & 25-Pad Velocity RGB Matrix',
    description:
      'Velocity- and pressure-sensitive backlit drum & clip matrix with aftertouch response for live beatmaking and Session Launch Matrix clip triggering.',
  },
  {
    code: 'CTRL-02',
    title: 'Dual-Octave MPE Ribbon & Scale-Locked Keybed',
    description:
      'Continuous microtonal pitch deflection and expressive velocity modulation mapped straight into PhaseForm Studio synths and polyphonic CLAP 1.2 instruments.',
  },
  {
    code: 'CTRL-03',
    title: '8-Channel Motorized Touch Console & Metering',
    description:
      'Real-time bi-directional fader feedback, mute/solo switches, and live master peak/LUFS metering synced over DirectLink :9088.',
  },
  {
    code: 'CTRL-04',
    title: '16-Macro & 2D X/Y Morph Pad Controller',
    description:
      'Linked directly to PhaseForm Studio’s 3D PBR rotary knobs and Global Modulation Router for hands-on filter, formant, and distortion sweeps.',
  },
] as const;

export const MidiCompanionShowcase: React.FC<MidiCompanionShowcaseProps> = ({
  onOpenLightbox,
}) => {
  const midiShots = CURATED_SCREENSHOTS.filter((shot) => shot.platform === 'midi');
  const landscapeShots = midiShots.filter((shot) => shot.orientation === 'landscape');
  const portraitShot = midiShots.find((shot) => shot.orientation === 'portrait');

  return (
    <section
      id="midi-deck"
      className="w-full py-16 sm:py-20 bg-[#080A0F] border-b border-[#1E2534]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#F59E0B] mb-2">
              [05 // ANDROID &amp; FOLDABLE HARDWARE COMPANION]
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F3F4F6] mb-3">
              PhaseForm MIDI Deck — Zero-Config :9088 DirectLink Control
            </h2>
            <p className="text-sm sm:text-base text-[#8E9BB0] leading-relaxed">
              Scan the in-DAW ISO QR code from <strong className="text-[#F3F4F6]">PhaseForm MIDI Deck</strong>{' '}
              on Android phones, tablets, or foldables (with native tabletop{' '}
              <strong className="text-[#F3F4F6]">Hinge / Book-Mode</strong> posture awareness) for
              ultra-low-latency bi-directional control over Wi-Fi LAN, USB-MIDI, or BLE UMP.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-[#11151E] border border-[#1E2534]">
              <img
                src={BRAND_ASSETS.phaseformMidiLogo}
                alt="PhaseForm MIDI Deck logo"
                width={44}
                height={44}
                loading="lazy"
                className="w-11 h-11 rounded border border-[#1E2534] object-cover"
              />
              <div className="font-mono text-xs">
                <div className="text-[#F3F4F6] font-bold">PhaseForm MIDI Deck</div>
                <div className="text-[11px] text-[#06B6D4]">{CONTACT_INFO.androidPackage}</div>
              </div>
            </div>

            <a
              href={CONTACT_INFO.googlePlayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-[#080A0F] font-mono font-bold text-xs uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Get PhaseForm MIDI on Google Play</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Transport Architecture & Foldable Posture Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-10 font-mono">
          <div className="p-4 rounded-lg bg-[#11151E] border border-[#1E2534]">
            <div className="flex items-center gap-2 text-xs text-[#06B6D4] font-semibold mb-2">
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span>ISO QR :9088 PAIRING</span>
            </div>
            <p className="text-xs text-[#8E9BB0] leading-relaxed font-sans">
              Instant zero-config LAN handshake directly from PhaseForm Studio&apos;s Hardware &amp;
              :9088 Companion Hub—no third-party loopback drivers required.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-[#11151E] border border-[#1E2534]">
            <div className="flex items-center gap-2 text-xs text-[#F59E0B] font-semibold mb-2">
              <Wifi className="w-4 h-4" aria-hidden="true" />
              <Usb className="w-4 h-4" aria-hidden="true" />
              <Bluetooth className="w-4 h-4" aria-hidden="true" />
              <span>TRI-TRANSPORT UMP</span>
            </div>
            <p className="text-xs text-[#8E9BB0] leading-relaxed font-sans">
              Bi-directional control over Wi-Fi DirectLink IPC, class-compliant USB Host/Peripheral
              Virtual MIDI, and Bluetooth LE MIDI GATT.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-[#11151E] border border-[#1E2534]">
            <div className="flex items-center gap-2 text-xs text-[#06B6D4] font-semibold mb-2">
              <Tablet className="w-4 h-4" aria-hidden="true" />
              <Smartphone className="w-4 h-4" aria-hidden="true" />
              <span>HINGE / BOOK-MODE</span>
            </div>
            <p className="text-xs text-[#8E9BB0] leading-relaxed font-sans">
              Native Android foldable posture awareness adapts seamlessly across compact phones,
              tabletop split-hinge foldables, and wide tablet mixer desks.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-[#11151E] border border-[#1E2534]">
            <div className="flex items-center gap-2 text-xs text-[#F59E0B] font-semibold mb-2">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>APP LINK VERIFIED</span>
            </div>
            <p className="text-xs text-[#8E9BB0] leading-relaxed font-sans">
              Google Play Digital Asset Links served at{' '}
              <a
                href={CONTACT_INFO.assetLinksPath}
                className="font-mono text-[#06B6D4] hover:underline"
              >
                /.well-known/assetlinks.json
              </a>{' '}
              for <code className="font-mono text-[#F3F4F6]">{CONTACT_INFO.androidPackage}</code>.
            </p>
          </div>
        </div>

        {/* 4 Control Surface Planes + Real Android Companion Captures */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 7 Cols: 4 Control Planes + Landscape Captures */}
          <div className="lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COMPANION_SURFACES.map((surface) => (
                <div
                  key={surface.code}
                  className="p-4 rounded-lg bg-[#11151E] border border-[#1E2534]"
                >
                  <div className="text-[10px] font-mono text-[#F59E0B] font-semibold mb-1">
                    {surface.code}
                  </div>
                  <h3 className="text-sm font-bold text-[#F3F4F6] mb-1.5">{surface.title}</h3>
                  <p className="text-xs text-[#8E9BB0] leading-relaxed">{surface.description}</p>
                </div>
              ))}
            </div>

            {/* Real Landscape MIDI Captures */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {landscapeShots.map((shot) => (
                <article
                  key={shot.id}
                  className="rounded-lg border border-[#1E2534] bg-[#11151E] overflow-hidden hover:border-[#F59E0B]/60 transition-colors group"
                >
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(shot.id)}
                    aria-label={`Inspect ${shot.title}`}
                    className="relative block w-full aspect-video bg-[#080A0F] overflow-hidden cursor-zoom-in"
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
                    <span className="absolute bottom-2 right-2 p-1 rounded bg-[#080A0F]/85 border border-[#1E2534]">
                      <Maximize2 className="w-3 h-3 text-[#F59E0B]" aria-hidden="true" />
                    </span>
                  </button>
                  <div className="p-3">
                    <div className="text-[10px] font-mono text-[#F59E0B] mb-0.5">{shot.badge}</div>
                    <h4 className="text-xs font-bold text-[#F3F4F6] line-clamp-1">{shot.title}</h4>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right 4 Cols: Real Portrait Android Deck Capture */}
          {portraitShot && (
            <div className="lg:col-span-4 rounded-xl border border-[#1E2534] bg-[#11151E] overflow-hidden">
              <div className="px-4 py-2.5 bg-[#0C0F16] border-b border-[#1E2534] flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#F59E0B] font-semibold">PORTRAIT / MOBILE SPEC</span>
                <span className="text-[#8E9BB0] tabular-nums">
                  {portraitShot.width}×{portraitShot.height}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox(portraitShot.id)}
                aria-label={`Inspect ${portraitShot.title}`}
                className="relative block w-full bg-[#06080D] p-3 cursor-zoom-in group"
              >
                <img
                  src={portraitShot.src}
                  alt={portraitShot.title}
                  width={portraitShot.width}
                  height={portraitShot.height}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto max-h-[430px] w-auto h-auto rounded border border-[#1E2534] object-contain group-hover:border-[#F59E0B]/60 transition-colors"
                />
              </button>
              <div className="px-4 py-3 border-t border-[#1E2534] text-xs text-[#8E9BB0]">
                {portraitShot.caption}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
