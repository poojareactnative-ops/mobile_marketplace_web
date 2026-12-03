'use client';

import React from 'react';
import Link from 'next/link';
import {
  Wrench,
  MessageSquareQuote,
  Clock,
  CheckCircle2,
  ArrowLeft,
  Search,
  Sparkles,
} from 'lucide-react';
import Navbar from './Navbar';
import { FeatureReminderBox } from './ComingSoonModal';

/**
 * Renders an upcoming module page with a blurred preview background and
 * a centered Coming Soon notice overlay with launch reminder signup.
 */
export default function ComingSoonPageShell({ feature, children }) {
  const isFault = feature?.type === 'FAULT';
  const Icon = isFault ? Wrench : MessageSquareQuote;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex flex-col transition-colors duration-200">
      <Navbar />

      <div className="relative flex-1 max-h-[calc(100vh-4rem)] overflow-hidden">
        {/* Blurred Early Preview Background */}
        <div
          aria-hidden="true"
          className="filter blur-md sm:blur-lg opacity-55 dark:opacity-45 pointer-events-none select-none scale-[1.01]"
        >
          {children}
        </div>

        {/* Frosted Blur Backdrop & Centered Coming Soon Message */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${feature?.title || 'Module'} Coming Soon`}
          className="fixed inset-x-0 bottom-0 top-16 z-30 flex items-center justify-center p-4 sm:p-6 bg-slate-100/45 dark:bg-slate-950/60 backdrop-blur-sm overflow-y-auto"
        >
          <div className="relative w-full max-w-lg my-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 text-slate-900 dark:text-white animate-in fade-in zoom-in-95 duration-200">
            {/* Ambient Glow */}
            <div
              className={`absolute -top-12 -right-12 w-36 h-36 rounded-full blur-3xl pointer-events-none ${
                isFault ? 'bg-amber-500/20' : 'bg-purple-500/20'
              }`}
            />

            {/* Header */}
            <div className="relative flex items-start gap-4">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border shadow-lg ${
                  isFault
                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30'
                    : 'bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30'
                }`}
              >
                <Icon className="w-6 h-6" />
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                      isFault
                        ? 'bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30'
                        : 'bg-purple-500/15 text-purple-700 dark:text-purple-400 border-purple-500/30'
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    <span>Coming Soon</span>
                  </span>
                  {feature?.badge && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 dark:text-slate-400">
                      <Sparkles className="w-3 h-3" />
                      <span>{feature.badge}</span>
                    </span>
                  )}
                </div>

                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                  {feature?.title} is Launching Soon
                </h2>
              </div>
            </div>

            {/* Message */}
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {feature?.description} This section is currently locked in preview mode while our engineering team finalizes verified bench data.
            </p>

            {/* Module Highlights */}
            {Array.isArray(feature?.highlights) && feature.highlights.length > 0 && (
              <ul className="space-y-2 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
                {feature.highlights.map((item) => (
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
            )}

            {/* Email Reminder Signup */}
            <FeatureReminderBox feature={feature} />

            {/* Navigation Footer */}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2.5">
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold text-xs transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </Link>

              <Link
                href="/track"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition border ${
                  isFault
                    ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-400 border-amber-500/30'
                    : 'bg-purple-500/10 hover:bg-purple-500/20 text-purple-700 dark:text-purple-400 border-purple-500/30'
                }`}
              >
                <Search className="w-3.5 h-3.5" />
                <span>Track Repair Ticket</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
