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
    <div className="space-y-2 text-left">
      {reminderSet ? (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs flex items-center gap-2 font-medium">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
          <span>
            We&apos;ll notify <strong>{reminderEmail || 'you'}</strong> when it launches.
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
              className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-900 dark:text-white placeholder-slate-400"
            />
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-xs transition whitespace-nowrap disabled:opacity-60 inline-flex items-center justify-center gap-1.5"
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
  if (!feature) return null;

  const isFault = feature.type === 'FAULT';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4 text-slate-900 dark:text-white animate-in zoom-in-95 duration-200"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 pr-6">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
              isFault
                ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25'
                : 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/25'
            }`}
          >
            {isFault ? <Wrench className="w-5 h-5" /> : <MessageSquareQuote className="w-5 h-5" />}
          </div>
          <div>
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${
                isFault ? 'text-amber-600 dark:text-amber-400' : 'text-purple-600 dark:text-purple-400'
              }`}
            >
              <Clock className="w-2.5 h-2.5" />
              <span>Coming Soon</span>
            </span>
            <h3 className="text-base font-black tracking-tight text-slate-950 dark:text-white">
              {feature.title}
            </h3>
          </div>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          {feature.description}
        </p>

        <FeatureReminderBox feature={feature} />

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Close
          </button>

          {feature.previewUrl && (
            <Link
              href={feature.previewUrl}
              onClick={onClose}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-lg text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 transition"
            >
              <span>Explore Preview</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
