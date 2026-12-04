'use client';

import React from 'react';
import Link from 'next/link';
import {
  Clock,
  MessageCircleQuestion,
  Zap,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

const STEPS = [
  {
    id: '01',
    title: '45-minute express diagnostics',
    subtitle: 'Walk-in lab inspection with transparent pricing.',
    icon: Clock,
    circleClass:
      'bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
  },
  {
    id: '02',
    title: 'Direct technician support',
    subtitle: 'Message verified repair shops on WhatsApp.',
    icon: MessageCircleQuestion,
    circleClass:
      'bg-rose-500/10 dark:bg-rose-500/15 text-rose-700 dark:text-rose-400',
  },
  {
    id: '03',
    title: 'Genuine OEM repair parts',
    subtitle: 'Authentic displays, batteries & IC components.',
    icon: Zap,
    circleClass:
      'bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-400',
  },
  {
    id: '04',
    title: '60-day warranty protection',
    subtitle: 'Live ticket tracking & verified digital invoice.',
    icon: ShieldCheck,
    circleClass:
      'bg-amber-500/10 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400',
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
        {/* Left-Aligned Minimal Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
              Taking Care of Every Device
            </p>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight leading-[1.08]">
              How SmartFix Works
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              We are all about your device&apos;s reliability and speed. That&apos;s why we connect you straight to verified local repair labs with zero middleman markup.
            </p>
          </div>

          <Link
            href="/track"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-bold text-xs shadow-sm transition self-start md:self-auto shrink-0 active:scale-95"
          >
            <span>Track Live Repair</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4-Card Minimalist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group rounded-[26px] bg-white dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800/90 p-6 sm:p-7 min-h-[205px] sm:min-h-[225px] flex flex-col justify-between shadow-[0_6px_24px_-12px_rgba(15,23,42,0.07)] hover:shadow-[0_16px_36px_-14px_rgba(15,23,42,0.14)] dark:hover:border-slate-700 hover:border-slate-300 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Soft Pastel Circular Icon Badge */}
                <div className="flex items-start justify-between">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${item.circleClass}`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.9} />
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-slate-300 dark:text-slate-700 group-hover:text-slate-400 dark:group-hover:text-slate-500 transition">
                    {item.id}
                  </span>
                </div>

                {/* Crisp Bottom-Aligned Feature Headline */}
                <div className="space-y-1.5 pt-8">
                  <h3 className="text-base sm:text-[17px] font-extrabold text-slate-950 dark:text-white tracking-tight leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
