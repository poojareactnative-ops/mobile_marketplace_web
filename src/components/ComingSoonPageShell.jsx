'use client';

import React from 'react';
import Link from 'next/link';
import { Wrench, MessageSquareQuote, Clock, ArrowLeft } from 'lucide-react';
import Navbar from './Navbar';
import { FeatureReminderBox } from './ComingSoonModal';

/**
 * Renders an upcoming module with a blurred page preview and a minimal
 * centered Coming Soon overlay notice.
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
          className="filter blur-md opacity-45 dark:opacity-35 pointer-events-none select-none scale-[1.01]"
        >
          {children}
        </div>

        {/* Minimal Frosted Overlay & Centered Message */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${feature?.title || 'Module'} Coming Soon`}
          className="fixed inset-x-0 bottom-0 top-16 z-30 flex items-center justify-center p-4 bg-slate-100/40 dark:bg-slate-950/55 backdrop-blur-sm overflow-y-auto"
        >
          <div className="w-full max-w-sm my-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 shadow-xl text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div
              className={`w-11 h-11 rounded-2xl mx-auto flex items-center justify-center border ${
                isFault
                  ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25'
                  : 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/25'
              }`}
            >
              <Icon className="w-5 h-5" />
            </div>

            <div className="space-y-1.5">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                  isFault
                    ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25'
                    : 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/25'
                }`}
              >
                <Clock className="w-2.5 h-2.5" />
                <span>Coming Soon</span>
              </span>

              <h1 className="text-xl font-black tracking-tight text-slate-950 dark:text-white">
                {feature?.title}
              </h1>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                This module is launching soon on SmartFix Hub. Leave your email below to get notified when it opens.
              </p>
            </div>

            <FeatureReminderBox feature={feature} />

            <div className="pt-1">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
