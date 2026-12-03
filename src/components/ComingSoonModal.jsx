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
    highlights: ['Symptom-by-symptom diagnosis', 'Estimated repair costs & turnaround', 'Safe DIY checks before visiting a lab'],
    previewUrl: '/common-faults',
  },
  EXPERIENCE: {
    title: 'Experience Sharing',
    type: 'EXPERIENCE',
    badge: 'Community Hub',
    description:
      'Verified community repair logs, before & after case studies, customer reviews, and bench technician troubleshooting tips.',
    highlights: ['Verified repair turnaround stories', 'Technician board-level case notes', 'Share & upvote helpful fixes'],
    previewUrl: '/experience-share',
  },
};

export function FeatureReminderBox({ feature }) {
  const { user } = useAuth();
  const [reminderEmail, setReminderEmail] = useState('');
  const [reminderSet, setReminderSet] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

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
    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-3 text-left">
      <div className="flex items-center gap-2">
        <Bell className="w-4 h-4 text-amber-500" />
        <span className="text-xs font-bold text-slate-900 dark:text-white">
          Get Notified When It Launches
        </span>
      </div>

      {reminderSet ? (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs flex items-center gap-2 font-medium">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
          <span>
            Reminder set! We will notify <strong>{reminderEmail || 'you'}</strong> as soon as this feature goes live.
          </span>
        </div>
      ) : (
        <form onSubmit={handleSetReminder} className="space-y-2">
          {submitError && (
            <p className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
              {submitError}
            </p>
          )}
          <div className="flex flex-col xs:flex-row sm:flex-row gap-2">
            <input
              type="email"
              required
              value={reminderEmail}
              onChange={(e) => setReminderEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-900 dark:text-white placeholder-slate-400"
            />
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black rounded-xl text-xs shadow-md transition whitespace-nowrap disabled:opacity-60"
            >
              {submitting ? 'Saving...' : 'Remind Me'}
            </button>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400">
            No spam. We&apos;ll only send a single ping when the module opens for public release.
          </p>
        </form>
      )}
    </div>
  );
}

export default function ComingSoonModal({ feature, onClose }) {
  if (!feature) return null;

  const isFault = feature.type === 'FAULT';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 text-slate-900 dark:text-white animate-in zoom-in-95 duration-200"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header / Icon */}
        <div className="flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
              isFault
                ? 'bg-amber-500/15 text-amber-500 border border-amber-500/30'
                : 'bg-purple-500/15 text-purple-500 border border-purple-500/30'
            }`}
          >
            {isFault ? (
              <Wrench className="w-6 h-6" />
            ) : (
              <MessageSquareQuote className="w-6 h-6" />
            )}
          </div>
          <div className="space-y-1 pr-6">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                  isFault
                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                    : 'bg-purple-500/15 text-purple-600 dark:text-purple-400 border border-purple-500/30'
                }`}
              >
                <Clock className="w-2.5 h-2.5" />
                Coming Soon
              </span>
            </div>
            <h3 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
              {feature.title}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {feature.description}
        </p>

        {/* Remind Me Section */}
        <FeatureReminderBox feature={feature} />

        {/* Actions Footer */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-2 text-xs font-semibold rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Close
          </button>

          {feature.previewUrl && (
            <Link
              href={feature.previewUrl}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 border border-amber-500/20 transition"
            >
              <span>Preview Early Draft</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
