// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import type {
  ParityDockView,
  ParityOsCapture,
  ParityOsId,
  ScreenshotItem,
} from '../types/phaseform';

export const PARITY_OS_META: Record<
  ParityOsId,
  {
    id: ParityOsId;
    label: string;
    shortLabel: string;
    platformTag: string;
    accent: string;
    summary: string;
    bullets: string[];
  }
> = {
  windows: {
    id: 'windows',
    label: 'Windows 10 / 11',
    shortLabel: 'Windows',
    platformTag: 'WINDOWS 64-BIT',
    accent: '#38BDF8',
    summary:
      'Plug in Focusrite, RME, UAD, MOTU, SSL, or any standard Windows studio interface and produce with ultra-tight timing.',
    bullets: [
      'Low-latency Windows studio audio ready',
      'Modern CLAP & crash-protected VST3',
      'Identical 5-studio 3D hardware workspace',
    ],
  },
  macos: {
    id: 'macos',
    label: 'macOS (Apple Silicon)',
    shortLabel: 'macOS',
    platformTag: 'MACOS APPLE SILICON',
    accent: '#A855F7',
    summary:
      'Built natively for M1, M2, M3, and M4 Macs with rock-solid CoreAudio and CoreMIDI plug-and-play studio performance.',
    bullets: [
      'Native Apple Silicon speed & CoreAudio',
      'Plug-and-play CoreMIDI controllers',
      'Identical 5-studio 3D hardware workspace',
    ],
  },
  linux: {
    id: 'linux',
    label: 'Linux (64-Bit)',
    shortLabel: 'Linux',
    platformTag: 'LINUX 64-BIT',
    accent: '#F43F5E',
    summary:
      'First-class Linux music production with zero compromises — ready out of the box for PipeWire, JACK, and ALSA studio rigs.',
    bullets: [
      'PipeWire, JACK & ALSA audio out of the box',
      'Native CLAP & crash-protected VST3 support',
      'Identical 5-studio 3D hardware workspace',
    ],
  },
};

function makeOsCaptures(
  slug: string,
  dockId: string
): Record<ParityOsId, ParityOsCapture> {
  return {
    windows: {
      os: 'windows',
      label: 'Windows 10 / 11',
      shortLabel: 'Windows',
      platformTag: 'WINDOWS',
      accent: '#38BDF8',
      webpSrc: `/screenshots/parity/windows/${slug}.webp`,
      pngSrc: `/screenshots/parity/windows/${slug}.png`,
      lightboxId: `parity-${dockId}-windows`,
    },
    macos: {
      os: 'macos',
      label: 'macOS (Apple Silicon)',
      shortLabel: 'macOS',
      platformTag: 'MACOS',
      accent: '#A855F7',
      webpSrc: `/screenshots/parity/macos/${slug}.webp`,
      pngSrc: `/screenshots/parity/macos/${slug}.png`,
      lightboxId: `parity-${dockId}-macos`,
    },
    linux: {
      os: 'linux',
      label: 'Linux (64-Bit)',
      shortLabel: 'Linux',
      platformTag: 'LINUX',
      accent: '#F43F5E',
      webpSrc: `/screenshots/parity/linux/${slug}.webp`,
      pngSrc: `/screenshots/parity/linux/${slug}.png`,
      lightboxId: `parity-${dockId}-linux`,
    },
  };
}

