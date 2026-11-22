// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import type {
  CryFxShaderSpec,
  HardwareUnit,
  WorkflowCapability,
} from '../types/phaseform';

export const CRYFX_SHADERS: CryFxShaderSpec[] = [
  {
    filename: 'PhaseFormHardwarePbrChassis.cfx',
    title: 'Physical Hardware PBR Chassis',
    accent: 'cyan',
    description:
      'Anisotropic brushed aluminum, titanium, gold/brass, micro-pitted forged obsidian iron, pebble-grain tolex, and oiled walnut end-cheeks with directional studio key-lighting, ambient occlusion collars, and cast drop-shadows.',
    details: ['Anisotropic Brushed Metal', 'Oiled Walnut & Pebble Tolex', 'AO Collars & Cast Shadows'],
  },
  {
    filename: 'PhaseFormSmokedGlass.cfx',
    title: 'Sunken Obsidian Glass Wells',
    accent: 'amber',
    description:
      'Deep -8 mm to -10 mm sunken obsidian display wells featuring Schlick Fresnel diagonal studio reflections layered cleanly over live high-DPI PCM waveforms and real-time spectral analyzers.',
    details: ['-8 mm to -10 mm Sunken Depth', 'Schlick Fresnel Reflections', 'High-DPI Meter Clarity'],
  },
  {
    filename: 'PhaseFormSiliconePad.cfx',
    title: 'Subsurface Elastomer Pads',
    accent: 'cyan',
    description:
      'Tactile micro-stippled silicone elastomer drum pads and console switches rendered with velocity-reactive subsurface RGB light scattering across 64-pad matrices and sequencers.',
    details: ['Micro-Stippled Silicone', 'Velocity-Reactive RGB', 'Subsurface Scattering'],
  },
  {
    filename: 'PhaseFormLedEmissive.cfx',
    title: 'HDR Emissive Telemetry Bloom',
    accent: 'amber',
    description:
      'High-dynamic-range emissive bloom driving 270° rotary value arcs, live modulation rings, damped analog VU needles, RMS-reactive glowing 12AX7 vacuum tube filaments, and peak ladders.',
    details: ['270° HDR Value Arcs', 'Glowing 12AX7 Filaments', 'Damped Analog VU Needles'],
  },
];

export const STUDIO_LIGHTING_ENVIRONMENTS = [
  {
    name: 'Obsidian Mastering Suite',
    code: 'OBSIDIAN',
    accent: '#06B6D4',
    summary: 'Low-glare matte carbon studio lighting tuned for prolonged spectral mixing and mastering.',
  },
  {
    name: 'Warm Analog Control Room',
    code: 'WARM',
    accent: '#F59E0B',
    summary: 'Warm tungsten-brass console key lighting accentuating walnut cheeks and cream VU meters.',
  },
  {
    name: 'Neon Festival Stage',
    code: 'NEON',
    accent: '#06B6D4',
    summary: 'High-contrast cyan/magenta stage cubemap with heightened emissive bloom and rim reflections.',
  },
  {
    name: 'Daylight Architectural Loft',
    code: 'LOFT',
    accent: '#F59E0B',
    summary: 'Crisp natural north-window skybox reflections highlighting milled aluminum and forged iron reliefs.',
  },
] as const;

export const AUDIO_BACKENDS = [
  'Hardware ASIO (Focusrite, RME, UAD, MOTU, SSL)',
  'WASAPI Exclusive Mode',
  'WASAPI Low-Latency Shared Mode',
  'Windows Audio',
  'DirectSound',
] as const;

export const NATIVE_CODECS = [
  '.wav (16/24/32-bit float)',
  '.aiff',
  '.flac',
  '.ogg',
  '.opus',
  '.mp3',
  '.m4a / .aac',
] as const;

