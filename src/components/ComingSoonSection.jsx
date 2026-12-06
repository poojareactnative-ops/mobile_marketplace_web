'use client';

import React, { useState, useId } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Clock,
} from 'lucide-react';
import ComingSoonModal, { COMING_SOON_FEATURES } from './ComingSoonModal';
import { ScrollReveal } from './ScrollReveal';

const UPCOMING_MODULES = [
  COMING_SOON_FEATURES.FAULT,
  COMING_SOON_FEATURES.EXPERIENCE,
];

function FigureEightArt({ type }) {
  const uid = useId().replace(/:/g, '');
  const clipId = `fig8-${type}-${uid}`;
  const isFault = type === 'FAULT';

  return (
    <div className="relative w-full h-56 sm:h-64 flex items-center justify-center shrink-0">
      <svg
        viewBox="0 0 220 240"
        className="w-full h-full max-w-[210px] drop-shadow-[0_14px_28px_rgba(15,23,42,0.14)]"
        aria-label={isFault ? 'Diagnostic Lab Illustration' : 'Community Sharing Illustration'}
      >
        <defs>
          {/* Signature overlapping rounded figure-8 cutout matching reference */}
          <clipPath id={clipId}>
            <rect x="20" y="10" width="180" height="110" rx="44" />
            <rect x="20" y="120" width="180" height="110" rx="44" />
            <rect x="44" y="96" width="132" height="48" rx="18" />
          </clipPath>

          <linearGradient id={`bg-${clipId}`} x1="0" y1="0" x2="1" y2="1">
            {isFault ? (
              <>
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="50%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#312e81" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#312e81" />
                <stop offset="50%" stopColor="#4c1d95" />
                <stop offset="100%" stopColor="#0f172a" />
              </>
            )}
          </linearGradient>
        </defs>

        <g clipPath={`url(#${clipId})`}>
          {/* Base Canvas */}
          <rect x="0" y="0" width="220" height="240" fill={`url(#bg-${clipId})`} />

          {/* Soft Studio Glows */}
          <circle
            cx="65"
            cy="60"
            r="58"
            fill={isFault ? '#f59e0b' : '#a855f7'}
            opacity="0.22"
          />
          <circle
            cx="165"
            cy="185"
            r="64"
            fill={isFault ? '#10b981' : '#38bdf8'}
            opacity="0.24"
          />

          {/* Subtle Tech Grid */}
          <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
            <line x1="0" y1="60" x2="220" y2="60" />
            <line x1="0" y1="120" x2="220" y2="120" />
            <line x1="0" y1="180" x2="220" y2="180" />
            <line x1="55" y1="0" x2="55" y2="240" />
            <line x1="110" y1="0" x2="110" y2="240" />
            <line x1="165" y1="0" x2="165" y2="240" />
          </g>

          {isFault ? (
            /* Common Fault Solutions: PCB Logic Board & Thermal Diagnostic Visual */
            <g>
              {/* Top Stage: Smartphone Motherboard Trace */}
              <rect x="42" y="28" width="136" height="74" rx="14" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.18)" />
              <rect x="56" y="42" width="38" height="38" rx="8" fill="#f59e0b" opacity="0.9" />
              <rect x="64" y="50" width="22" height="22" rx="4" fill="#0f172a" />
              <circle cx="75" cy="61" r="4" fill="#fbbf24" />
              {/* Signal Lines */}
              <path d="M94 52 H152 M94 62 H162 M94 72 H142" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="152" cy="52" r="3" fill="#34d399" />
              <circle cx="162" cy="62" r="3" fill="#fbbf24" />

              {/* Bottom Stage: Cost & Symptom Benchmark Cards */}
              <rect x="38" y="138" width="144" height="32" rx="10" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.15)" />
              <circle cx="55" cy="154" r="6" fill="#10b981" />
              <rect x="68" y="148" width="68" height="5" rx="2.5" fill="#ffffff" opacity="0.85" />
              <rect x="68" y="157" width="44" height="4" rx="2" fill="#94a3b8" />
              <rect x="148" y="147" width="24" height="14" rx="5" fill="#f59e0b" opacity="0.9" />

              <rect x="38" y="178" width="144" height="32" rx="10" fill="rgba(255,255,255,0.09)" stroke="rgba(255,255,255,0.12)" />
              <circle cx="55" cy="194" r="6" fill="#fbbf24" />
              <rect x="68" y="188" width="76" height="5" rx="2.5" fill="#ffffff" opacity="0.85" />
              <rect x="68" y="197" width="52" height="4" rx="2" fill="#94a3b8" />
              <rect x="148" y="187" width="24" height="14" rx="5" fill="#34d399" opacity="0.9" />
            </g>
          ) : (
            /* Experience Sharing: Verified Repair Logs & Technician Story Cards */
            <g>
              {/* Top Stage: Community Story Card */}
              <rect x="40" y="28" width="140" height="74" rx="14" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.18)" />
              <circle cx="64" cy="54" r="14" fill="#c084fc" />
              <circle cx="64" cy="51" r="5" fill="#faf5ff" />
              <path d="M55 64 C56 58, 72 58, 73 64" fill="#faf5ff" />
              <rect x="86" y="45" width="76" height="6" rx="3" fill="#ffffff" opacity="0.9" />
              <rect x="86" y="57" width="54" height="5" rx="2.5" fill="#cbd5e1" opacity="0.7" />
              {/* Star ratings */}
              <g fill="#fbbf24" transform="translate(52, 78)">
                <circle cx="6" cy="6" r="4" />
                <circle cx="20" cy="6" r="4" />
                <circle cx="34" cy="6" r="4" />
                <circle cx="48" cy="6" r="4" />
                <circle cx="62" cy="6" r="4" />
              </g>

              {/* Bottom Stage: Before/After Verified Chips */}
              <rect x="38" y="138" width="68" height="70" rx="12" fill="rgba(244,63,94,0.22)" stroke="rgba(244,63,94,0.45)" />
              <rect x="52" y="150" width="40" height="28" rx="5" fill="#0f172a" />
              <path d="M62 156 L76 172 M78 158 L66 170" stroke="#fb7185" strokeWidth="2.5" strokeLinecap="round" />
              <rect x="48" y="188" width="48" height="6" rx="3" fill="#fda4af" opacity="0.8" />

              <rect x="114" y="138" width="68" height="70" rx="12" fill="rgba(16,185,129,0.22)" stroke="rgba(16,185,129,0.45)" />
              <rect x="128" y="150" width="40" height="28" rx="5" fill="#0f172a" />
              <path d="M140 164 L146 170 L158 158" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="124" y="188" width="48" height="6" rx="3" fill="#6ee7b7" opacity="0.9" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}