export const PARITY_DOCK_VIEWS: ParityDockView[] = [
  {
    id: 'arranger-pf49',
    index: '01',
    shortLabel: 'PF-49 & Arranger',
    title: 'Main Studio Arranger & PF-49 Workstation',
    subtitle: 'Sound Vault · Multi-Track Timeline · Live Meters · 49-Key Light-Guide Dock',
    caption:
      'Every single control — from the 862-WAV Sound Vault and multi-track arranger to the 49-key PF-49 workstation, 12 drum pads, and XY pad — renders identically across Windows, macOS, and Linux.',
    width: 1920,
    height: 1080,
    badge: 'STUDIO 01 · PF-49',
    captures: makeOsCaptures('01_arranger_pf49', 'arranger-pf49'),
  },
  {
    id: 'pf-kontrol8-mixer',
    index: '02',
    shortLabel: 'PF-KONTROL8 Mixer',
    title: 'PF-KONTROL8 — Tactile 8-Channel 3D Mixer',
    subtitle: 'Smooth 3D Faders · Pan & Send Knobs · Instant Solo/Mute/Rec · Master Meters',
    caption:
      'Ride the exact same tactile 8-channel 3D mixing surface beneath your arrangement on any operating system, or expand straight into the full 64-channel console with master bus glue.',
    width: 1920,
    height: 1080,
    badge: 'STUDIO 02 · PF-KONTROL8',
    captures: makeOsCaptures('02_pf_kontrol8_mixer', 'pf-kontrol8-mixer'),
  },
  {
    id: 'pearl-dd1200',
    index: '03',
    shortLabel: 'Pearl DD-1200 Decks',
    title: 'Pearl DD-1200 — Dual 3D Vinyl Turntables',
    subtitle: 'Direct-Drive Vinyl Scratching · Pitch Sliders · 2-Channel Battle Crossfader',
    caption:
      'Drop any loop or full song onto dual 3D vinyl platters, scratch live, beatmatch with pitch sliders, and cut across the built-in battle mixer with identical feel on Windows, macOS, and Linux.',
    width: 1920,
    height: 1080,
    badge: 'STUDIO 03 · PEARL DD-1200',
    captures: makeOsCaptures('03_pearl_dd1200', 'pearl-dd1200'),
  },
  {
    id: 'drums-pad-studio',
    index: '04',
    shortLabel: 'Drums Pad Studio',
    title: 'PadMatrix 64 — Finger-Drumming & Preamp Studio',
    subtitle: '16 to 64 Velocity Pads · Per-Pad Filter, Pitch & Decay · Warm Preamp Drive',
    caption:
      'Tap out grooves on 16 to 64 backlit velocity drum pads, sculpt each hit with per-pad filter, pitch, and decay dials, and push drums through the onboard preamp for extra punch.',
    width: 1920,
    height: 1080,
    badge: 'STUDIO 04 · DRUMS DOCK',
    captures: makeOsCaptures('04_drums_amp_dock', 'drums-pad-studio'),
  },
  {
    id: 'pf909-rhythm',
    index: '05',
    shortLabel: 'PF-909 Drums',
    title: 'PF-909 — Classic 16-Step Rhythm Composer',
    subtitle: '11 Punchy Drum Voices · 30 Live Rotary Dials · UK Dubstep, House & DnB Patterns',
    caption:
      'Program unmistakable 909 beats on glowing 16-step chase keys with 11 classic drum voices and instant genre starter grooves — matching seamlessly across Windows, macOS, Linux, and Android.',
    width: 1920,
    height: 1080,
    badge: 'STUDIO 05 · PF-909',
    captures: makeOsCaptures('05_pf909_rhythm', 'pf909-rhythm'),
  },
];

export const PARITY_LIGHTBOX_ITEMS: ScreenshotItem[] = PARITY_DOCK_VIEWS.flatMap(
  (dock) =>
    (['windows', 'macos', 'linux'] as const).map((os) => {
      const cap = dock.captures[os];
      return {
        id: cap.lightboxId,
        src: cap.pngSrc,
        webpSrc: cap.webpSrc,
        title: `${dock.title} — ${cap.label}`,
        subtitle: `${cap.platformTag} · ${dock.subtitle}`,
        caption: dock.caption,
        platform: 'daw' as const,
        category: 'workspace' as const,
        width: dock.width,
        height: dock.height,
        orientation: 'landscape' as const,
        badge: `${cap.platformTag} · ${dock.index}`,
        tags: [cap.label, dock.shortLabel, '1920×1080 Native Parity'],
      };
    })
);
