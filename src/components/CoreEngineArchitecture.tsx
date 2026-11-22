// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React from 'react';
import {
  Cpu,
  Layers,
  ShieldAlert,
  Sparkles,
  Sun,
  HardDrive,
  CheckCircle2,
} from 'lucide-react';
import {
  AUDIO_BACKENDS,
  CRYFX_SHADERS,
  NATIVE_CODECS,
  STUDIO_LIGHTING_ENVIRONMENTS,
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
      className="w-full py-16 sm:py-20 bg-[#080A0F] border-b border-[#1E2534]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#06B6D4] mb-2">
            [01 // CORE ENGINE &amp; SYSTEM ARCHITECTURE]
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F3F4F6] mb-3">
            Discrete-GPU CryEngine 5.7.1 PBR + Lock-Free C++26 DSP Spine
          </h2>
          <p className="text-sm sm:text-base text-[#8E9BB0] leading-relaxed">
            Traditional DAWs choke CPU cores with bloated software UI rendering, floating window
            clutter, serial mixing bottlenecks, and third-party plugin crashes. PhaseForm Studio
            decouples presentation from audio entirely: the discrete GPU drives 100% of the 3D
            hardware interface and spectral metrology at 100+ FPS while the C++26 / headless JUCE
            9.0.5 / AVX2 spine runs lock-free real-time DSP with zero allocations on the audio
            thread.
          </p>
        </div>

        {/* Pillar 1: CryEngine 5.7.1 DirectX 11 PBR Shaders */}
        <div className="rounded-xl border border-[#1E2534] bg-[#11151E] p-5 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#1E2534] mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#06B6D4] uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>DISCRETE GPU CRYENGINE 5.7.1 DIRECTX 11 PBR INTERFACE</span>
              </div>
              <h3 className="text-xl font-bold text-[#F3F4F6]">
                Four Custom CryFX Physical Hardware Shaders
              </h3>
            </div>
            <div className="text-xs font-mono text-[#8E9BB0] bg-[#080A0F] border border-[#1E2534] rounded px-3 py-1.5">
              Unified Layout: <span className="text-[#F3F4F6]">FiveZoneDockingLayoutEngine</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            {CRYFX_SHADERS.map((shader) => {
              const accentHex = shader.accent === 'cyan' ? '#06B6D4' : '#F59E0B';
              return (
                <div
                  key={shader.filename}
                  className="p-4 rounded-lg bg-[#080A0F] border border-[#1E2534] flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="text-[11px] font-mono font-semibold break-all mb-2"
                      style={{ color: accentHex }}
                    >
                      {shader.filename}
                    </div>
                    <h4 className="text-sm font-bold text-[#F3F4F6] mb-2">{shader.title}</h4>
                    <p className="text-xs text-[#8E9BB0] leading-relaxed mb-4">
                      {shader.description}
                    </p>
                  </div>
                  <ul className="space-y-1 pt-3 border-t border-[#1E2534] font-mono text-[11px] text-[#F3F4F6]">
                    {shader.details.map((detail) => (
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

          {/* 4 Live User-Selectable Studio Lighting Environments */}
          <div className="rounded-lg bg-[#080A0F] border border-[#1E2534] p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>4 Live User-Selectable Studio Lighting Environments &amp; Key/Rim Control</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox('daw-punchstrip-splitdrive')}
                className="text-[11px] font-mono text-[#06B6D4] hover:underline text-left sm:text-right cursor-pointer"
              >
                Inspect 3D PBR Materials Capture →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {STUDIO_LIGHTING_ENVIRONMENTS.map((env) => (
                <div
                  key={env.code}
                  className="p-3 rounded border border-[#1E2534] bg-[#11151E]/80"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] mb-1">
                    <span className="font-bold text-[#F3F4F6]">{env.name}</span>
                    <span
                      className="px-1.5 py-0.5 rounded text-[9px] border border-[#1E2534] bg-[#080A0F]"
                      style={{ color: env.accent }}
                    >
                      {env.code}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#8E9BB0] leading-relaxed">{env.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pillar 2 & Pillar 3 Side-by-Side: Audio Spine + Out-of-Process VST3 / CLAP 1.2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Lock-Free 64-Track Audio Spine */}
          <div className="rounded-xl border border-[#1E2534] bg-[#11151E] p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#06B6D4] uppercase tracking-wider mb-1">
                <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LOCK-FREE 64-TRACK AUDIO SPINE &amp; HARDWARE DRIVERS</span>
              </div>
              <h3 className="text-xl font-bold text-[#F3F4F6] mb-3">
                Topological Mixer DAG &amp; Unbounded Auto-PDC
              </h3>
              <p className="text-xs sm:text-sm text-[#8E9BB0] leading-relaxed mb-5">
                Driven by a Kahn topological Directed Acyclic Graph (
                <code className="text-[#06B6D4] font-mono">TopologicalMixerDagHub</code>) supporting
                arbitrary N-deep nested Group/Folder buses, parallel dry/wet chains, 3-band
                Linkwitz-Riley (24 dB/oct LR4) multiband split containers, pre/post-fader Aux A–D
                sends, and sample-accurate Plugin Delay Compensation (
                <strong className="text-[#F3F4F6]">65,536-sample rings</strong>) with 0-sample phase
                drift across parallel branches and sidechain triggers.
              </p>

              {/* Spec Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 font-mono text-xs">
                <div className="p-3 rounded bg-[#080A0F] border border-[#1E2534]">
                  <div className="text-[10px] text-[#8E9BB0] uppercase">SIMD &amp; REAL-TIME SAFETY</div>
                  <div className="text-[#F3F4F6] font-semibold mt-1">
                    AVX2 + PFFFT + FTZ/DAZ
                  </div>
                  <div className="text-[11px] text-[#8E9BB0] mt-1">
                    Lock-free SPSC telemetry queues; zero allocations or locks on the audio thread.
                  </div>
                </div>
                <div className="p-3 rounded bg-[#080A0F] border border-[#1E2534]">
                  <div className="text-[10px] text-[#8E9BB0] uppercase">AUTO-PDC PRECISION</div>
                  <div className="text-[#F59E0B] font-semibold mt-1 tabular-nums">
                    65,536-Sample Rings
                  </div>
                  <div className="text-[11px] text-[#8E9BB0] mt-1">
                    0-sample phase drift across nested folders, parallel splits, and sidechains.
                  </div>
                </div>
              </div>

              {/* 5 Native Audio Driver Backends */}
              <div className="mb-5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#F3F4F6] mb-2 flex items-center gap-2">
                  <HardDrive className="w-3.5 h-3.5 text-[#06B6D4]" aria-hidden="true" />
                  <span>5 Native Audio Driver Backends</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#8E9BB0]">
                  {AUDIO_BACKENDS.map((backend) => (
                    <li key={backend} className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[#06B6D4] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{backend}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 7 Native Audio Codecs */}
            <div className="pt-4 border-t border-[#1E2534]">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#8E9BB0] mb-2">
                7 Native Drag-and-Drop Audio Codecs
              </div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {NATIVE_CODECS.map((codec) => (
                  <span
                    key={codec}
                    className="px-2.5 py-1 rounded bg-[#080A0F] border border-[#1E2534] text-[#F3F4F6]"
                  >
                    {codec}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Crash-Proof Out-of-Process VST3 & Native CLAP 1.2 Hosting */}
          <div className="rounded-xl border border-[#1E2534] bg-[#11151E] p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#F59E0B] uppercase tracking-wider mb-1">
                <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                <span>CRASH-PROOF OUT-OF-PROCESS VST3 &amp; NATIVE CLAP 1.2 HOSTING</span>
              </div>
              <h3 className="text-xl font-bold text-[#F3F4F6] mb-3">
                Zero Host Crashes via Child-Process Job-Object Sandboxing
              </h3>
              <p className="text-xs sm:text-sm text-[#8E9BB0] leading-relaxed mb-5">
                Third-party <code className="text-[#F59E0B] font-mono">.vst3</code> and{' '}
                <code className="text-[#F59E0B] font-mono">.clap</code> plugins execute inside
                isolated Win32 Job-Object worker processes (
                <code className="text-[#06B6D4] font-mono">PhaseForm_PluginSandboxWorker</code>)
                communicating over cache-line-aligned shared memory at{' '}
                <strong className="text-[#F3F4F6] font-mono">~23 µs</strong> round-trip. If any
                third-party plugin segfaults (
                <code className="text-[#F59E0B] font-mono">0xC0000005</code>), PhaseForm Studio
                never crashes and never drops audio—automatically failing that slot to glitch-free
                dry bypass with <strong className="text-[#F3F4F6]">1-Click Worker Respawn &amp; Exact State Restoration</strong>.
              </p>

              {/* Native CLAP 1.2 Capabilities */}
              <div className="space-y-3 mb-5">
                <div className="p-3.5 rounded-lg bg-[#080A0F] border border-[#1E2534]">
                  <div className="flex items-center justify-between font-mono text-xs mb-1">
                    <span className="font-bold text-[#06B6D4]">CLAP_EVENT_PARAM_MOD</span>
                    <span className="text-[10px] text-[#8E9BB0]">POLYPHONIC PER-NOTE</span>
                  </div>
                  <p className="text-xs text-[#8E9BB0] leading-relaxed">
                    Dedicated lock-free CLAP 1.2 C ABI event sideband delivering non-destructive
                    per-note filter, pitch, and expression modulation directly from the Piano Roll
                    and Global Modulation Router.
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#080A0F] border border-[#1E2534]">
                  <div className="flex items-center justify-between font-mono text-xs mb-1">
                    <span className="font-bold text-[#F59E0B]">CLAP_EXT_THREAD_POOL</span>
                    <span className="text-[10px] text-[#8E9BB0]">SHARED MULTI-CORE</span>
                  </div>
                  <p className="text-xs text-[#8E9BB0] leading-relaxed">
                    Enables polyphonic CLAP instruments to parallelize voices across PhaseForm
                    Studio&apos;s lock-free worker thread pool without fighting the main audio thread.
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#080A0F] border border-[#1E2534]">
                  <div className="flex items-center justify-between font-mono text-xs mb-1">
                    <span className="font-bold text-[#06B6D4]">
                      VST3 createEditor() &amp; CLAP_EXT_GUI
                    </span>
                    <span className="text-[10px] text-[#8E9BB0]">ISOLATED GUIs</span>
                  </div>
                  <p className="text-xs text-[#8E9BB0] leading-relaxed">
                    Floating third-party plugin editor windows execute inside the worker process,
                    backed by an out-of-process crash-safe scanner and automatic quarantine
                    blacklist.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1E2534] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#8E9BB0]">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                <span>IPC Round-Trip: ~23 µs Cache-Line Shared Memory</span>
              </span>
              <span className="text-[#06B6D4]">Quarantine Scanner Active</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
