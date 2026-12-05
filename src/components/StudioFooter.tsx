// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React from 'react';
import { ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO } from '../constants/assets';
import { HARDWARE_UNITS_34 } from '../constants/catalog';

export const StudioFooter: React.FC = () => {
  return (
    <footer className="w-full bg-[#07090F] border-t border-[#1E2638] pt-12 pb-14 font-mono text-xs">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#1E2638]">
          {/* Column 1: Brand & Builder */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_ASSETS.phaseformStudioLogo}
                alt="PhaseForm Studio logo"
                width={32}
                height={32}
                loading="lazy"
                className="w-8 h-8 rounded border border-[#2E3A54] object-cover"
              />
              <span className="text-sm font-bold text-[#F1F5F9] tracking-tight">
                {CONTACT_INFO.company}
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed font-sans">
              PhaseForm Studio for Windows, macOS (Apple Silicon), Linux &amp; Android — 100% free
              with zero paywalls, 5 tactile 3D hardware studios, {HARDWARE_UNITS_34.length} built-in
              synths &amp; FX, 862 studio-ready WAVs, 16 StemKits, and 21 free in-app packs.
            </p>
            <div className="text-[11px] text-[#94A3B8]">
              Built by <span className="text-[#F1F5F9]">{CONTACT_INFO.leadEngineer}</span> at{' '}
              {CONTACT_INFO.company}.
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#F1F5F9] uppercase tracking-wider">
              Explore Studio
            </div>
            <ul className="space-y-1.5 text-[#94A3B8]">
              <li>
                <a href="#parity" className="hover:text-[#38BDF8] transition-colors">
                  Windows · macOS · Linux Parity
                </a>
              </li>
              <li>
                <a href="#architecture" className="hover:text-[#38BDF8] transition-colors">
                  5 Tactile 3D Studios &amp; 6 Skins
                </a>
              </li>
              <li>
                <a href="#hardware-suite" className="hover:text-[#38BDF8] transition-colors">
                  {HARDWARE_UNITS_34.length} Built-In Synths, Drums &amp; FX
                </a>
              </li>
              <li>
                <a href="#workflows" className="hover:text-[#38BDF8] transition-colors">
                  862 WAVs, 16 StemKits &amp; 21 Free Packs
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#38BDF8] transition-colors">
                  Real Studio Screenshots
                </a>
              </li>
              <li>
                <a href="#midi-deck" className="hover:text-[#38BDF8] transition-colors">
                  Android Companion App
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Platforms & Links */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#F1F5F9] uppercase tracking-wider">
              Platforms (v2.4 — 100% Free)
            </div>
            <ul className="space-y-2 text-[#94A3B8]">
              <li className="text-[11px]">
                Desktop:{' '}
                <span className="text-[#F1F5F9]">Windows 10/11 · macOS (Apple Silicon) · Linux</span>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.googlePlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#38BDF8] transition-colors"
                >
                  <span>Android Companion on Google Play</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <a
                  href={CONTACT_INFO.assetLinksPath}
                  className="hover:text-[#38BDF8] transition-colors break-all"
                >
                  App Link Verification
                </a>
              </li>
              <li>
                <a
                  href="https://anyonehub.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#38BDF8] transition-colors"
                >
                  <span>anyonehub.tech</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#F1F5F9] uppercase tracking-wider">
              Direct Support &amp; Ideas
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed font-sans">
              Have a question, feature wish, or sound pack idea? Send a note straight to Tom.
            </p>
            <a
              href={`mailto:${CONTACT_INFO.engineerEmail}`}
              className="inline-flex items-center gap-2 text-[#38BDF8] hover:underline break-all"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.engineerEmail}</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#94A3B8] text-[11px]">
          <div>Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.</div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span>Windows · macOS · Linux · Android</span>
            <span>&middot;</span>
            <span>{HARDWARE_UNITS_34.length} Built-In Synths &amp; FX</span>
            <span>&middot;</span>
            <span>100% Free · Zero Paywalls</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
