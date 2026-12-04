'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Wrench,
  MessageSquareQuote,
  Clock,
  Bell,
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
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Minimal Section Header */}
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <Clock className="w-3.5 h-3.5" />
            <span>Upcoming Modules</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Coming Soon on SmartFix Hub
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Preview upcoming features or get notified at launch.
          </p>
        </div>

        {/* Minimal Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                className="cursor-pointer rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                          isFault
                            ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25'
                            : 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/25'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight">
                        {mod.title}
                      </h3>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0 border ${
                        isFault
                          ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25'
                          : 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/25'
                      }`}
                    >
                      Coming Soon
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {mod.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveFeature(mod);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                      isFault
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                        : 'bg-purple-600 hover:bg-purple-500 text-white'
                    }`}
                  >
                    <Bell className="w-3.5 h-3.5" />
                    <span>Remind Me</span>
                  </button>

                  {mod.previewUrl && (
                    <Link
                      href={mod.previewUrl}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                      <span>Explore Preview</span>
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
