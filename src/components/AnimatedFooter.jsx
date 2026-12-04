'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Smartphone, ShieldCheck, MapPin, Phone, Mail,
  ArrowRight, Search, MessageCircle, Globe, Camera,
  Clock
} from 'lucide-react';

export default function AnimatedFooter() {
  const router = useRouter();
  const [ticketCode, setTicketCode] = useState('');

  const handleQuickTrack = (e) => {
    e.preventDefault();
    const clean = ticketCode.trim().toUpperCase();
    if (!clean) {
      router.push('/track');
      return;
    }
    router.push(`/track?ticket=${encodeURIComponent(clean)}`);
  };

  return (
    <footer className="w-full relative bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-t border-slate-200/90 dark:border-slate-800/80 overflow-hidden transition-colors duration-200">
      {/* Full-width animated gradient horizon */}
      <div className="absolute top-0 inset-x-0 h-[2px] w-full bg-gradient-to-r from-amber-500/0 via-amber-500/75 to-indigo-500/0 animate-gradient-x pointer-events-none z-20" />

      {/* Full-width seamless layered wave animation (Light & Dark adaptive) */}
      <div className="absolute top-0 inset-x-0 w-full h-36 sm:h-44 pointer-events-none overflow-hidden z-0">
        {/* Layer 1: Slow ambient wave */}
        <div className="flex w-[200%] h-full animate-wave-slow opacity-70 dark:opacity-50">
          {[0, 1].map((tile) => (
            <svg
              key={`wave-slow-${tile}`}
              className="w-1/2 h-full shrink-0 text-slate-100 dark:text-slate-900/90 fill-current"
              viewBox="0 0 1440 220"
              preserveAspectRatio="none"
            >
              <path d="M0,96C180,144,360,176,540,154.7C720,133,900,64,1080,69.3C1260,75,1350,120,1440,96L1440,0L0,0Z" />
            </svg>
          ))}
        </div>

        {/* Layer 2: Medium subtle amber tint wave */}
        <div className="absolute top-0 left-0 flex w-[200%] h-full animate-wave-medium opacity-75 dark:opacity-60">
          {[0, 1].map((tile) => (
            <svg
              key={`wave-med-${tile}`}
              className="w-1/2 h-full shrink-0 text-amber-500/[0.06] dark:text-amber-400/[0.06] fill-current"
              viewBox="0 0 1440 220"
              preserveAspectRatio="none"
            >
              <path d="M0,72C160,118,320,148,480,128C640,108,800,52,960,64C1120,76,1280,124,1440,72L1440,0L0,0Z" />
            </svg>
          ))}
        </div>
      </div>

      {/* Subtle studio dot grid & bottom ambient glow */}
      <div className="absolute inset-0 bg-studio-grid opacity-30 pointer-events-none" />
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[520px] h-48 bg-amber-500/5 dark:bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-12 sm:pt-14 pb-8 space-y-10">
        {/* Smart Quick-Track Strip */}
        <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Instant Ticket Lookup</span>
            </div>
            <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight">
              Check your device repair status or warranty certificate anytime
            </h3>
          </div>

          <form onSubmit={handleQuickTrack} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={ticketCode}
                onChange={(e) => setTicketCode(e.target.value)}
                placeholder="Ticket ID (e.g. REP-1385)"
                aria-label="Repair ticket ID"
                className="w-full pl-8 pr-3 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs font-mono font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 uppercase transition"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-black rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition shrink-0 active:scale-95"
            >
              <span>Track Live</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Main 12-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand & Trust (4 cols) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-slate-950 flex items-center justify-center font-black shadow-md shadow-amber-500/20 group-hover:scale-105 transition">
                <Smartphone className="w-5 h-5" />
              </div>
              <div className="leading-none">
                <span className="text-lg sm:text-xl font-black text-slate-950 dark:text-white tracking-tight">
                  SmartFix<span className="text-amber-500">Hub</span>
                </span>
                <span className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 tracking-wide mt-0.5">
                  Hyperlocal Mobile Care Network
                </span>
              </div>
            </Link>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              Connecting customers, certified local mobile workshops, and accessory retail partners with live diagnostic tracking, 60-day warranty certificates, and automated 2% referral settlements.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Verified Workshops &bull; 60D Warranty</span>
            </div>
          </div>

          {/* Explore Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/" className="hover:text-amber-600 dark:hover:text-amber-400 transition inline-flex items-center gap-1.5">
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link href="/track" className="hover:text-amber-600 dark:hover:text-amber-400 transition inline-flex items-center gap-1.5">
                  <span>Track Repair</span>
                </Link>
              </li>
              <li>
                <Link href="/aboutme" className="hover:text-amber-600 dark:hover:text-amber-400 transition inline-flex items-center gap-1.5">
                  <span>About Platform</span>
                </Link>
              </li>
              <li>
                <Link href="/common-faults" className="hover:text-amber-600 dark:hover:text-amber-400 transition inline-flex items-center gap-1.5">
                  <span>Common Faults</span>
                </Link>
              </li>
              <li>
                <Link href="/experience-share" className="hover:text-amber-600 dark:hover:text-amber-400 transition inline-flex items-center gap-1.5">
                  <span>Experience Share</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Partner Portals (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
              Partner Portals
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/login" className="hover:text-amber-600 dark:hover:text-amber-400 transition inline-flex items-center gap-1.5">
                  <span>Staff &amp; Partner Sign In</span>
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-amber-600 dark:hover:text-amber-400 transition inline-flex items-center gap-1.5">
                  <span>Register Repair Workshop</span>
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-amber-600 dark:hover:text-amber-400 transition inline-flex items-center gap-1.5">
                  <span>Repair Admin Workbench</span>
                </Link>
              </li>
              <li>
                <Link href="/seller" className="hover:text-amber-600 dark:hover:text-amber-400 transition inline-flex items-center gap-1.5">
                  <span>Accessory Seller Hub</span>
                </Link>
              </li>
              <li>
                <Link href="/super-admin/login" className="hover:text-purple-600 dark:hover:text-purple-400 transition inline-flex items-center gap-1.5">
                  <span>Governance Vault</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Connect (3 cols) */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
              Support &amp; Connect
            </h4>

            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Bengaluru Hub &bull; Pan-India Partner Network</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href="tel:+917224009337" className="hover:text-slate-950 dark:hover:text-white font-semibold transition">
                  +91 7224009337
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <a href="mailto:support@smartfixhub.com" className="hover:text-slate-950 dark:hover:text-white font-semibold transition truncate">
                  support@smartfixhub.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-500">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>Mon &ndash; Sat: 9:30 AM &ndash; 8:30 PM IST</span>
              </div>
            </div>

            {/* Social Action Pills */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://smartfixhub.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website"
                title="Visit Website"
                className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white flex items-center justify-center transition hover:-translate-y-0.5"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/917224009337"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Support"
                title="WhatsApp Support"
                className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-[#25D366]/50 hover:bg-[#25D366]/10 text-slate-600 dark:text-slate-400 hover:text-[#1da851] dark:hover:text-[#25D366] flex items-center justify-center transition hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-pink-500/40 hover:bg-pink-500/10 text-slate-600 dark:text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 flex items-center justify-center transition hover:-translate-y-0.5"
              >
                <Camera className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Status Strip */}
        <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 dark:text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} <strong className="text-slate-700 dark:text-slate-300 font-semibold">SmartFix Hub</strong>. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Live 2% Commission Ledger
            </span>
            <span className="text-slate-300 dark:text-slate-700">&bull;</span>
            <Link href="/track" className="hover:text-slate-900 dark:hover:text-slate-300 transition">
              Warranty Verification
            </Link>
            <span className="text-slate-300 dark:text-slate-700">&bull;</span>
            <Link href="/register" className="hover:text-slate-900 dark:hover:text-slate-300 transition">
              Become a Partner
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
