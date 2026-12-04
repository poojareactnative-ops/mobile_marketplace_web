'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Wrench,
  MessageSquareQuote,
  X,
  Bell,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabaseService } from '../services/supabaseService';
import { notificationService } from '../services/notificationService';

export const COMING_SOON_FEATURES = {
  FAULT: {
    title: 'Common Fault Solutions',
    type: 'FAULT',
    badge: 'Diagnostic Lab',
    description:
      'Comprehensive chip-level diagnostic guides, symptom search, DIY vs. bench checks, and estimated repair cost benchmarks.',
    highlights: [
      'Symptom-by-symptom diagnosis',
      'Estimated repair costs & turnaround',
      'Safe DIY checks before visiting a lab',
    ],
    previewUrl: '/common-faults',
  },
  EXPERIENCE: {
    title: 'Experience Sharing',
    type: 'EXPERIENCE',
    badge: 'Community Hub',
    description:
      'Verified community repair logs, before & after case studies, customer reviews, and bench technician troubleshooting tips.',
    highlights: [
      'Verified repair turnaround stories',
      'Technician board-level case notes',
      'Share & upvote helpful fixes',
    ],
    previewUrl: '/experience-share',
  },
};

export function FeatureReminderBox({ feature }) {
  const { user } = useAuth();
  const [reminderEmail, setReminderEmail] = useState('');
  const [reminderSet, setReminderSet] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const isFault = feature?.type === 'FAULT';

  useEffect(() => {
    if (!feature) return;
    setSubmitError('');
    if (user?.email) {
      setReminderEmail(user.email);
    }

    try {
      const existing = JSON.parse(localStorage.getItem('smartfix_feature_reminders') || '[]');
      const alreadySaved = existing.some(
        (item) =>
          item.feature === feature.title &&
          (!user?.email || item.email?.toLowerCase() === user.email.toLowerCase())
      );
      setReminderSet(alreadySaved);
    } catch {
      setReminderSet(false);
    }
  }, [feature, user]);

  if (!feature) return null;

  const handleSetReminder = async (e) => {
    e.preventDefault();
    const cleanEmail = reminderEmail.trim();
    if (!cleanEmail) return;

    try {
      setSubmitting(true);
      setSubmitError('');

      await supabaseService.submitCustomerInquiry({
        itemType: 'REMINDER',
        itemId: feature.type,
        itemTitle: feature.title,
        shopName: 'SmartFix Platform',
        ownerRole: 'SUPER_ADMIN',
        customerName: user?.name || cleanEmail,
        customerPhone: user?.phone || cleanEmail,
        message: `Launch reminder requested for ${feature.title} (${cleanEmail}).`,
      });

      try {
        await notificationService.addNotificationAlert({
          type: 'FEATURE_REMINDER',
          title: `🔔 Launch Reminder Request: ${feature.title}`,
          message: `${cleanEmail} requested a launch notification for ${feature.title}.`,
          recipientRole: 'SUPER_ADMIN',
        });
      } catch (notifErr) {
        console.warn('Reminder notification warning:', notifErr.message);
      }

      try {
        const existing = JSON.parse(localStorage.getItem('smartfix_feature_reminders') || '[]');
        const normalizedEmail = cleanEmail.toLowerCase();
        const duplicate = existing.some(
          (item) =>
            item.feature === feature.title &&
            item.email?.toLowerCase() === normalizedEmail
        );
        if (!duplicate) {
          existing.push({
            email: cleanEmail,
            feature: feature.title,
            date: new Date().toISOString(),
          });
          localStorage.setItem('smartfix_feature_reminders', JSON.stringify(existing));
        }
      } catch {
        // Ignore browser storage errors in private mode; DB record already saved
      }

      setReminderSet(true);
    } catch (err) {
      setSubmitError(err.message || 'Could not save launch reminder. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-2 text-left">
      {reminderSet ? (
        <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2.5 font-medium shadow-sm">
          <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <span>
            You&apos;re on the list! We&apos;ll notify <strong className="font-bold">{reminderEmail || 'you'}</strong> at launch.
          </span>
        </div>
      ) : (
        <form onSubmit={handleSetReminder} className="space-y-2">
          {submitError && (
            <p className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
              {submitError}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              required
              value={reminderEmail}
              onChange={(e) => setReminderEmail(e.target.value)}
              placeholder="Enter email for launch alert"
              className="flex-1 px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-700/80 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 transition shadow-inner"
            />
            <button
              type="submit"
              disabled={submitting}
              className={`px-4 py-2.5 font-black rounded-xl text-xs transition whitespace-nowrap disabled:opacity-60 inline-flex items-center justify-center gap-1.5 shadow-md active:scale-95 ${
                isFault
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-amber-500/20'
                  : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-purple-500/20'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              <span>{submitting ? 'Saving...' : 'Notify Me'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function ComingSoonModal({ feature, onClose }) {
  useEffect(() => {
    if (!feature) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [feature, onClose]);

  if (!feature) return null;

  const isFault = feature.type === 'FAULT';
  const Icon = isFault ? Wrench : MessageSquareQuote;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 dark:bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden text-slate-900 dark:text-white animate-in zoom-in-95 duration-200"
      >
        {/* Top Accent Ribbon & Subtle Ambient Corner Glow */}
        <div
          className={`h-1.5 w-full ${
            isFault
              ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-400'
              : 'bg-gradient-to-r from-purple-600 via-indigo-500 to-purple-500'
          }`}
        />
        <div
          className={`absolute -top-14 -right-14 w-36 h-36 rounded-full blur-3xl pointer-events-none ${
            isFault ? 'bg-amber-500/15' : 'bg-purple-500/15'
          }`}
        />

        <div className="p-6 space-y-5 relative z-10">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-3.5 pr-7">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
                isFault
                  ? 'bg-gradient-to-tr from-amber-500 to-orange-500 text-slate-950 shadow-amber-500/20'
                  : 'bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-purple-500/20'
              }`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                    isFault
                      ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25'
                      : 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/25'
                  }`}
                >
                  <Clock className="w-2.5 h-2.5" />
                  <span>Coming Soon</span>
                </span>
                {feature.badge && (
                  <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    &bull; {feature.badge}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-black tracking-tight text-slate-950 dark:text-white leading-snug">
                {feature.title}
              </h3>
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {feature.description}
          </p>

          {Array.isArray(feature.highlights) && feature.highlights.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 space-y-2">
              <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Sparkles className={`w-3 h-3 ${isFault ? 'text-amber-500' : 'text-purple-500'}`} />
                <span>What&apos;s Included at Launch</span>
              </div>
              <ul className="space-y-1.5">
                {feature.highlights.map((item, idx) => (
                  <li key={idx} className="text-[11px] text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isFault ? 'text-amber-500' : 'text-purple-500'
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <FeatureReminderBox feature={feature} />

          <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-xs font-semibold rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Close
            </button>

            {feature.previewUrl && (
              <Link
                href={feature.previewUrl}
                onClick={onClose}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl transition ${
                  isFault
                    ? 'text-amber-700 dark:text-amber-400 bg-amber-500/10 hover:bg-amber-500/15'
                    : 'text-purple-700 dark:text-purple-300 bg-purple-500/10 hover:bg-purple-500/15'
                }`}
              >
                <span>Explore Preview</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