export default function ComingSoonSection() {
  const [activeFeature, setActiveFeature] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(0);

  return (
    <section
      id="coming-soon"
      className="scroll-mt-20 py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#071B2B] border-b border-[#071B2B]/10 dark:border-[#167D8D]/25 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
        {/* Two-Tone Editorial Header matching Reference */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#167D8D] dark:text-[#B9E4E8]/80">
                <Clock className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8]" />
                <span>Upcoming Platform Modules</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight uppercase text-[#071B2B] dark:text-[#EEEEEE] leading-tight">
                Coming Soon{' '}
                <span className="text-[#167D8D] dark:text-[#B9E4E8]">
                  on SmartFix Hub
                </span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#071B2B]/65 dark:text-[#B9E4E8]/75 max-w-sm leading-relaxed">
              Hover or tap a module card to expand its preview, explore the blurred early build, or join the launch alert list.
            </p>
          </div>
        </ScrollReveal>

        {/* Asymmetric Dual Card Container (Expanded Showcase Card + Pastel Compact Card) */}
        <ScrollReveal direction="scale" delay={100}>
          <div className="flex flex-col lg:flex-row items-stretch gap-5">
          {UPCOMING_MODULES.map((mod, idx) => {
            const isExpanded = expandedIndex === idx;
            const isFault = mod.type === 'FAULT';

            return (
              <div
                key={mod.type}
                onMouseEnter={() => setExpandedIndex(idx)}
                onClick={() => setExpandedIndex(idx)}
                className={`group relative rounded-[30px] overflow-hidden border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col justify-between ${
                  isExpanded
                    ? 'lg:w-[62%] bg-[#EEEEEE] dark:bg-[#0b2438] border-[#071B2B]/10 dark:border-[#167D8D]/40 shadow-[0_18px_45px_-20px_rgba(7,27,43,0.16)] dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.75)]'
                    : isFault
                    ? 'lg:w-[38%] bg-gradient-to-br from-[#B9E4E8] via-[#EEEEEE] to-[#B9E4E8]/70 dark:from-[#167D8D]/40 dark:via-[#0b2438] dark:to-[#071B2B] border-[#167D8D]/25 dark:border-[#167D8D]/40 shadow-sm hover:shadow-md'
                    : 'lg:w-[38%] bg-gradient-to-br from-[#B9E4E8]/85 via-[#B9E4E8]/55 to-[#167D8D]/25 dark:from-[#0b2438] dark:via-[#167D8D]/30 dark:to-[#071B2B] border-[#167D8D]/25 dark:border-[#B9E4E8]/25 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Decorative Pastel Bokeh Circles on Collapsed Card (Matching Reference Right Card) */}
                {!isExpanded && (
                  <>
                    <div className="pointer-events-none absolute -bottom-10 left-4 w-36 h-36 rounded-full bg-white/45 dark:bg-white/[0.04]" />
                    <div className="pointer-events-none absolute bottom-10 left-20 w-16 h-16 rounded-full bg-white/35 dark:bg-white/[0.03]" />
                  </>
                )}

                {isExpanded ? (
                  /* ================= EXPANDED SHOWCASE LAYOUT ================= */
                  <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 h-full relative z-10">
                    {/* Left Copy & Circular Arrow CTA */}
                    <div className="flex-1 flex flex-col justify-between h-full space-y-5 self-stretch min-w-0">
                      <div className="space-y-3">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/85 dark:bg-[#071B2B]/85 border border-[#167D8D]/25 text-[10px] font-black uppercase tracking-wider text-[#071B2B]/75 dark:text-[#B9E4E8] w-fit">
                          <span
                            className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                              isFault ? 'bg-[#167D8D]' : 'bg-[#071B2B] dark:bg-[#B9E4E8]'
                            }`}
                          />
                          <span>Coming Soon &bull; {mod.badge}</span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-black text-[#071B2B] dark:text-[#EEEEEE] tracking-tight leading-snug">
                          {mod.title}
                        </h3>

                        <p className="text-xs sm:text-[13px] text-[#071B2B]/70 dark:text-[#EEEEEE]/75 leading-relaxed line-clamp-4">
                          {mod.description}
                        </p>
                      </div>

                      {/* Bottom Read More + Notify Me Row */}
                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        {mod.previewUrl && (
                          <Link
                            href={mod.previewUrl}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-3 group/link"
                          >
                            <span className="text-xs font-extrabold text-[#071B2B] dark:text-[#EEEEEE] group-hover/link:underline">
                              Explore More
                            </span>
                            <span
                              className={`w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-transform duration-200 group-hover/link:scale-105 ${
                                isFault
                                  ? 'bg-[#167D8D] text-[#EEEEEE]'
                                  : 'bg-[#071B2B] dark:bg-[#B9E4E8] text-[#EEEEEE] dark:text-[#071B2B]'
                              }`}
                            >
                              <ArrowRight className="w-4 h-4" />
                            </span>
                          </Link>
                        )}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveFeature(mod);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 hover:bg-white dark:bg-[#071B2B] dark:hover:bg-[#167D8D]/30 border border-[#167D8D]/25 text-[11px] font-bold text-[#071B2B] dark:text-[#B9E4E8] transition shadow-sm"
                        >
                          <Bell className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8]" />
                          <span>Notify Me</span>
                        </button>
                      </div>
                    </div>

                    {/* Right Figure-8 Clipped Vector Showcase */}
                    <div className="w-full sm:w-[44%] max-w-[215px] shrink-0">
                      <FigureEightArt type={mod.type} />
                    </div>
                  </div>
                ) : (
                  /* ================= COMPACT PASTEL CARD ================= */
                  <div className="p-6 sm:p-8 flex flex-col justify-between min-h-[260px] sm:min-h-[290px] h-full relative z-10">
                    <div className="space-y-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/75 dark:bg-[#071B2B]/70 border border-[#167D8D]/25 text-[10px] font-black uppercase tracking-wider text-[#071B2B] dark:text-[#B9E4E8]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#167D8D] dark:bg-[#B9E4E8] animate-pulse" />
                        <span>Coming Soon</span>
                      </span>

                      <h3 className="text-xl sm:text-2xl font-black text-[#071B2B] dark:text-[#EEEEEE] tracking-tight leading-snug max-w-[14ch]">
                        {mod.title}
                      </h3>
                    </div>

                    <div className="pt-8 flex items-center justify-between gap-3">
                      <Link
                        href={mod.previewUrl || '/'}
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs font-extrabold text-[#071B2B] dark:text-[#EEEEEE] hover:underline"
                      >
                        Explore More
                      </Link>

                      <Link
                        href={mod.previewUrl || '/'}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Explore ${mod.title}`}
                        className="w-10 h-10 rounded-full bg-white/90 hover:bg-white dark:bg-[#071B2B]/85 dark:hover:bg-[#167D8D] border border-[#167D8D]/25 text-[#071B2B] dark:text-[#EEEEEE] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          </div>
        </ScrollReveal>
      </div>

      {/* Coming Soon & Remind Me Modal */}
      <ComingSoonModal
        feature={activeFeature}
        onClose={() => setActiveFeature(null)}
      />
    </section>
  );
}
