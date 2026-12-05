'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Clock,
  MessageCircleQuestion,
  Zap,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const STEPS = [
  {
    id: '01',
    title: '45-minute express diagnostics',
    subtitle: 'Walk-in lab inspection with transparent pricing.',
    icon: Clock,
    circleClass:
      'bg-[#B9E4E8]/60 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8]',
  },
  {
    id: '02',
    title: 'Direct technician support',
    subtitle: 'Message verified repair shops on WhatsApp.',
    icon: MessageCircleQuestion,
    circleClass:
      'bg-[#167D8D]/15 dark:bg-[#167D8D]/30 text-[#167D8D] dark:text-[#B9E4E8]',
  },
  {
    id: '03',
    title: 'Genuine OEM repair parts',
    subtitle: 'Authentic displays, batteries & IC components.',
    icon: Zap,
    circleClass:
      'bg-[#B9E4E8]/75 dark:bg-[#B9E4E8]/15 text-[#071B2B] dark:text-[#B9E4E8]',
  },
  {
    id: '04',
    title: '60-day warranty protection',
    subtitle: 'Live ticket tracking & verified digital invoice.',
    icon: ShieldCheck,
    circleClass:
      'bg-[#071B2B]/10 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8]',
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  // Viewport-centered parallax tracker (-1 entering -> 0 centered -> +1 leaving)
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = null;
    const updateParallax = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      const centerDelta =
        (rect.top + rect.height / 2 - viewportH / 2) / viewportH;
      const clamped = Math.max(-1, Math.min(1, centerDelta));
      setParallaxOffset(clamped);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="scroll-mt-16 relative min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EEEEEE]/50 dark:bg-[#071B2B] border-b border-[#071B2B]/10 dark:border-[#167D8D]/25 transition-colors duration-200"
    >
      {/* Parallax Ambient Studio Blobs */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(0, ${parallaxOffset * 48}px, 0)`,
        }}
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#B9E4E8]/55 dark:bg-[#167D8D]/20 blur-[120px] will-change-transform"
      />
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(0, ${parallaxOffset * -48}px, 0)`,
        }}
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#167D8D]/15 dark:bg-[#B9E4E8]/10 blur-[120px] will-change-transform"
      />

      {/* Parallax Watermark Typography Layer */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${parallaxOffset * -42}px, ${parallaxOffset * 26}px, 0)`,
        }}
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-black uppercase tracking-[0.22em] text-[15vw] sm:text-[12vw] leading-none text-[#071B2B]/[0.03] dark:text-[#B9E4E8]/[0.04] whitespace-nowrap will-change-transform"
      >
        SMARTFIX
      </div>

      <div className="max-w-7xl w-full mx-auto space-y-10 sm:space-y-14 relative z-10">
        {/* Left-Aligned Kinetic Editorial Header with Subtle Vertical Parallax */}
        <div
          style={{
            transform: `translate3d(0, ${parallaxOffset * -16}px, 0)`,
          }}
          className="will-change-transform transition-transform duration-75 ease-out"
        >
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#167D8D] dark:text-[#B9E4E8]/80">
                  Taking Care of Every Device
                </p>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.06]">
                  <span className="text-[#071B2B] dark:text-[#EEEEEE]">How </span>
                  <span className="bg-gradient-to-r from-[#071B2B] via-[#167D8D] to-[#071B2B] dark:from-[#EEEEEE] dark:via-[#B9E4E8] dark:to-[#EEEEEE] bg-clip-text text-transparent animate-text-shimmer">
                    SmartFix Works
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#071B2B]/70 dark:text-[#B9E4E8]/75 leading-relaxed max-w-xl">
                  We are all about your device&apos;s reliability and speed. That&apos;s why we connect you straight to verified local repair labs with zero middleman markup.
                </p>
              </div>

              <Link
                href="/track"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#167D8D] hover:bg-[#126876] dark:bg-[#B9E4E8] dark:hover:bg-[#EEEEEE] text-[#EEEEEE] dark:text-[#071B2B] font-bold text-xs shadow-md transition self-start md:self-auto shrink-0 active:scale-95"
              >
                <span>Track Live Repair</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* 4-Card Minimalist Grid with Opposing-Depth Scroll Parallax */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            const depthSign = idx % 2 === 0 ? -1 : 1;
            const cardTranslateY = depthSign * parallaxOffset * 18;
            const cardScale = 1 - Math.abs(parallaxOffset) * 0.02;

            return (
              <div
                key={item.id}
                style={{
                  transform: `translate3d(0, ${cardTranslateY}px, 0) scale(${cardScale})`,
                }}
                className="h-full transition-transform duration-75 ease-out will-change-transform"
              >
                <ScrollReveal delay={idx * 90} className="h-full">
                  <div className="group h-full rounded-[26px] bg-white dark:bg-[#0b2438]/90 backdrop-blur-sm border border-[#071B2B]/10 dark:border-[#167D8D]/30 p-6 sm:p-7 min-h-[220px] sm:min-h-[245px] flex flex-col justify-between shadow-[0_6px_24px_-12px_rgba(7,27,43,0.08)] hover:shadow-[0_18px_40px_-14px_rgba(22,125,141,0.22)] dark:hover:border-[#B9E4E8]/45 hover:border-[#167D8D]/50 transition-all duration-300 hover:-translate-y-1.5">
                    {/* Soft Pastel Circular Icon Badge */}
                    <div className="flex items-start justify-between">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${item.circleClass}`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.9} />
                      </div>
                      <span className="text-[10px] font-mono font-semibold text-[#071B2B]/25 dark:text-[#B9E4E8]/30 group-hover:text-[#167D8D] dark:group-hover:text-[#B9E4E8] transition">
                        {item.id}
                      </span>
                    </div>

                    {/* Crisp Bottom-Aligned Feature Headline */}
                    <div className="space-y-1.5 pt-8">
                      <h3 className="text-base sm:text-[17px] font-extrabold text-[#071B2B] dark:text-[#EEEEEE] tracking-tight leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-[#071B2B]/65 dark:text-[#B9E4E8]/70 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
