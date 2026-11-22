// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React, { useState } from 'react';
import { Check, Copy, Mail, Terminal } from 'lucide-react';
import { CONTACT_INFO } from '../constants/assets';

export const EngineerContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.engineerEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <section id="contact" className="w-full py-16 sm:py-20 bg-[#080A0F]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="rounded-xl border border-[#1E2534] bg-[#11151E] p-6 sm:p-10 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -right-16 -top-16 w-72 h-72 rounded-full bg-[#06B6D4]/8 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#06B6D4]">
                <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>[06 // DIRECT PRODUCER &amp; ENGINEER FEEDBACK LINE]</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#F3F4F6]">
                Direct Line to the Lead Engineer&apos;s Inbox
              </h2>

              <p className="text-sm sm:text-base text-[#8E9BB0] leading-relaxed max-w-2xl">
                PhaseForm Studio and PhaseForm MIDI Deck are built by{' '}
                <strong className="text-[#F3F4F6]">{CONTACT_INFO.leadEngineer}</strong> at{' '}
                <strong className="text-[#F3F4F6]">{CONTACT_INFO.company}</strong>. Reach out
                directly to discuss DSP architecture, request new hardware rack units, suggest
                Arranger or Piano Roll refinements, or share studio workflow feedback—straight to
                the engineer writing the C++26 engine.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#1E2534] bg-[#080A0F] p-5 space-y-4 font-mono">
                <div className="flex items-center justify-between text-[11px] text-[#8E9BB0] pb-3 border-b border-[#1E2534]">
                  <span>LEAD ENGINEER</span>
                  <span className="text-[#F59E0B]">{CONTACT_INFO.leadEngineer}</span>
                </div>

                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#8E9BB0] mb-1">
                    DIRECT EMAIL
                  </div>
                  <a
                    href={`mailto:${CONTACT_INFO.engineerEmail}`}
                    className="text-sm sm:text-base font-bold text-[#06B6D4] hover:underline break-all"
                  >
                    {CONTACT_INFO.engineerEmail}
                  </a>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={`mailto:${CONTACT_INFO.engineerEmail}?subject=PhaseForm%20Studio%20%E2%80%94%20Producer%20Feedback`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-[#06B6D4] hover:bg-[#08C7E8] text-[#080A0F] font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Email Tom Slinkard</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded border border-[#1E2534] hover:border-[#F59E0B] bg-[#11151E] text-xs text-[#F3F4F6] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#06B6D4]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#8E9BB0]" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
