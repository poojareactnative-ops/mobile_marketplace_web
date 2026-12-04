'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Wrench,
  MessageSquareQuote,
  Clock,
  Bell,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import ComingSoonModal, { COMING_SOON_FEATURES } from './ComingSoonModal';

const UPCOMING_MODULES = [
  COMING_SOON_FEATURES.FAULT,
  COMING_SOON_FEATURES.EXPERIENCE,
];

export default function ComingSoonSection() {
  const [activeFeature, setActiveFeature] = useState(null);

  return (
    <section
      id="coming-soon"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 relative overflow-hidden transition-colors duration-200"
    >
      {/* Subtle Ambient Section Background */}
      <div className="absolute inset-0 bg-studio-grid opacity-30 pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-10 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Upcoming Modules</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight">
            Coming Soon on SmartFix Hub
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Explore early previews of our next diagnostic &amp; community tools or reserve a launch alert.
          </p>
        </div>

        {/* Premium Coming Soon Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {UPCOMING_MODULES.map((mod) => {
            const isFault = mod.type === 'FAULT';
            const Icon = isFault ? Wrench : MessageSquareQuote;

            return (
              <div
                key={mod.type}
                onClick={() => setActiveFeature(mod)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveFeature(mod);
                  }
                }}
                className={`group relative cursor-pointer rounded-3xl bg-white dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${
                  isFault
                    ? 'hover:border-amber-500/45 dark:hover:border-amber-500/40'
                    : 'hover:border-purple-500/45 dark:hover:border-purple-500/40'
                }`}
              >
                {/* Top Full-Width Gradient Accent Strip */}
                <div
                  className={`h-1 w-full bg-gradient-to-r ${
                    isFault
                      ? 'from-amber-500 via-orange-500 to-amber-400'
                      : 'from-purple-600 via-indigo-500 to-purple-500'
                  }`}
                />

                {/* Soft Corner Aura Glow */}
                <div
                  className={`absolute -top-16 -right-16 w-44 h-44 rounded-full blur-3xl pointer-events-none transition-opacity duration-300 opacity-55 group-hover:opacity-100 ${
                    isFault ? 'bg-amber-500/15' : 'bg-purple-500/15'
                  }`}
                />

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6 relative z-10">
                  <div className="space-y-4">
                    {/* Top Row: Gradient Icon + Live Coming Soon Pill */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg transition-transform duration-300 group-hover:scale-105 ${
                            isFault
                              ? 'bg-gradient-to-tr from-amber-500 to-orange-500 text-slate-950 shadow-amber-500/25'
                              : 'bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-purple-500/25'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          {mod.badge && (
                            <span
                              className={`block text-[10px] font-black uppercase tracking-wider ${
                                isFault ? 'text-amber-600 dark:text-amber-400' : 'text-purple-600 dark:text-purple-400'
                              }`}
                            >
                              {mod.badge}
                            </span>
                          )}
                          <h3 className="text-lg sm:text-xl font-black text-slate-950 dark:text-white tracking-tight truncate">
                            {mod.title}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shrink-0 border ${
                          isFault
                            ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25'
                            : 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/25'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                            isFault ? 'bg-amber-500' : 'bg-purple-500'
                          }`}
                        />
                        <span>Coming Soon</span>
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                      {mod.description}
                    </p>

                    {/* Highlight Feature Pills */}
                    {Array.isArray(mod.highlights) && mod.highlights.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        {mod.highlights.map((point, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-[11px] font-medium text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isFault ? 'text-amber-500' : 'text-purple-500'
                              }`}
                            />
                            <span>{point}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card Action Bar */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveFeature(mod);
                      }}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black shadow-md transition active:scale-95 ${
                        isFault
                          ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-amber-500/20'
                          : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-purple-500/20'
                      }`}
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>Notify Me</span>
                    </button>

                    {mod.previewUrl && (
                      <Link
                        href={mod.previewUrl}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white bg-slate-100/80 hover:bg-slate-200/80 dark:bg-slate-800/80 dark:hover:bg-slate-800 transition"
                      >
                        <span>Explore Preview</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Coming Soon & Remind Me Modal */}
      <ComingSoonModal
        feature={activeFeature}
        onClose={() => setActiveFeature(null)}
      />
    </section>
  );
}
