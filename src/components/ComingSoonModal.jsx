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
        <div className="p-3.5 rounded-2xl bg-[#B9E4E8]/35 dark:bg-[#167D8D]/20 border border-[#167D8D]/30 text-[#071B2B] dark:text-[#B9E4E8] text-xs flex items-center gap-2.5 font-medium shadow-sm">
          <div className="w-6 h-6 rounded-full bg-[#167D8D]/20 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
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
              className="flex-1 px-3.5 py-2.5 text-xs rounded-xl bg-[#EEEEEE] dark:bg-[#071B2B]/90 border border-[#167D8D]/25 focus:outline-none focus:ring-2 focus:ring-[#167D8D]/30 focus:border-[#167D8D] text-[#071B2B] dark:text-[#EEEEEE] placeholder:text-[#071B2B]/45 dark:placeholder:text-[#B9E4E8]/50 transition shadow-inner"
            />
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2.5 font-black rounded-xl text-xs transition whitespace-nowrap disabled:opacity-60 inline-flex items-center justify-center gap-1.5 shadow-md active:scale-95 bg-[#167D8D] hover:bg-[#126876] text-[#EEEEEE]"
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071B2B]/70 dark:bg-[#071B2B]/85 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-white dark:bg-[#0b2438] border border-[#167D8D]/25 dark:border-[#167D8D]/40 rounded-3xl shadow-2xl overflow-hidden text-[#071B2B] dark:text-[#EEEEEE] animate-in zoom-in-95 duration-200"
      >
        {/* Top Accent Ribbon & Subtle Ambient Corner Glow */}
        <div
          className="h-1.5 w-full bg-gradient-to-r from-[#071B2B] via-[#167D8D] to-[#B9E4E8]"
        />
        <div
          className="absolute -top-14 -right-14 w-36 h-36 rounded-full blur-3xl pointer-events-none bg-[#167D8D]/20"
        />

        <div className="p-6 space-y-5 relative z-10">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-xl text-[#071B2B]/55 dark:text-[#B9E4E8]/70 hover:text-[#071B2B] dark:hover:text-[#EEEEEE] hover:bg-[#EEEEEE] dark:hover:bg-[#071B2B] transition"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-3.5 pr-7">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
                isFault
                  ? 'bg-gradient-to-tr from-[#071B2B] to-[#167D8D] text-[#EEEEEE] shadow-[#167D8D]/25'
                  : 'bg-gradient-to-tr from-[#167D8D] to-[#B9E4E8] text-[#EEEEEE] shadow-[#167D8D]/25'
              }`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border bg-[#B9E4E8]/35 dark:bg-[#167D8D]/20 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/30"
                >
                  <Clock className="w-2.5 h-2.5" />
                  <span>Coming Soon</span>
                </span>
                {feature.badge && (
                  <span className="text-[10px] font-semibold text-[#071B2B]/60 dark:text-[#B9E4E8]/70">
                    &bull; {feature.badge}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-black tracking-tight text-[#071B2B] dark:text-[#EEEEEE] leading-snug">
                {feature.title}
              </h3>
            </div>
          </div>

          <p className="text-xs text-[#071B2B]/70 dark:text-[#EEEEEE]/80 leading-relaxed">
            {feature.description}
          </p>

          {Array.isArray(feature.highlights) && feature.highlights.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-[#EEEEEE] dark:bg-[#071B2B]/80 border border-[#167D8D]/20 space-y-2">
              <div className="text-[10px] font-black uppercase tracking-wider text-[#071B2B]/60 dark:text-[#B9E4E8]/75 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8]" />
                <span>What&apos;s Included at Launch</span>
              </div>
              <ul className="space-y-1.5">
                {feature.highlights.map((item, idx) => (
                  <li key={idx} className="text-[11px] text-[#071B2B]/80 dark:text-[#EEEEEE]/85 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[#167D8D] dark:text-[#B9E4E8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <FeatureReminderBox feature={feature} />

          <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#071B2B]/10 dark:border-[#B9E4E8]/10">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-xs font-semibold rounded-xl text-[#071B2B]/65 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-[#EEEEEE] hover:bg-[#EEEEEE] dark:hover:bg-[#071B2B] transition"
            >
              Close
            </button>

            {feature.previewUrl && (
              <Link
                href={feature.previewUrl}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl transition text-[#167D8D] dark:text-[#B9E4E8] bg-[#167D8D]/10 hover:bg-[#167D8D]/20"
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
