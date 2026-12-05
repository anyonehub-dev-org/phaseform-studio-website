// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import type {
  StudioPillarSpec,
  HardwareUnit,
  WorkflowCapability,
} from '../types/phaseform';

export const STUDIO_EXPERIENCE_PILLARS: StudioPillarSpec[] = [
  {
    tag: '5 TACTILE 3D STUDIOS',
    title: 'Feels Like Real Studio Hardware',
    accent: 'sapphire',
    description:
      'Silky-smooth 3D hardware studios that keep your CPU free for synths and heavy mix chains — every knob, fader, drum pad, and turntable responds like physical gear across Windows, macOS, and Linux.',
    details: [
      '5 Tactile 3D Hardware Studios',
      'Identical on Windows, macOS & Linux',
      'Zero Floating Window Clutter',
    ],
  },
  {
    tag: '100% FREE · ZERO PAYWALLS',
    title: 'Every Synth, Rack & Pack Included',
    accent: 'violet',
    description:
      'No subscriptions, no locked tiers, and no surprise paywalls. Get all 34 built-in instruments, mixers, and effects plus 862 studio-ready WAVs, 16 StemKits, and 21 free in-app packs from day one.',
    details: [
      '100% Free Full-Featured Release',
      '862 Studio-Ready WAVs + 16 StemKits',
      '21 Free In-App Expansion Packs',
    ],
  },
  {
    tag: 'MODERN CLAP + SAFE VST3',
    title: 'Crash-Proof CLAP & VST3 Hosting',
    accent: 'crimson',
    description:
      'Run modern CLAP instruments with expressive polyphonic modulation alongside all your favorite VST3 plugins. If any third-party plugin glitches, your track keeps playing and reloads in one click.',
    details: [
      'Native CLAP & VST3 on All 3 OSes',
      'Isolated Third-Party Plugins',
      '1-Click Instant Reload',
    ],
  },
  {
    tag: 'CROSS-OS WIRELESS COMPANION',
    title: 'Android Studio Controller & Beatmaker',
    accent: 'sapphire',
    description:
      'Pair your Android phone, tablet, or foldable to Windows, macOS, or Linux in seconds via QR Wi-Fi, USB, or Bluetooth — or craft full beats offline with 89 built-in WAVs and 9 free mobile packs.',
    details: [
      'Pairs With Win, Mac & Linux via QR',
      '89 Offline WAVs + 9 Free Mobile Packs',
      '100% Free on Google Play',
    ],
  },
];

export const STUDIO_UI_SKINS = [
  {
    name: 'Signature Stealth Obsidian',
    code: 'OBSIDIAN',
    accent: '#38BDF8',
    summary: 'Deep matte dark studio look built for long late-night writing and mixing sessions.',
  },
  {
    name: 'Damascus Titanium Mastering',
    code: 'TITANIUM',
    accent: '#94A3B8',
    summary: 'Crisp metallic mastering suite panels with bright clarity for daylight rooms.',
  },
  {
    name: 'British Console Slate & Walnut',
    code: 'WALNUT',
    accent: '#F59E0B',
    summary: 'Classic warm studio console trim with vintage analog meter highlights.',
  },
  {
    name: 'Ballistic Forged Crimson',
    code: 'CRIMSON',
    accent: '#F43F5E',
    summary: 'High-contrast midnight finish accented with punchy crimson peak indicators.',
  },
  {
    name: 'Subterranean Emerald Matrix',
    code: 'EMERALD',
    accent: '#10B981',
    summary: 'Focused emerald-lit underground sound-design desk built for bass sessions.',
  },
  {
    name: 'Carbon Violet Prism',
    code: 'VIOLET',
    accent: '#A855F7',
    summary: 'Vibrant violet and sapphire stage glow designed for live sets and late-night drops.',
  },
] as const;

export const STUDIO_COMPATIBILITY = [
  'Works out of the box on Windows 10/11 (Focusrite, RME, UAD, MOTU, SSL), macOS Apple Silicon (CoreAudio & CoreMIDI), and Linux (PipeWire, JACK & ALSA)',
  'Load modern CLAP and VST3 third-party synths and effects safely with 1-click crash recovery',
  'Drop WAV, AIFF, FLAC, MP3, OGG, OPUS, and M4A/AAC files straight onto tracks for rock-solid phase-locked mixing across every track and bus',
  'Open .dawproject session support to move songs cleanly between PhaseForm, Bitwig, Studio One, and Cubase',
] as const;

