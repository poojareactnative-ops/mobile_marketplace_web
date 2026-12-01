'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Wrench,
  MessageSquareQuote,
  Clock,
  Bell,
  Sparkles,
  CheckCircle2,
  ArrowRight,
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
      className="py-12 sm:py-20 px-3 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-900 relative overflow-hidden transition-colors duration-200"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-1 rounded-full text-xs font-semibold text-amber-600 dark:text-amber-400 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Upcoming Platform Modules</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Coming Soon on{' '}
            <span className="bg-gradient-to-r from-amber-500 to-purple-500 bg-clip-text text-transparent">
              SmartFix Hub
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
            Explore our upcoming repair knowledge base and community bench-log hub. Set a launch reminder or preview early drafts below.
          </p>
        </div>

        {/* Coming Soon Bento Grid */}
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
                className={`cursor-pointer rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6 group ${
                  isFault
                    ? 'hover:border-amber-500/40'
                    : 'hover:border-purple-500/40'
                }`}
              >
                <div className="space-y-5">
                  {/* Top Header Row */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-110 ${
                          isFault
                            ? 'bg-amber-500/15 text-amber-500 border-amber-500/30'
                            : 'bg-purple-500/15 text-purple-500 border-purple-500/30'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span
                          className={`text-[10px] font-black uppercase tracking-wider block ${
                            isFault
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-purple-600 dark:text-purple-400'
                          }`}
                        >
                          {mod.badge}
                        </span>
                        <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                          {mod.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shrink-0 border ${
                        isFault
                          ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25'
                          : 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/25'
                      }`}
                    >
                      <Clock className="w-3 h-3" />
                      Coming Soon
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {mod.description}
                  </p>

                  {/* Feature Highlights */}
                  <ul className="space-y-2 pt-1">
                    {mod.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 font-medium"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            isFault ? 'text-amber-500' : 'text-purple-500'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Footer */}
                <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveFeature(mod);
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black shadow-sm transition transform active:scale-95 ${
                      isFault
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950'
                        : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white'
                    }`}
                  >
                    <Bell className="w-3.5 h-3.5" />
                    <span>Remind Me</span>
                  </button>

                  {mod.previewUrl && (
                    <Link
                      href={mod.previewUrl}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-800 transition"
                    >
                      <span>Preview Early Draft</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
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
