// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import type {
  StudioPillarSpec,
  HardwareUnit,
  WorkflowCapability,
} from '../types/phaseform';

export const STUDIO_EXPERIENCE_PILLARS: StudioPillarSpec[] = [
  {
    tag: 'FEELS LIKE HARDWARE',
    title: 'Real-Time 3D Studio Experience',
    accent: 'sapphire',
    description:
      'Powered by a real-time 3D game engine so every knob, fader, drum pad, and turntable responds smoothly and feels like touching real studio gear.',
    details: ['Ultra-Smooth 3D Interface', 'No Floating Window Clutter', 'Tactile Knobs, Pads & Decks'],
  },
  {
    tag: 'ZERO CPU CHOKE',
    title: 'Graphics Stay Off Your Audio',
    accent: 'violet',
    description:
      'Your graphics card handles all 3D visuals, waveforms, and meters — leaving your processor completely free to stack heavy bass synths and effects without crackles.',
    details: ['Silky-Smooth Waveforms', 'Heavy Synth Chains Stay Tight', 'Fast Response on Big Projects'],
  },
  {
    tag: 'NEVER LOSE A TAKE',
    title: 'Crash-Proof VST3 & CLAP Support',
    accent: 'crimson',
    description:
      'Use all your favorite third-party plugins safely. If an external plugin ever glitches or crashes, your beat keeps playing and you can reload it in one click.',
    details: ['Isolated Third-Party Plugins', 'Audio Never Drops Out', '1-Click Instant Reload'],
  },
  {
    tag: 'READY OUT OF THE BOX',
    title: '860+ Sounds + 21 Free Cloud Packs',
    accent: 'sapphire',
    description:
      'Start finishing songs on day one with 860+ ready-to-drop studio sounds, 5 built-in expansion kits, and 21 free in-app sample & expansion packs — zero subscriptions.',
    details: ['860+ Built-In Studio Sounds', '21 Free In-App Packs', 'Zero Subscriptions Ever'],
  },
];

export const STUDIO_UI_SKINS = [
  {
    name: 'Obsidian Studio',
    code: 'OBSIDIAN',
    accent: '#38BDF8',
    summary: 'Deep matte dark studio look built for long late-night writing and mixing sessions.',
  },
  {
    name: 'Brushed Titanium',
    code: 'TITANIUM',
    accent: '#94A3B8',
    summary: 'Clean metallic studio panels with crisp contrast for bright daylight rooms.',
  },
  {
    name: 'Warm Analog',
    code: 'WARM',
    accent: '#F43F5E',
    summary: 'Classic warm control-room glow highlighting walnut trim and vintage VU meters.',
  },
  {
    name: 'Neon Stage',
    code: 'NEON',
    accent: '#A855F7',
    summary: 'Vibrant sapphire, violet, and crimson club lighting for live performance energy.',
  },
  {
    name: 'Daylight Loft',
    code: 'LOFT',
    accent: '#38BDF8',
    summary: 'Open, natural studio lighting with crisp metallic highlights and clear meters.',
  },
  {
    name: 'Crimson Midnight',
    code: 'CRIMSON',
    accent: '#F43F5E',
    summary: 'Low-glare mastering finish with high-contrast crimson peak indicators.',
  },
] as const;

export const STUDIO_COMPATIBILITY = [
  'Works with Focusrite, RME, UAD, MOTU, SSL & standard Windows audio interfaces',
  'Drop in WAV, AIFF, FLAC, MP3, OGG, OPUS, and M4A/AAC files directly onto tracks',
  'Full 64-track stereo mixing with automatic timing alignment across every bus & parallel chain',
  'Open .dawproject support to move sessions between PhaseForm, Bitwig, Studio One, and Cubase',
] as const;