export const HARDWARE_UNITS_34: HardwareUnit[] = [
  // =========================================================================
  // TIER 1: SYNTHS & DRUM ENGINES (#01 - #10 — 100% Shipped in v2.4.0)
  // =========================================================================
  {
    number: 1,
    name: 'PF-909 Rhythm Composer',
    alias: 'Classic 16-Step Drum Machine',
    tier: 'sound-design',
    isFlagshipNew: true,
    summary:
      'Punchy 16-step drum machine with 11 classic drum voices, 30 live rotary dials, glowing chase keys, and instant UK Dubstep, French House, and DnB grooves on Desktop and Android.',
    highlights: ['16-Step Chase Keys', '11 Classic Drum Voices', 'Win / Mac / Linux / Android'],
    screenshotId: 'desktop-pf909-rhythm',
  },
  {
    number: 2,
    name: 'PhaseForge WT-3D',
    alias: 'Dual 3D Wavetable Synth',
    tier: 'sound-design',
    summary:
      'Dual 3D wavetable powerhouse with morphing terrain, Bend/Sync/FM warp modes, unison sub-oscillator, and dual filters for huge leads, neuro reeses, and lush pads.',
    highlights: ['Dual 3D Wavetables', 'Morphing Warp Modes', 'Unison Sub Core'],
    screenshotId: 'desktop-hero-arranger-pf49',
  },
  {
    number: 3,
    name: 'Square4 Reactor',
    alias: 'Heavy Bass & Riddim Engine',
    tier: 'sound-design',
    isFlagshipNew: true,
    summary:
      '6-stage bass chop reactor built for tearout, riddim, and heavy dubstep — loaded with tempo LFOs, metallic resonators, vowel shaping, clean mono sub bypass, and 1-click 2-stem drop.',
    highlights: ['6-Stage Bass Reactor', 'Clean Mono Sub Bypass', '1-Click 2-Stem Drop'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 4,
    name: 'FormantGrowl 2D',
    alias: 'Talking Bass & Vocal Growl',
    tier: 'sound-design',
    isFlagshipNew: true,
    summary:
      'Shape snarling talking bass growls with a live vowel curve, central Growl/Morph fader, throat grit, and sub-safe low end — matched natively on Android.',
    highlights: ['Live Vowel Curve', 'Center Morph Fader', 'Desktop & Android'],
    screenshotId: 'desktop-formant-growl-2d',
  },
  {
    number: 5,
    name: 'ShellForge-DR',
    alias: '4-Lane Genre Drum Forge',
    tier: 'sound-design',
    summary:
      '4-lane drum and groove generator (Kick, Snare/Clap, Percs/FX, Cymbals) loaded with 64 built-in studio drum layers and 1-click 4-stem drop straight onto your timeline.',
    highlights: ['4-Lane Drum Forge', '64 Built-In Layers', '1-Click 4-Stem Drop'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 6,
    name: 'Ordnance-X1',
    alias: '4-Layer Tearout Bass Weapon',
    tier: 'sound-design',
    summary:
      '4-layer heavy bass and ballistic phrase synth uniting Noise, Transient, Mid, and clean Sub layers with built-in OTT/clipper post-FX, a 2-octave keybed, and 4-stem drag-out.',
    highlights: ['4-Layer Bass Engine', 'Built-In Post-FX', '4-Stem Timeline Drop'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 7,
    name: 'ChromaForge-32',
    alias: 'Color-Bass Harmonic Resonator',
    tier: 'sound-design',
    summary:
      '32-band harmonic chord vocoder and color-bass engine with a clickable 12-note scale prism and clean mono sub bypass to turn gritty basses into glowing melodic chords.',
    highlights: ['32-Band Color Bass', 'Clickable Scale Prism', 'Clean Mono Sub'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 8,
    name: 'SnapRack Modular',
    alias: 'Serial & Parallel Modular Rack',
    tier: 'sound-design',
    summary:
      'Hands-on 3D modular synth rack with braided patch routing, multiple sound generators, dual morphing filters, and parallel FX lanes for custom sound design.',
    highlights: ['3D Patch Routing', 'Multi-Lane Modular', 'Dual Morph Filters'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 9,
    name: 'CyberFM-6',
    alias: '6-Operator Metallic FM Synth',
    tier: 'sound-design',
    summary:
      '6-operator metallic FM synth with visual routing matrices built for sharp mechanical basses, hollow donks, glassy bells, and cutting electro leads.',
    highlights: ['6-Op Metallic FM', 'Visual Routing Grid', 'Crisp Electro Leads'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 10,
    name: 'AnvilCorpus',
    alias: 'Physical Modal Resonator',
    tier: 'sound-design',
    summary:
      'Physical modal resonator that turns drum hits and synths into realistic struck metallic plates, pipes, strings, membranes, and key-tracked chords.',
    highlights: ['7 Physical Modes', 'Key-Tracked Chords', '2D Material Pad'],
    screenshotId: 'desktop-armory-vault',
  },

  // =========================================================================
  // TIER 2: MIXING, STEMS & MASTERING (#11 - #26 — 100% Shipped in v2.4.0)
  // =========================================================================
  {
    number: 11,
    name: 'PF-KONTROL8, CMS-12 & SSL-64 Console',
    alias: '3D Mixing Surfaces + 64-Track Desk',
    tier: 'mixing-mastering',
    isFlagshipNew: true,
    summary:
      'Ride smooth 3D faders on the docked PF-KONTROL8 or interactive 3D CMS-12 desk, or expand into the full 64-channel mixing console with master bus glue.',
    highlights: ['PF-KONTROL8 & CMS-12', '64-Channel Console', 'Master Bus Glue'],
    screenshotId: 'desktop-pf-kontrol8-mixer',
  },
  {
    number: 12,
    name: 'PrismEQ-24',
    alias: '24-Band Dynamic Mid/Side EQ',
    tier: 'mixing-mastering',
    summary:
      '24-band dynamic equalizer with Mid/Side per-band control and a wide live frequency display so you can carve mud and open up air with surgical clarity.',
    highlights: ['24 Dynamic Bands', 'Mid/Side Per Band', 'Sub Collision Glow'],
    screenshotId: 'desktop-pf-kontrol8-mixer',
  },
  {
    number: 13,
    name: 'HyperOTT-3B',
    alias: '3-Band Upward/Downward Punch',
    tier: 'mixing-mastering',
    summary:
      'Aggressive 3-band upward/downward multiband compressor with draggable crossover bands to bring reverb tails, synths, and drums right to the front of the mix.',
    highlights: ['Signature OTT Punch', 'Draggable Bands', 'Clean Sub Split'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 14,
    name: 'SubCarve',
    alias: '32-Band Kick & Sub Carver',
    tier: 'mixing-mastering',
    summary:
      'Carves space for your kick straight out of heavy sub-bass automatically with a visual phase guard so your low end hits rock-solid on club sound systems.',
    highlights: ['Kick vs. Sub Clarity', 'Zero-Pump Ducking', 'Visual Phase Guard'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 15,
    name: 'SilkTame',
    alias: 'Adaptive Resonance Tamer',
    tier: 'mixing-mastering',
    summary:
      'Smooths out piercing harsh resonances in vocals, cymbals, and screaming synths automatically — with Hear-What-You-Remove Solo to dial in the exact sweet spot.',
    highlights: ['Tames Harshness', 'Smooth Vocal Polish', 'Hear-What-You-Remove Solo'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 16,
    name: 'RazorClip & SlamBus',
    alias: 'Hard/Soft Peak Clipper & Drum Glue',
    tier: 'mixing-mastering',
    summary:
      'Loudness peak-shaver and drum-bus saturator with selectable Hard and Soft clipping knees so drums hit louder and punchier before your master limiter.',
    highlights: ['Hard & Soft Clipping', 'Punchy Drum Weight', 'Clean Club Headroom'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 17,
    name: 'TitanWall',
    alias: 'True-Peak Mastering Limiter',
    tier: 'mixing-mastering',
    summary:
      'Club-ready lookahead brickwall mastering limiter with true-peak protection and built-in loudness metering for streaming platforms and mainstage PAs.',
    highlights: ['Club & Streaming Loudness', 'True-Peak Protection', 'Built-In Loudness Meter'],
    screenshotId: 'desktop-pf-kontrol8-mixer',
  },
  {
    number: 18,
    name: 'SplitDrive / VelvetTube',
    alias: '5-Band Saturation & Dual Tube Warmth',
    tier: 'mixing-mastering',
    summary:
      '5-band crossover saturation paired with glowing dual vacuum-tube warmth so you can keep sub-bass clean and tight while driving mids and highs rich.',
    highlights: ['5-Band Crossover Drive', 'Glowing Vacuum Tubes', 'Clean Sub Bypass'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 19,
    name: 'RiftRoar',
    alias: 'Multi-Stage Bipolar Waveshaper',
    tier: 'mixing-mastering',
    summary:
      'Multi-stage bass distortion, asymmetric wavefolder, and fuzz shaper for warm grit, rich harmonics, or full heavy-bass crunch with sub-clean bypass.',
    highlights: ['3 Distortion Stages', 'Asymmetric Wavefold', 'Sub-Clean Bypass'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 20,
    name: 'ThroatShift-40',
    alias: '40-Band Vowel Formant Vocoder',
    tier: 'mixing-mastering',
    summary:
      '40-band vocal formant shifter and creative vocoder with an interactive 2D XY vowel pad for robotic hooks, pitched vocals, and alien bass textures.',
    highlights: ['40-Band Vocoder', '2D XY Vowel Pad', 'Creative Pitch Shift'],
    screenshotId: 'desktop-formant-growl-2d',
  },
  {
    number: 21,
    name: 'NovaDyn',
    alias: '4-Band Parallel Dynamic EQ',
    tier: 'mixing-mastering',
    summary:
      'Transparent 4-band parallel dynamic EQ and compressor that tames boxy low-mid buildup only when dense chords or drops hit, keeping mixes open and balanced.',
    highlights: ['4-Band Dynamic EQ', 'Transparent De-Boom', 'Surgical Bus Control'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 22,
    name: 'PunchStrip G-Bus',
    alias: 'British Console Strip & Bus Glue',
    tier: 'mixing-mastering',
    summary:
      'Classic British 4-band musical console EQ, warm preamp drive, and VCA bus compressor to glue drums and full mixes together with classic hardware snap.',
    highlights: ['Classic Bus Glue', 'Musical 4-Band EQ', 'Warm Console Drive'],
    screenshotId: 'desktop-pf-kontrol8-mixer',
  },
  {
    number: 23,
    name: 'ZapFlux',
    alias: 'Phase Disperser & Curve Shaper',
    tier: 'mixing-mastering',
    summary:
      'Multi-stage laser-style phase disperser paired with a drawable tempo-synced volume/filter curve shaper and rhythmic beat stutter matrix.',
    highlights: ['Laser Zaps & Pinch', 'Drawable Curve Shaper', 'Rhythmic Beat Stutters'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 24,
    name: 'ChaosMSEG',
    alias: 'Drawable Curve & Chaos Modulator',
    tier: 'mixing-mastering',
    summary:
      'Global modulation rack combining tempo-synced drawable curves with organic chaos motion to bring evolving life and swing to any synth or bass chop.',
    highlights: ['Tempo-Synced Curves', 'Organic Chaos Blend', 'Global Rack Modulation'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 25,
    name: 'StemSplit — 5-Stem & Crowd Clean',
    alias: 'Vocals, Drums, Bass, Synths & Crowd Splitter',
    tier: 'mixing-mastering',
    isFlagshipNew: true,
    summary:
      'Split any song into Vocals, Drums, Bass, and Synths in seconds — and strip live audience noise straight out of festival recordings onto clean remix tracks.',
    highlights: ['5-Stem Splitting', 'Strip Live Crowd Noise', 'Instant Remix Tracks'],
    screenshotId: 'desktop-stemsplit-5stem',
  },
  {
    number: 26,
    name: 'SubLock & SpanMaster',
    alias: 'Club Sub-Mono Lock & Live Studio Scopes',
    tier: 'mixing-mastering',
    summary:
      'Locks sub-bass dead-center mono for club systems while SpanMaster shows a silky-smooth live frequency analyzer, stereo scope, and loudness meters.',
    highlights: ['Mono Club Sub-Lock', 'Live Spectrum & Stereo Scope', 'Mono-Safe Check'],
    screenshotId: 'desktop-hero-arranger-pf49',
  },

  // =========================================================================
  // TIER 3: 3D CONTROLLERS, DJ DECKS & STUDIO TOOLS (#27 - #34 — Shipped)
  // =========================================================================
  {
    number: 27,
    name: 'PF-49 Studio, PF-25 & Keybed 88',
    alias: '3D Light-Guide Keyboards',
    tier: 'performance-hosting',
    isFlagshipNew: true,
    summary:
      'Play the flagship 49-key PF-49 light-guide workstation with 12 pads, faders, and XY pad — or switch to the compact 25-key PF-25 or full 88-key ivory/ebony concert keybed.',
    highlights: ['49-Key PF-49 Dock', 'Compact PF-25 & 88-Key', 'RGB Scale Light-Guides'],
    screenshotId: 'desktop-hero-arranger-pf49',
  },
  {
    number: 28,
    name: 'Pearl DD-1200 & CDJ-777 DJ Decks',
    alias: 'Dual Vinyl Decks + Club Media Player',
    tier: 'performance-hosting',
    isFlagshipNew: true,
    summary:
      'Scratch live on dual 3D direct-drive Pearl DD-1200 vinyl turntables or switch to club CDJ-777 media decks with spinning jog wheels and a built-in battle mixer.',
    highlights: ['Dual Vinyl Scratching', 'CDJ-777 Media Decks', 'Battle Crossfader'],
    screenshotId: 'desktop-pearl-dd1200',
  },
  {
    number: 29,
    name: 'PadMatrix 64 & Session Launch Matrix',
    alias: 'Finger-Drumming Pads & Live Clips',
    tier: 'performance-hosting',
    summary:
      'Switch between 16, 32, 50, or 64 backlit silicone pads with per-pad shaping and onboard preamp drive — paired with a beat-synced live scene and clip launcher.',
    highlights: ['16 to 64 Live Pads', 'Onboard Preamp Drive', 'Beat-Synced Live Scenes'],
    screenshotId: 'desktop-drums-amp-head',
  },
  {
    number: 30,
    name: 'ChordBrain & MPE Piano Roll',
    alias: 'Smart Chord Strummer & Slide Piano Roll',
    tier: 'performance-hosting',
    summary:
      'Strum rich scale-locked chord progressions with one finger on ChordBrain, then sculpt melodies and expressive bass pitch slides in the fast piano roll.',
    highlights: ['One-Finger Chord Strum', 'Expressive Slide Notes', 'Scale-Lock & Ghost Notes'],
    screenshotId: 'desktop-hero-arranger-pf49',
  },
  {
    number: 31,
    name: 'Euclidean & Markov Sequencer',
    alias: 'Generative Polyrhythm & Fill Engine',
    tier: 'performance-hosting',
    summary:
      'Spark hypnotic polyrhythms, halftime hat pockets, and evolving bass or percussion fills automatically using circular pulse patterns and smart probability chains.',
    highlights: ['Circular Polyrhythms', 'Evolving Smart Fills', 'Instant Groove Ideas'],
    screenshotId: 'desktop-pf909-rhythm',
  },
  {
    number: 32,
    name: 'Smart Sound Vault & 21 Free Packs',
    alias: '862 Studio WAVs · 16 StemKits · 21 Packs',
    tier: 'performance-hosting',
    isFlagshipNew: true,
    summary:
      '862 studio-ready WAVs, 16 built-in StemKits, smart Find Similar sample search, and 21 free in-app expansion and sample packs — 100% free with zero paywalls.',
    highlights: ['862 Studio-Ready WAVs', '16 Built-In StemKits', '21 Free In-App Packs'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 33,
    name: 'Crash-Proof CLAP & VST3 Rack',
    alias: 'Modern CLAP + Isolated VST3 Host',
    tier: 'performance-hosting',
    isFlagshipNew: true,
    summary:
      'Load modern CLAP instruments and third-party VST3 plugins across Windows, macOS, and Linux safely — if a plugin ever crashes, your song keeps playing and reloads in one click.',
    highlights: ['Modern CLAP + VST3', 'Win, macOS & Linux', '1-Click Crash Reload'],
    screenshotId: 'desktop-hero-arranger-pf49',
  },
  {
    number: 34,
    name: 'Cross-OS Wireless Companion Hub',
    alias: 'QR Wi-Fi, USB & Bluetooth Android Sync',
    tier: 'performance-hosting',
    summary:
      'Scan one QR code inside PhaseForm Studio on Windows, macOS, or Linux to connect your Android phone or tablet wirelessly for live pads, keys, XY morphing, and mixer faders.',
    highlights: ['1-Scan QR Pairing', 'Syncs Win, Mac & Linux', 'Wi-Fi, USB & Bluetooth'],
    screenshotId: 'android-split-pf-kontrol8',
  },
];

export const WORKFLOW_CAPABILITIES: WorkflowCapability[] = [
  {
    id: 'arranger-pcm-warp',
    index: '01',
    title: 'Stretch, Reverse, Comp & Freeze Right on the Timeline',
    category: 'arranger',
    summary:
      'Time-stretch loops without ruining pitch, draw volume curves straight on clips, reverse drops in one click, swipe-comp your best vocal takes, and freeze heavy tracks to free up instant headroom.',
    specs: [
      'Pitch-Safe Clip Stretching',
      '1-Click Clip Reverse & Volume Curves',
      'Smooth Multi-Take Vocal Comping',
      '1-Click Track Freeze & Unfreeze',
    ],
    screenshotId: 'desktop-hero-arranger-pf49',
  },
  {
    id: 'neural-5stem-crowd-clean',
    index: '02',
    title: 'Split Any Track Into 5 Stems — & Strip Live Crowd Noise',
    category: 'arranger',
    summary:
      'Drop in any track or live festival rip and split it into clean Vocals, Drums, Bass, and Synths in seconds — while stripping audience noise out of live recordings directly onto separate tracks.',
    specs: [
      'Clean Vocals, Drums, Bass & Synths',
      'Dedicated Live Crowd Noise Removal',
      'Drops Time-Aligned Clips onto Tracks',
      'Built for Remixes, Flips & DJ Edits',
    ],
    screenshotId: 'desktop-stemsplit-5stem',
  },
  {
    id: 'armory-21-cloud-packs',
    index: '03',
    title: '862 Studio-Ready WAVs, 16 StemKits & 21 Free In-App Packs',
    category: 'interchange',
    summary:
      'Browse 862 studio-ready WAVs and 16 StemKits with automatic tempo/key detection and Find Similar matching — then pull down 21 free expansion and sample packs right inside the app with zero paywalls.',
    specs: [
      '862 Studio-Ready WAVs Built In',
      '16 Ready-to-Flip StemKits',
      '21 Free In-App Expansion & Sample Packs',
      '1-Click Find Similar Kick / Bass / Snare',
    ],
    screenshotId: 'desktop-armory-vault',
  },
  {
    id: 'pianoroll-broadcast-interchange',
    index: '04',
    title: 'Fast Piano Roll, Open Projects & 1-Click Live Streaming Audio',
    category: 'pianoroll',
    summary:
      'Sketch chords and bass slides fast with right-click sweep erase and multi-track ghost notes, move projects cleanly across Windows, macOS, Linux, or other DAWs, and send studio audio straight into OBS, Discord, or Zoom.',
    specs: [
      'Fast Click-Draw & Right-Click Sweep Erase',
      'Expressive Slide Notes & Ghost Notes',
      'Open .dawproject Session Sharing',
      '1-Click OBS, Discord & Zoom Audio Out',
    ],
    screenshotId: 'desktop-pf-kontrol8-mixer',
  },
];