export const HARDWARE_UNITS_32: HardwareUnit[] = [
  // =========================================================================
  // TIER 1: FLAGSHIP SOUND-DESIGN & PHRASE POWERHOUSES (#1 - #8)
  // =========================================================================
  {
    number: 1,
    name: 'PhaseForge WT-3D',
    tier: 'sound-design',
    summary:
      'Brushed titanium & oiled walnut 3D wavetable synthesizer with dual isometric 3D wavetable terrain wells, dual ZDF morphing filters, interactive Bezier MSEG/LFO editor, unison spread, and onboard FX.',
    highlights: ['Dual Isometric 3D Terrains', 'Dual ZDF Morphing Filters', 'Bezier MSEG/LFO'],
    screenshotId: 'daw-square4-and-wt3d',
  },
  {
    number: 2,
    name: 'Square4 Reactor',
    tier: 'sound-design',
    summary:
      'Forged dark obsidian & molten-amber 8-bay bass chop & heavy sound-design reactor featuring a sunken -10 mm 3D Molten Plasma Core (Click-to-Mutate), 6-module distortion chain, comb/flange X/Y chamber, 3-band OTT, <110 Hz mono sub-lock, and 1-Click Multi-Stem Drag-to-Timeline.',
    highlights: ['Molten Plasma Core', '6-Module Distortion', '1-Click Multi-Stem Drop'],
    screenshotId: 'daw-square4-and-wt3d',
  },
  {
    number: 3,
    name: 'ShellForge-DR',
    alias: 'Catalog Slot #30',
    tier: 'sound-design',
    isFlagshipNew: true,
    summary:
      '4-layer genre drum & flow workstation (Kick, Snares & Claps, Percs & FX, Cymbals & Rides) tailored for Tearout, Riddim, UKG, Neuro, Hybrid Trap, and Melodic Dubstep—with per-lane sample/pattern dice, genuine PCM scopes, 3D pots, Master Groove humanizer, and 1-Click 4-Stem Drag-to-Timeline.',
    highlights: ['4 Genre Drum Lanes', 'Genuine PCM Scopes', '1-Click 4-Stem Drag'],
    screenshotId: 'daw-shellforge-dr',
  },
  {
    number: 4,
    name: 'Ordnance-X1',
    alias: 'Catalog Slot #31',
    tier: 'sound-design',
    isFlagshipNew: true,
    summary:
      'Crimson-anodized 4-layer ballistic tearout gun & heavy bass phrase generator (Noise, Transient, Mid, Sub) featuring Flow mutation, <110 Hz phase-locked chest sub anchor, integrated OTT / Clipper / Comb Post-FX deck, playable 2-octave 3D trigger keybed, and 1-Click 4-Stem Drag-to-Timeline.',
    highlights: ['4 Ballistic Bass Layers', '<110 Hz Sub-Phase Lock', 'OTT / Clip / Comb Armory'],
    screenshotId: 'daw-ordnance-x1',
  },
  {
    number: 5,
    name: 'ChromaForge-32',
    alias: 'Catalog Slot #32',
    tier: 'sound-design',
    isFlagshipNew: true,
    summary:
      'CNC-milled carbon-violet real-time Color-Bass Spectral Pitch-Mapper & Harmonic Chord Resonator built on a 2048-point PFFFT phase-vocoder—with a sunken -9 mm 12-semitone Spectral Pitch-Prism waterfall, live MIDI chord input, Scale-Lock matrix, Purify extraction, <110 Hz clean mono sub bypass, Delta Listen, and 1-Click Chop Drag-to-Timeline.',
    highlights: ['2048-Pt PFFFT Vocoder', '12-Semitone Pitch-Prism', 'Delta Listen & Sub Bypass'],
    screenshotId: 'daw-chromaforge-32',
  },
  {
    number: 6,
    name: 'SnapRack Modular',
    tier: 'sound-design',
    summary:
      '3D Eurorack modular environment with countersunk M3 rails, raised generator/FX modules, 3.5 mm chrome hex jacks, interactive 3D catenary braided patch cables, and 54 fluted pots.',
    highlights: ['3.5 mm Chrome Hex Jacks', '3D Catenary Patch Cables', '54 Fluted Pots'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 7,
    name: 'CyberFM-6',
    tier: 'sound-design',
    summary:
      'Obsidian & brushed-brass 6-operator algorithmic FM synthesizer with sunken 6×6 DX modulation matrix and operator envelope scopes.',
    highlights: ['6-Op DX FM Matrix', 'Star Phase Topology', '6-Op ADSR Scopes'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 8,
    name: 'AnvilCorpus',
    tier: 'sound-design',
    summary:
      'Physical-modeling modal resonator (Pipe, Plate, Beam, String, Membrane) with live 3D spring-mass lattice visualization.',
    highlights: ['5+ Physical Modes', '3D Spring-Mass Lattice', 'Modal Chord Resonator'],
    screenshotId: 'daw-32unit-catalog',
  },

  // =========================================================================
  // TIER 2: SURGICAL MIXING, DYNAMICS, SPECTRAL & MASTERING SUITE (#9 - #26)
  // =========================================================================
  {
    number: 9,
    name: 'PhaseConsole SSL-64',
    tier: 'mixing-mastering',
    summary:
      'Full-scale British slate & walnut 64-channel mixing console with motorized 3D conductive-plastic faders, color-coded EQ/Dynamics/Aux pots, focused Left Channel Inspector, and Master G-Bus compressor.',
    highlights: ['64-Channel Mixing Desk', 'Motorized 3D Faders', 'Master G-Bus Compressor'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 10,
    name: 'PrismEQ-24',
    tier: 'mixing-mastering',
    summary:
      '24-band dynamic linear/natural/zero-latency parametric EQ with a full-width -9 mm sunken 2048-point spectrum theater and 3D metallic band pucks.',
    highlights: ['24 Dynamic Bands', 'Linear / Zero Phase', '2048-Pt Spectrum Theater'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 11,
    name: 'HyperOTT-3B',
    tier: 'mixing-mastering',
    summary:
      '3-band upward/downward multiband compressor with sunken H / M / L split-meter glass wells, draggable crossover rails, and soft-clip ceiling.',
    highlights: ['Upward / Downward OTT', 'Draggable LR4 Rails', 'Soft-Clip Ceiling'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 12,
    name: 'RazorClip & SlamBus',
    tier: 'mixing-mastering',
    summary:
      'Mastering peak-shaver and transient clipper (Hard, Soft, Tube, Fold knees) with live shaved-transient oscilloscope and sub-boom synthesis.',
    highlights: ['Hard/Soft/Tube/Fold', 'Shaved-Transient Scope', '8× Polyphase FIR'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 13,
    name: 'TitanWall & SpanMaster',
    tier: 'mixing-mastering',
    summary:
      'True-Peak brickwall mastering limiter with dual sunken LUFS (-5 .. -3 LUFS club bracket) and dBTP LED towers plus TPDF dithering.',
    highlights: ['-3 LUFS Club Bracket', '4× True-Peak Brickwall', 'TPDF Dithering'],
    screenshotId: 'daw-titanwall-subcarve',
  },
  {
    number: 14,
    name: 'SilkTame',
    tier: 'mixing-mastering',
    summary:
      'Dynamic spectral resonance suppressor with 6 3D node pucks and [DELTA LISTEN] soloing.',
    highlights: ['4096-Pt PFFT', '6 Dynamic Sensitivity Nodes', 'Delta Listen Solo'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 15,
    name: 'SubCarve',
    tier: 'mixing-mastering',
    summary:
      '32-band low-end sculptor with dual-ring Sub/Kick 0°–360° phase-alignment radar and sidechain carving.',
    highlights: ['32-Band Spectral Ducker', '0°–360° Phase Radar', 'Sub Harmonic Synth'],
    screenshotId: 'daw-titanwall-subcarve',
  },
  {
    number: 16,
    name: 'RiftRoar',
    tier: 'mixing-mastering',
    summary:
      'Pebble-grain tolex & brushed-chrome multi-stage wavefolding and dispersive bass distortion amp.',
    highlights: ['Tri-Stage Waveshaper', 'Bipolar Transfer Curve', 'Serial / M-S / Multiband'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 17,
    name: 'ThroatShift-40',
    tier: 'mixing-mastering',
    summary:
      '40-band vocal tract formant shifter with radial vocal corona and 2D A/E/I/O/U chamber.',
    highlights: ['40-Band Vocal Corona', '2D Vowel Chamber XY', 'SSB & Hilbert Shift'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 18,
    name: 'ZapFlux',
    tier: 'mixing-mastering',
    summary:
      'Cascaded all-pass phase disperser (4..64 stages) and transient laser pinch processor.',
    highlights: ['4–64 All-Pass Stages', 'Pitch Trajectory Bezier', '1/16 Stutter & 1/32 Roll'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 19,
    name: 'NovaDyn 4-Band',
    alias: 'AetherVerb Spatial',
    tier: 'mixing-mastering',
    summary:
      '3D ray-traced acoustic chamber & 4-band dynamic spatial processor.',
    highlights: ['3D Ray-Traced Chamber', '4-Band Dynamic Spatial', 'Parallel Analog Output'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 20,
    name: 'ChaosMSEG',
    alias: 'ChronosTap',
    tier: 'mixing-mastering',
    summary:
      'Ping-pong multi-tap stereo delay, 8-node Bezier rhythm spline, and Lorenz chaos modulator.',
    highlights: ['8-Node Bezier MSEG', 'Lorenz / Rossler Chaos', 'Multi-Tap Stereo Delay'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 21,
    name: 'PunchStrip G-Bus',
    alias: 'VcaBus Glue',
    tier: 'mixing-mastering',
    summary:
      'British console bus compressor with illuminated cream-amber damped analog needle VU meter.',
    highlights: ['British 4-Band EQ', 'VCA Bus Glue', 'Damped Analog VU Needle'],
    screenshotId: 'daw-punchstrip-splitdrive',
  },
  {
    number: 22,
    name: 'SplitDrive 5-Band',
    alias: 'VelvetTube',
    tier: 'mixing-mastering',
    summary:
      'Copper & walnut 5-band harmonic saturator with dual RMS-reactive glowing 12AX7 vacuum tubes.',
    highlights: ['5-Band LR4 Crossover', 'Dual Glowing 12AX7 Tubes', 'ADAA Wavefolder'],
    screenshotId: 'daw-punchstrip-splitdrive',
  },
  {
    number: 23,
    name: 'SpanMaster FFT',
    alias: 'PhaseScope 3D',
    tier: 'mixing-mastering',
    summary:
      'Sunken -9 mm 3D Lissajous Goniometer, stereo correlation sphere, and 64-bin slope-tilted FFT analyzer.',
    highlights: ['3D Correlation Sphere', '64-Bin Slope-Tilted FFT', '120 FPS GPU Sync'],
    screenshotId: 'daw-pianoroll-3d-scope',
  },
  {
    number: 24,
    name: 'StemSplit 4-Band',
    alias: 'MasterAssistant',
    tier: 'mixing-mastering',
    summary:
      'Tonal balance genre target corridor and real-time 4-stem isolation deck.',
    highlights: ['Real-Time 4-Stem Split', 'Tonal Target Corridor', '108.2 dB SNR'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 25,
    name: 'SubLock Crossover',
    alias: 'TransientForge',
    tier: 'mixing-mastering',
    summary:
      'Linkwitz-Riley sub-crossover and dual Attack/Sustain transient shaper with all-pass phase vectorscope.',
    highlights: ['LR4 24 dB/oct Sub-Lock', 'Attack/Sustain Shaper', 'Phase Vectorscope'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 26,
    name: 'FormantGrowl 2D',
    tier: 'mixing-mastering',
    summary:
      'Copper-tube & walnut 2D vowel formant bass resonator (A / E / I / O / U) with triple F1/F2/F3 peak scope.',
    highlights: ['2D Vowel XY Pad', 'Triple F1/F2/F3 Scope', 'Zero-Latency Bilinear'],
    screenshotId: 'daw-pianoroll-3d-scope',
  },

  // =========================================================================
  // TIER 3: SEQUENCERS, SAMPLERS, EXTERNAL HOSTING & LIVE PERFORMANCE (#27 - #32)
  // =========================================================================
  {
    number: 27,
    name: 'MPE Piano Roll',
    alias: 'ChordBrain Harmonizer',
    tier: 'performance-hosting',
    summary:
      'Walnut & emerald harmonic workstation with sunken 3D Circle-of-Fifths voice-leading polygon and 8 backlit 3D diatonic chord pads.',
    highlights: ['3D Circle-of-Fifths', 'Per-Note Glide & MPE', 'Scala / AnaMark Tuning'],
    screenshotId: 'daw-pianoroll-3d-scope',
  },
  {
    number: 28,
    name: 'Euclidean & Markov',
    alias: 'StepMatrix-64',
    tier: 'performance-hosting',
    summary:
      '64 (4 × 16) raised 3D backlit silicone step buttons driven by Bjorklund E(k,n) Euclidean and Markov probability lanes.',
    highlights: ['Bjorklund E(k,n) Engine', 'Markov Probability Lanes', '64 Backlit Silicone Steps'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 29,
    name: 'Smart Sample Crate',
    alias: 'BeatSlicer',
    tier: 'performance-hosting',
    summary:
      'Stereo transient waveform chopper with 8 draggable 3D diamond-head slice pins (S1..S8), acoustic transient detection, and 16 backlit 3D trigger pads.',
    highlights: ['8 Diamond Slice Pins', '24-Dim MFCC Similarity', '16 3D Trigger Pads'],
    screenshotId: 'daw-arranger-workspace',
  },
  {
    number: 30,
    name: 'Session Launch Matrix',
    tier: 'performance-hosting',
    summary:
      '8 × 8 (64-pad) 3D backlit live clip & scene launcher with quantized 4-bar launch clock.',
    highlights: ['8×8 Live Clip Matrix', 'Quantized 4-Bar Clock', 'Subsurface Silicone RGB'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 31,
    name: 'Sandboxed VST3/CLAP Rack',
    tier: 'performance-hosting',
    summary:
      '4-slot out-of-process external plugin bridge with live child PID, IPC round-trip (~23 µs), shared thread-pool, Auto-PDC, and quarantine telemetry.',
    highlights: ['Out-of-Process Isolation', '~23 µs Shared-Mem IPC', '1-Click Crash Respawn'],
    screenshotId: 'daw-32unit-catalog',
  },
  {
    number: 32,
    name: 'Hardware & :9088 Companion Hub + Dual 3D DJ Turntables',
    tier: 'performance-hosting',
    summary:
      'DirectLink :9088 LAN/USB/BLE UMP hardware bridge with ISO QR pairing matrix, paired with Dual 3D Spun-Aluminum DJ Turntables (36 chrome strobe dots, S-shaped mirror-chrome tonearms, battle crossfader, plus docked PadMatrix 64, 61-Key Weighted Waterfall Keybed, and Chord/Bass Strummer).',
    highlights: [':9088 ISO QR Bridge', 'Dual 3D Turntables', '61-Key & PadMatrix 64'],
    screenshotId: 'daw-3d-turntables-strummer',
  },
];

export const WORKFLOW_CAPABILITIES: WorkflowCapability[] = [
  {
    id: 'arranger-pcm-warp',
    index: 'WF-01',
    title: 'Genuine Multi-Resolution PCM, WSOLA Warp, Gain Curves & Take Comping',
    category: 'arranger',
    summary:
      'Every timeline clip and Asset Vault row renders dual-envelope asymmetric min/max peak + inner RMS waveforms on the GPU—paired with real-time 0.25x–4.00x WSOLA pitch-preserving clip warp, live -inf..+12 dB gain breakpoints, 1-click [REV] reversal, loop-record Take Lanes with clickless 5 ms crossfade swipe comping, and 1-click non-destructive [❄ FREEZE] down to -72 dBFS tails.',
    specs: [
      '0.25x–4.00x WSOLA Clip Warp ([<>])',
      'On-Clip Gain Envelopes & 1-Click [REV]',
      'Take Lanes + 5 ms Equal-Power Swipe Comping',
      '1-Click [❄ FREEZE] (24-bit / 48 kHz, 0% Insert CPU)',
    ],
    screenshotId: 'daw-arranger-workspace',
  },
  {
    id: 'neural-stem-demix',
    index: 'WF-02',
    title: 'Hybrid Neural ONNX & 4096-Pt Spectral 4-Stem Separation',
    category: 'arranger',
    summary:
      'Non-blocking background stem extraction isolates Vocals, Drums, Bass, and Melodic layers by combining dynamic onnxruntime neural demixing with a 4096-point STFT + HPSS + EM Wiener separation engine—dropping 4 time-aligned stems directly onto Arranger tracks without interrupting playback.',
    specs: [
      'Dynamic onnxruntime Neural Demix',
      '4096-Pt STFT + HPSS + EM Wiener Fallback',
      'Vocals / Drums / Bass / Melodic Stems',
      'Direct Multi-Track Arranger Drop',
    ],
    screenshotId: 'daw-shellforge-dr',
  },
  {
    id: 'pianoroll-microtuning',
    index: 'WF-03',
    title: 'FL-Grade Piano Roll, Per-Note Glide & Scala / AnaMark Microtuning',
    category: 'pianoroll',
    summary:
      'Engineered for rapid mouse ergonomics: single left-click note placement, body drag, right-edge resize, and held right-click continuous sweep erase coalesced into single atomic Undo/Redo steps. Includes polyphonic Slide/Glide notes, live multi-track Ghost Notes, and native Scala (.scl/.kbm) and AnaMark (.tun) 128-note microtonal frequency tables with per-key cent-deviation readouts.',
    specs: [
      'Held Right-Click Atomic Sweep Erase',
      'Per-Note Slide/Glide & Live Ghost Notes',
      'Native .scl / .kbm / .tun Microtuning',
      'CLAP_EVENT_PARAM_MOD Polyphonic Expression',
    ],
    screenshotId: 'daw-pianoroll-3d-scope',
  },
  {
    id: 'vault-mod-interchange',
    index: 'WF-04',
    title: '24-Dim MFCC Similarity, Global Mod Router, .dawproject & [BROADCAST OUT]',
    category: 'interchange',
    summary:
      'Instant cosine-similarity KNN sample matching ([≈ SIM]) using 13 MFCCs, spectral centroid, rolloff, flatness, and crest factor alongside BPM autocorrelation and Krumhansl-Schmuckler Camelot Key detection. Route 4× Global LFOs, 2× Envelope Followers, ChaosMSEG, and 16 Macros to any native or VST3/CLAP knob, exchange sessions via open .dawproject v1.0, and tap zero-cable studio audio to OBS, Discord, or Zoom while monitoring in exclusive ASIO.',
    specs: [
      '24-Dim Acoustic Similarity ([≈ SIM]) + Camelot Key',
      'Global Mod Router (4 LFOs · 2 Env · 16 Macros)',
      'Native .dawproject v1.0 XML+ZIP Interchange',
      'Zero-Cable [BROADCAST OUT] Tap (ASIO + OBS/Discord)',
    ],
    screenshotId: 'daw-32unit-catalog',
  },
];
