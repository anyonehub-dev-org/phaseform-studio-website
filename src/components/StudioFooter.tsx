// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React from 'react';
import { ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO } from '../constants/assets';

export const StudioFooter: React.FC = () => {
  return (
    <footer className="w-full bg-[#080A0F] border-t border-[#1E2534] pt-12 pb-14 font-mono text-xs">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#1E2534]">
          {/* Column 1: Brand & Lead Engineer */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_ASSETS.phaseformStudioLogo}
                alt="PhaseForm Studio logo"
                width={32}
                height={32}
                loading="lazy"
                className="w-8 h-8 rounded border border-[#1E2534] object-cover"
              />
              <span className="text-sm font-bold text-[#F3F4F6] tracking-tight">
                {CONTACT_INFO.company}
              </span>
            </div>
            <p className="text-xs text-[#8E9BB0] leading-relaxed font-sans">
              PhaseForm Studio &amp; PhaseForm MIDI Deck — built in C++26, CryEngine 5.7.1 DirectX
              11 PBR, and headless JUCE 9.0.5 / AVX2 DSP for Windows 10/11 x64 and Android.
            </p>
            <div className="text-[11px] text-[#8E9BB0]">
              Built by <span className="text-[#F3F4F6]">{CONTACT_INFO.leadEngineer}</span> at{' '}
              {CONTACT_INFO.company}.
            </div>
          </div>

          {/* Column 2: Showcase Navigation */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#F3F4F6] uppercase tracking-wider">
              Platform Overview
            </div>
            <ul className="space-y-1.5 text-[#8E9BB0]">
              <li>
                <a href="#architecture" className="hover:text-[#06B6D4] transition-colors">
                  Core C++26 &amp; CryEngine Architecture
                </a>
              </li>
              <li>
                <a href="#hardware-suite" className="hover:text-[#06B6D4] transition-colors">
                  32-Unit (4×8) 3D Hardware Suite
                </a>
              </li>
              <li>
                <a href="#workflows" className="hover:text-[#06B6D4] transition-colors">
                  Arranger, Piano Roll &amp; AI Demix
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#06B6D4] transition-colors">
                  Curated High-DPI Captures
                </a>
              </li>
              <li>
                <a href="#midi-deck" className="hover:text-[#06B6D4] transition-colors">
                  PhaseForm MIDI Deck Companion
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Android App Verification */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#F3F4F6] uppercase tracking-wider">
              Platform Verification
            </div>
            <ul className="space-y-2 text-[#8E9BB0]">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#06B6D4] shrink-0" aria-hidden="true" />
                <a
                  href={CONTACT_INFO.assetLinksPath}
                  className="hover:text-[#06B6D4] transition-colors break-all"
                >
                  /.well-known/assetlinks.json
                </a>
              </li>
              <li className="text-[11px]">
                Android Package:{' '}
                <span className="text-[#F3F4F6]">{CONTACT_INFO.androidPackage}</span>
              </li>
              <li className="text-[11px]">
                Desktop Host: <span className="text-[#F3F4F6]">Windows 10 / 11 (64-bit)</span>
              </li>
              <li>
                <a
                  href="https://anyonehub.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#06B6D4] transition-colors"
                >
                  <span>anyonehub.tech</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Lead Engineer Contact */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#F3F4F6] uppercase tracking-wider">
              Direct Engineer Feedback
            </div>
            <p className="text-xs text-[#8E9BB0] leading-relaxed font-sans">
              Send feature requests, DSP module ideas, and workflow feedback straight to the lead
              engineer&apos;s inbox.
            </p>
            <a
              href={`mailto:${CONTACT_INFO.engineerEmail}`}
              className="inline-flex items-center gap-2 text-[#06B6D4] hover:underline break-all"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.engineerEmail}</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Engineering Spec Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#8E9BB0] text-[11px]">
          <div>Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.</div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span>C++26 + AVX2 DSP</span>
            <span>&middot;</span>
            <span>CryEngine 5.7.1 DX11 PBR</span>
            <span>&middot;</span>
            <span>Out-of-Process VST3 &amp; CLAP 1.2</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