export const HARDWARE_UNITS_32: HardwareUnit[] = [
  // =========================================================================
  // TIER 1: HEAVYWEIGHT SYNTHS & DRUM MACHINES (#1 - #8)
  // =========================================================================
  {
    number: 1,
    name: 'PhaseForge',
    alias: '3D Wavetable Synth',
    tier: 'sound-design',
    summary:
      'Dual 3D wavetable powerhouse for huge leads, neuro reeses, lush pads, and aggressive morphing basslines with built-in filters and effects.',
    highlights: ['Dual 3D Wavetables', 'Morphing Filters', 'Built-In FX'],
    screenshotId: 'desktop-hero-arranger-pf49',
  },
  {
    number: 2,
    name: 'Square4 Reactor',
    alias: 'Heavy Bass & Riddim Monster',
    tier: 'sound-design',
    summary:
      'Click-to-mutate bass chop reactor built for tearout, riddim, and heavy dubstep — loaded with 6 distortion stages, OTT punch, clean mono sub, and 1-click stem drop.',
    highlights: ['Click-to-Mutate Core', '6 Distortion Stages', '1-Click Stem Drop'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 3,
    name: 'PF-909 Rhythm Composer',
    alias: 'Classic 16-Step Drum Machine',
    tier: 'sound-design',
    isFlagshipNew: true,
    summary:
      'Punchy 16-step drum machine with 11 classic drum voices, glowing chase keys, and instant UK Dubstep, House, and DnB grooves on both desktop and Android.',
    highlights: ['16-Step Chase Keys', '11 Classic Drum Voices', 'Desktop & Android'],
    screenshotId: 'desktop-pf909-rhythm',
  },
  {
    number: 4,
    name: 'FormantGrowl 2D',
    alias: 'Talking Bass & Vocal Growl',
    tier: 'sound-design',
    isFlagshipNew: true,
    summary:
      'Shape gnarly talking bass growls with a live vowel curve, central Growl/Morph fader, throat grit, and sub-safe low end — matched natively on Android.',
    highlights: ['Talking Bass Growls', 'Center Morph Fader', 'Desktop & Android'],
    screenshotId: 'desktop-formant-growl-2d',
  },
  {
    number: 5,
    name: 'ShellForge-DR · Ordnance-X1 · ChromaForge-32',
    alias: 'Bass & Drum Trio',
    tier: 'sound-design',
    summary:
      '4-lane genre drum builder (ShellForge-DR), 4-layer tearout bass weapon (Ordnance-X1), and color-bass chord vocoder (ChromaForge-32) with instant stem drag.',
    highlights: ['Genre Drum Builder', '4-Layer Tearout Bass', 'Color-Bass Vocoder'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 6,
    name: 'SnapRack Modular',
    tier: 'sound-design',
    summary:
      'Hands-on 3D modular synth rack with interactive patch cables, 4 sound generators, and parallel FX lanes for custom sound design.',
    highlights: ['3D Patch Cables', '4 Sound Generators', 'Modular FX Lanes'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 7,
    name: 'CyberFM-6',
    tier: 'sound-design',
    summary:
      '6-operator metallic FM synth built for sharp mechanical basses, glassy bells, and cutting electro leads.',
    highlights: ['6-Op Metallic FM', 'Visual Routing Grid', 'Built-In Drive'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 8,
    name: 'AnvilCorpus',
    tier: 'sound-design',
    summary:
      'Physical resonator that turns hits and synths into realistic metallic plates, pipes, strings, membranes, and tuned chords.',
    highlights: ['Metallic Resonator', '5 Physical Modes', 'Chord Tuning'],
    screenshotId: 'desktop-armory-vault',
  },

  // =========================================================================
  // TIER 2: MIXING, STEM SPLITTING & MASTERING (#9 - #26)
  // =========================================================================
  {
    number: 9,
    name: 'PF-KONTROL8 & Studio Console',
    alias: 'Hands-On 3D Mixer',
    tier: 'mixing-mastering',
    isFlagshipNew: true,
    summary:
      'Ride smooth 3D faders on the docked PF-KONTROL8 mixer or jump into the full 64-channel analog-style studio console with bus glue compression.',
    highlights: ['PF-KONTROL8 Mixer', '64-Channel Console', 'Master Bus Glue'],
    screenshotId: 'desktop-pf-kontrol8-mixer',
  },
  {
    number: 10,
    name: 'PrismEQ-24',
    tier: 'mixing-mastering',
    summary:
      '24-band dynamic EQ with a wide live spectrum display so you can carve mud and add air with surgical clarity.',
    highlights: ['24 Dynamic Bands', 'Live Spectrum View', 'Zero-Lag Mixing'],
    screenshotId: 'desktop-pf-kontrol8-mixer',
  },
  {
    number: 11,
    name: 'HyperOTT-3B',
    tier: 'mixing-mastering',
    summary:
      'Aggressive 3-band upward/downward compressor with draggable crossover bands to make synths and drums jump out of the mix.',
    highlights: ['Signature OTT Punch', 'Draggable Bands', 'Built-In Soft Clip'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 12,
    name: 'RazorClip & SlamBus',
    tier: 'mixing-mastering',
    summary:
      'Loudness peak-shaver and drum clipper with Hard, Soft, Tube, and Fold saturation modes plus live clipped-peak view.',
    highlights: ['4 Clipping Flavors', 'Punchy Drum Loudness', 'Live Peak Scope'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 13,
    name: 'TitanWall & SpanMaster',
    tier: 'mixing-mastering',
    summary:
      'Club-ready mastering limiter with loud-and-clean presets, true-peak protection, and built-in loudness metering for streaming or mainstage.',
    highlights: ['Club & Streaming Loudness', 'True-Peak Protection', 'Live LUFS Meters'],
    screenshotId: 'desktop-pf-kontrol8-mixer',
  },
  {
    number: 14,
    name: 'SilkTame',
    tier: 'mixing-mastering',
    summary:
      'Smooths out harsh resonances in vocals, cymbals, and screaming synths automatically — with Delta Listen to hear exactly what you remove.',
    highlights: ['Tames Harshness', '6 Smart Nodes', 'Delta Listen Solo'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 15,
    name: 'SubCarve',
    tier: 'mixing-mastering',
    summary:
      'Clears space between your kick and sub-bass automatically with a visual phase radar so your low end hits rock-solid on club subs.',
    highlights: ['Kick vs. Sub Clarity', 'Visual Phase Radar', 'Sub Enhancer'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 16,
    name: 'RiftRoar',
    tier: 'mixing-mastering',
    summary:
      'Multi-stage bass distortion and wavefolding amp for warm tape saturation, tube overdrive, or full heavy-metal crunch.',
    highlights: ['3 Distortion Stages', 'Tape / Tube / Fold', 'Stereo or Multiband'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 17,
    name: 'ThroatShift-40',
    tier: 'mixing-mastering',
    summary:
      '40-band vocal formant shifter and creative vocoder for robotic hooks, pitched vocals, and alien bass textures.',
    highlights: ['40-Band Vocoder', 'Vowel XY Pad', 'Creative Pitch Shift'],
    screenshotId: 'desktop-formant-growl-2d',
  },
  {
    number: 18,
    name: 'ZapFlux',
    tier: 'mixing-mastering',
    summary:
      'Laser-style phase disperser and rhythmic stutter shaper for snappy dubstep transients, zaps, and 1/16–1/32 drum rolls.',
    highlights: ['Laser Zaps & Pinch', 'Pitch Curve LFO', '1/16 & 1/32 Stutters'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 19,
    name: 'NovaDyn & AetherVerb',
    tier: 'mixing-mastering',
    summary:
      'Lush 3D studio reverb and 4-band spatial dynamics to give vocals, leads, and pads cinematic width without mud.',
    highlights: ['3D Room & Hall Reverb', 'Wide Stereo Depth', 'Clean Parallel Blend'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 20,
    name: 'ChaosMSEG & ChronosTap',
    tier: 'mixing-mastering',
    summary:
      'Rhythmic ping-pong delay and custom curve modulator for evolving dubstep wobbles, echoes, and wild stereo movement.',
    highlights: ['Ping-Pong Echoes', 'Draw Custom Curves', 'Rhythmic Movement'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 21,
    name: 'PunchStrip G-Bus',
    tier: 'mixing-mastering',
    summary:
      'Classic British bus compressor and musical EQ with a warm analog VU meter to glue drums and full mixes together.',
    highlights: ['Classic Bus Glue', 'Musical 4-Band EQ', 'Warm Analog VU'],
    screenshotId: 'desktop-pf-kontrol8-mixer',
  },
  {
    number: 22,
    name: 'SplitDrive VelvetTube',
    tier: 'mixing-mastering',
    summary:
      '5-band harmonic saturator with glowing dual vacuum tubes so you can keep sub-bass clean while driving mids and highs warm.',
    highlights: ['5-Band Saturation', 'Glowing Vacuum Tubes', 'Clean Sub Bypass'],
    screenshotId: 'desktop-drums-amp-head',
  },
  {
    number: 23,
    name: 'SpanMaster & PhaseScope 3D',
    tier: 'mixing-mastering',
    summary:
      'Live spectrum analyzer and 3D stereo field scope so you can check balance, width, and mono compatibility at a glance.',
    highlights: ['3D Stereo Scope', 'Live Spectrum Analyzer', 'Mono-Safe Check'],
    screenshotId: 'desktop-drums-amp-head',
  },
  {
    number: 24,
    name: 'StemSplit 5-Stem & Crowd Clean',
    alias: 'Vocal, Drum, Bass, Synth & Crowd Splitter',
    tier: 'mixing-mastering',
    isFlagshipNew: true,
    summary:
      'Split any song into Vocals, Drums, Bass, and Synths in seconds — and strip live crowd noise straight out of festival recordings.',
    highlights: ['5-Stem Splitting', 'Strip Live Crowd Noise', 'Instant Remix Tracks'],
    screenshotId: 'desktop-stemsplit-5stem',
  },
  {
    number: 25,
    name: 'SubLock & TransientForge',
    tier: 'mixing-mastering',
    summary:
      'Locks sub-bass dead-center mono for club systems while adding crisp punch or sustain to kicks, snares, and loops.',
    highlights: ['Mono Club Sub-Lock', 'Drum Attack & Punch', 'Tight Low End'],
    screenshotId: 'desktop-stemsplit-5stem',
  },
  {
    number: 26,
    name: 'Tube Amp Head & Preamp',
    tier: 'mixing-mastering',
    summary:
      'Docked preamp and cabinet tone stack right beside your drum pads to add instant analog grit, warmth, and bite.',
    highlights: ['Tube Drive & Grit', '3-Band Tone Stack', 'Cab Impulse Loader'],
    screenshotId: 'desktop-drums-amp-head',
  },

  // =========================================================================
  // TIER 3: CONTROLLERS, SOUND VAULT & DJ DECKS (#27 - #32)
  // =========================================================================
  {
    number: 27,
    name: 'PF-49 Keyboard & Fast Piano Roll',
    alias: '49-Key Light-Guide Workstation',
    tier: 'performance-hosting',
    isFlagshipNew: true,
    summary:
      '49-key light-guide workstation with 12 drum pads, faders, and XY pad — paired with a lightning-fast piano roll featuring slide notes, ghost notes, and scale lock.',
    highlights: ['49 Light-Guide Keys', 'Fast Slide & Ghost Notes', 'Scale-Lock Melodies'],
    screenshotId: 'desktop-hero-arranger-pf49',
  },
  {
    number: 28,
    name: 'StepMatrix-64 & Rhythm Generator',
    tier: 'performance-hosting',
    summary:
      '64 glowing backlit step buttons with smart pattern generators to spark instant polyrhythms, hi-hat rolls, and percussion grooves.',
    highlights: ['64 Backlit Steps', 'Instant Groove Ideas', 'Probability Fills'],
    screenshotId: 'desktop-pf909-rhythm',
  },
  {
    number: 29,
    name: 'Sound Vault & 21 Free Cloud Packs',
    alias: '860+ Built-In Sounds + Smart Search',
    tier: 'performance-hosting',
    isFlagshipNew: true,
    summary:
      '860+ ready-to-drop studio sounds, 5 built-in expansion kits, smart find-similar sample search, and 21 free in-app expansion & sample packs.',
    highlights: ['860+ Studio Sounds', '21 Free In-App Packs', 'Find Similar Sounds'],
    screenshotId: 'desktop-armory-vault',
  },
  {
    number: 30,
    name: 'Drums Dock & Live Clip Launcher',
    tier: 'performance-hosting',
    summary:
      'Switch between 16, 32, 50, or 64 backlit silicone pads for finger drumming, sample chopping, and quantized live clip launching.',
    highlights: ['16 to 64 Live Pads', 'Instant Sample Chopping', 'Beat-Synced Clips'],
    screenshotId: 'desktop-drums-amp-head',
  },
  {
    number: 31,
    name: 'Crash-Proof VST3 & CLAP Rack',
    tier: 'performance-hosting',
    summary:
      'Run all your favorite third-party synths and effects safely — if a plugin ever crashes, your song keeps playing and reloads with one click.',
    highlights: ['VST3 & CLAP Support', 'Session Never Crashes', '1-Click Reload'],
    screenshotId: 'desktop-hero-arranger-pf49',
  },
  {
    number: 32,
    name: 'Pearl DD-1200 Turntables & Wireless Link',
    alias: 'Dual Vinyl Decks + Android Sync',
    tier: 'performance-hosting',
    isFlagshipNew: true,
    summary:
      'Scratch and beatmatch on dual 3D vinyl turntables with a built-in battle mixer, and pair your Android phone or tablet wirelessly in seconds by scanning a QR code.',
    highlights: ['Dual Vinyl Scratching', 'Battle Crossfader', 'QR Wireless Pairing'],
    screenshotId: 'desktop-pearl-dd1200',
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
    title: '860+ Built-In Sounds + 21 Free In-App Packs',
    category: 'interchange',
    summary:
      'Browse 860+ studio-ready sounds with automatic tempo/key detection and Find Similar matching — then pull down 21 free expansion and sample packs right inside the app with zero subscriptions.',
    specs: [
      '860+ Ready-to-Drop Studio Sounds',
      '21 Free In-App Expansion & Sample Packs',
      '1-Click Find Similar Kick / Bass / Snare',
      'Automatic BPM & Musical Key Detection',
    ],
    screenshotId: 'desktop-armory-vault',
  },
  {
    id: 'pianoroll-broadcast-interchange',
    index: '04',
    title: 'Fast Piano Roll, Open Projects & 1-Click Live Streaming Audio',
    category: 'pianoroll',
    summary:
      'Sketch chords and bass slides fast with right-click sweep erase and multi-track ghost notes, share projects with other DAWs, and send studio audio straight into OBS, Discord, or Zoom with zero virtual cables.',
    specs: [
      'Fast Click-Draw & Right-Click Sweep Erase',
      'Expressive Slide Notes & Ghost Notes',
      'Open .dawproject Session Sharing',
      '1-Click OBS, Discord & Zoom Audio Out',
    ],
    screenshotId: 'desktop-pf-kontrol8-mixer',
  },
];
