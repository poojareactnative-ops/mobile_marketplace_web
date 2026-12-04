'use client';

import React from 'react';
import Link from 'next/link';
import {
  Wrench,
  MessageSquareQuote,
  Clock,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import Navbar from './Navbar';
import { FeatureReminderBox } from './ComingSoonModal';

/**
 * Renders an upcoming module with a blurred page preview behind
 * a polished, centered Coming Soon launch card.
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

        {/* Frosted Overlay & Centered Launch Card */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${feature?.title || 'Module'} Coming Soon`}
          className="fixed inset-x-0 bottom-0 top-16 z-30 flex items-center justify-center p-4 bg-slate-100/45 dark:bg-slate-950/60 backdrop-blur-sm overflow-y-auto"
        >
          <div className="relative w-full max-w-md my-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-slate-200/90 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Animated Top Accent Line */}
            <div
              className={`h-1.5 w-full animate-gradient-x ${
                isFault
                  ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-400'
                  : 'bg-gradient-to-r from-purple-600 via-indigo-500 to-purple-500'
              }`}
            />

            {/* Soft Top Glow */}
            <div
              className={`absolute -top-16 left-1/2 -translate-x-1/2 w-56 h-32 rounded-full blur-3xl pointer-events-none ${
                isFault ? 'bg-amber-500/20' : 'bg-purple-500/20'
              }`}
            />

            <div className="p-6 sm:p-7 space-y-5 relative z-10 text-center">
              {/* Glowing Gradient Icon Emblem */}
              <div className="relative w-14 h-14 mx-auto">
                <div
                  className={`absolute inset-0 rounded-2xl blur-md opacity-40 ${
                    isFault ? 'bg-amber-500' : 'bg-purple-500'
                  }`}
                />
                <div
                  className={`relative w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${
                    isFault
                      ? 'bg-gradient-to-tr from-amber-500 to-orange-500 text-slate-950'
                      : 'bg-gradient-to-tr from-purple-600 to-indigo-600 text-white'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
              </div>

              {/* Badge, Title & Subtitle */}
              <div className="space-y-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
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
                  <span>Coming Soon &bull; {feature?.badge || 'Preview'}</span>
                </span>

                <h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                  {feature?.title}
                </h1>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm mx-auto">
                  {feature?.description || 'This module is launching soon on SmartFix Hub. Leave your email below to get notified first.'}
                </p>
              </div>

              {/* Compact Feature Highlights */}
              {Array.isArray(feature?.highlights) && feature.highlights.length > 0 && (
                <div className="p-3.5 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 text-left space-y-1.5">
                  <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 pb-0.5">
                    <Sparkles className={`w-3 h-3 ${isFault ? 'text-amber-500' : 'text-purple-500'}`} />
                    <span>Launch Highlights</span>
                  </div>
                  {feature.highlights.map((point, idx) => (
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

              {/* Notify Me Form */}
              <FeatureReminderBox feature={feature} />

              {/* Footer Action */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Clock className="w-3 h-3" />
                  <span>Early Access Waitlist</span>
                </span>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 font-bold text-slate-800 dark:text-slate-200 transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Home</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
