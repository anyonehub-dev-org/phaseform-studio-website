// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.
import React, { useState } from 'react';
import { Check, Copy, Mail, MessageSquare } from 'lucide-react';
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
    <section id="contact" className="w-full py-16 sm:py-20 bg-[#07090F]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="rounded-xl titanium-panel p-6 sm:p-10 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -right-16 -top-16 w-72 h-72 rounded-full bg-[#2563EB]/12 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -left-16 -bottom-16 w-72 h-72 rounded-full bg-[#A855F7]/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#38BDF8]">
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>DIRECT CREATOR FEEDBACK</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#F1F5F9]">
                Got a Synth Idea or Studio Request? Tell the Builder Directly.
              </h2>

              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl">
                PhaseForm Studio is crafted by{' '}
                <strong className="text-[#F1F5F9]">{CONTACT_INFO.leadEngineer}</strong> at{' '}
                <strong className="text-[#F1F5F9]">{CONTACT_INFO.company}</strong>. No ticket
                queues or bots — email Tom directly with feature ideas, sound pack requests, or
                workflow feedback.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#1E2638] bg-[#07090F] p-5 space-y-4 font-mono">
                <div className="flex items-center justify-between text-[11px] text-[#94A3B8] pb-3 border-b border-[#1E2638]">
                  <span>CREATOR &amp; BUILDER</span>
                  <span className="text-[#A855F7]">{CONTACT_INFO.leadEngineer}</span>
                </div>

                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#94A3B8] mb-1">
                    DIRECT EMAIL
                  </div>
                  <a
                    href={`mailto:${CONTACT_INFO.engineerEmail}`}
                    className="text-sm sm:text-base font-bold text-[#38BDF8] hover:underline break-all"
                  >
                    {CONTACT_INFO.engineerEmail}
                  </a>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={`mailto:${CONTACT_INFO.engineerEmail}?subject=PhaseForm%20Studio%20%E2%80%94%20Producer%20Feedback`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-gradient-to-r from-[#2563EB] to-[#7C3AED] hover:brightness-110 text-white font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Email Tom</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded border border-[#1E2638] hover:border-[#38BDF8] bg-[#10141F] text-xs text-[#F1F5F9] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#94A3B8]" aria-hidden="true" />
                        <span>Copy Email</span>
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
