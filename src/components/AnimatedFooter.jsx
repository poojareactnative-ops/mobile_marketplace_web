'use client';

import React from 'react';
import Link from 'next/link';
import { ScrollReveal } from './ScrollReveal';

function BrandMiniBot() {
  return (
    <svg viewBox="0 0 42 42" className="w-8 h-8 shrink-0" aria-hidden="true">
      {/* Antenna */}
      <line x1="21" y1="3" x2="21" y2="11" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="21" cy="3" r="2.2" fill="currentColor" />
      {/* Round Body */}
      <rect x="9" y="10" width="24" height="20" rx="10" fill="currentColor" />
      {/* Arms */}
      <path d="M9 19 C4 19, 4 26, 7 28" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M33 19 C38 19, 38 26, 35 28" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      {/* Legs */}
      <line x1="16" y1="29" x2="16" y2="37" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="26" y1="29" x2="26" y2="37" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      {/* Eyes */}
      <circle cx="16.5" cy="19.5" r="2.3" fill="#EEEEEE" className="dark:fill-[#071B2B]" />
      <circle cx="25.5" cy="19.5" r="2.3" fill="#EEEEEE" className="dark:fill-[#071B2B]" />
    </svg>
  );
}

function BigPeekingBot() {
  return (
    <svg
      viewBox="0 0 180 150"
      className="w-36 sm:w-44 h-auto drop-shadow-md"
      aria-hidden="true"
    >
      {/* Long angled antenna */}
      <path d="M58 64 L40 12 L52 10 L70 60 Z" fill="#071B2B" />
      {/* Dome Head */}
      <circle cx="88" cy="112" r="56" fill="#B9E4E8" stroke="#071B2B" strokeWidth="6" />
      {/* Big Dark Eyes */}
      <ellipse cx="66" cy="108" rx="14" ry="18" fill="#071B2B" />
      <ellipse cx="106" cy="108" rx="14" ry="18" fill="#071B2B" />
      {/* Specular Eye Highlights */}
      <circle cx="62" cy="102" r="4" fill="#167D8D" opacity="0.85" />
      <circle cx="102" cy="102" r="4" fill="#167D8D" opacity="0.85" />
    </svg>
  );
}

function StandingEdgeBot() {
  return (
    <svg
      viewBox="0 0 100 110"
      className="w-16 sm:w-20 h-auto animate-float-slow"
      aria-hidden="true"
    >
      {/* Antenna */}
      <rect x="47" y="4" width="6" height="16" rx="3" fill="#071B2B" />
      {/* Ears */}
      <circle cx="24" cy="36" r="9" fill="#071B2B" />
      <circle cx="76" cy="36" r="9" fill="#071B2B" />
      {/* Head */}
      <rect x="26" y="18" width="48" height="44" rx="18" fill="#071B2B" />
      {/* Eyes & Smile */}
      <circle cx="41" cy="36" r="5.5" fill="#B9E4E8" />
      <circle cx="59" cy="36" r="5.5" fill="#B9E4E8" />
      <circle cx="40" cy="35" r="2" fill="#071B2B" />
      <circle cx="58" cy="35" r="2" fill="#071B2B" />
      <rect x="41" y="47" width="18" height="6" rx="3" fill="#167D8D" />
      {/* Arms hanging down */}
      <path d="M27 42 C14 48, 16 74, 24 80" stroke="#071B2B" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M73 42 C86 48, 84 74, 76 80" stroke="#071B2B" strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* Legs standing on card edge */}
      <path d="M40 60 V94 H32" stroke="#071B2B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M60 60 V94 H68" stroke="#071B2B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function SittingEdgeBot() {
  return (
    <svg
      viewBox="0 0 110 110"
      className="w-20 sm:w-24 h-auto animate-float-delayed"
      aria-hidden="true"
    >
      {/* Antenna */}
      <path d="M60 28 L72 6 L77 9 L66 30 Z" fill="#071B2B" />
      {/* Wing / Hand arms */}
      <path d="M28 52 C14 46, 10 58, 18 68 C22 72, 30 68, 34 62 Z" fill="#071B2B" />
      <path d="M82 52 C96 46, 100 58, 92 68 C88 72, 80 68, 76 62 Z" fill="#071B2B" />
      {/* Round Body */}
      <ellipse cx="55" cy="52" rx="28" ry="24" fill="#B9E4E8" stroke="#071B2B" strokeWidth="4.5" />
      {/* Big Expressive Eyes */}
      <circle cx="44" cy="50" r="6" fill="#071B2B" />
      <circle cx="66" cy="50" r="6" fill="#071B2B" />
      <circle cx="42" cy="48" r="2" fill="#EEEEEE" />
      <circle cx="64" cy="48" r="2" fill="#EEEEEE" />
      <path d="M49 58 Q55 62 61 58" stroke="#071B2B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Dangling Legs over Card Border */}
      <path d="M44 74 L32 94 L25 90" stroke="#071B2B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M64 74 L56 96 L48 93" stroke="#071B2B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function CornerBottomBot() {
  return (
    <svg
      viewBox="0 0 90 90"
      className="w-16 sm:w-20 h-auto"
      aria-hidden="true"
    >
      <rect x="42" y="4" width="6" height="16" rx="3" fill="#071B2B" />
      <rect x="18" y="20" width="54" height="58" rx="18" fill="#071B2B" />
      <circle cx="35" cy="46" r="9" fill="#B9E4E8" />
      <circle cx="55" cy="46" r="9" fill="#B9E4E8" />
      <circle cx="34" cy="45" r="3.5" fill="#071B2B" />
      <circle cx="54" cy="45" r="3.5" fill="#071B2B" />
    </svg>
  );
}

export default function AnimatedFooter() {
  return (
    <footer className="w-full relative overflow-hidden bg-[#EEEEEE] dark:bg-[#071B2B] pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      {/* Slanted Deep Teal Color-Block Stage Behind the Footer Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-6%] bottom-[-10%] top-12 sm:top-14 -rotate-[2.4deg] rounded-t-[36px] bg-[#167D8D] dark:bg-[#0d4d57] shadow-2xl"
      />

      {/* Extra Bottom-Right & Bottom-Left Peeking Accents */}
      <div
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute bottom-0 right-5 lg:right-10 z-20"
      >
        <CornerBottomBot />
      </div>

      {/* Main Floating Card Wrapper (Relative for Peeking Mascots) */}
      <div className="max-w-7xl mx-auto relative z-10 mt-12 sm:mt-16">
        <ScrollReveal direction="scale">
          <div className="relative">
            {/* Mascot 1: Large Bot Peeking from Behind Top-Left of Card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 sm:-top-24 left-4 sm:left-10 z-0"
            >
              <BigPeekingBot />
            </div>

            {/* Mascot 2: Small Bot Standing Right on Card Top Edge */}
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -top-[74px] right-[26%] lg:right-[28%] z-20"
            >
              <StandingEdgeBot />
            </div>

            {/* Mascot 3: Cute Bot Sitting & Dangling Legs Over Top-Right Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-[58px] right-4 sm:right-[10%] lg:right-[13%] z-20"
            >
              <SittingEdgeBot />
            </div>

            {/* Crisp Floating Rounded White / Dark Navy Card */}
            <div className="relative z-10 rounded-[28px] sm:rounded-[32px] bg-white dark:bg-[#0b2438] border border-[#071B2B]/10 dark:border-[#167D8D]/40 shadow-[0_30px_80px_-20px_rgba(7,27,43,0.35)] p-8 sm:p-12 lg:p-14 flex flex-col justify-between min-h-[360px] sm:min-h-[420px] lg:min-h-[450px] gap-16">
              {/* Top Row: Bold Logo + 3 Link Columns + Outlined "Contact us" Button */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10">
                {/* Brand Mark + Columns Wrapper */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-10 flex-1 max-w-4xl">
                  {/* Brand Wordmark */}
                  <div className="col-span-2 sm:col-span-1">
                    <Link
                      href="/"
                      className="inline-flex items-center gap-2 text-[#071B2B] dark:text-[#EEEEEE] group"
                    >
                      <BrandMiniBot />
                      <span className="text-2xl font-black tracking-tighter uppercase leading-none group-hover:text-[#167D8D] dark:group-hover:text-[#B9E4E8] transition">
                        SMARTFIX
                      </span>
                    </Link>
                  </div>

                  {/* Column 1: Explore */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold text-[#071B2B] dark:text-[#EEEEEE]">
                      Explore
                    </h4>
                    <ul className="space-y-2 text-xs font-medium text-[#071B2B]/70 dark:text-[#B9E4E8]/75">
                      <li>
                        <Link href="/#how-it-works" className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition">
                          How it works
                        </Link>
                      </li>
                      <li>
                        <Link href="/track" className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition">
                          Track repair
                        </Link>
                      </li>
                      <li>
                        <Link href="/#featured-workshops" className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition">
                          Certified labs
                        </Link>
                      </li>
                      <li>
                        <Link href="/common-faults" className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition">
                          Fault guides
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Column 2: Partners */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold text-[#071B2B] dark:text-[#EEEEEE]">
                      Discover
                    </h4>
                    <ul className="space-y-2 text-xs font-medium text-[#071B2B]/70 dark:text-[#B9E4E8]/75">
                      <li>
                        <Link href="/register" className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition">
                          Register workshop
                        </Link>
                      </li>
                      <li>
                        <Link href="/login" className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition">
                          Partner portal
                        </Link>
                      </li>
                      <li>
                        <Link href="/experience-share" className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition">
                          Community stories
                        </Link>
                      </li>
                      <li>
                        <Link href="/aboutme" className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition">
                          About platform
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Column 3: Social media */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold text-[#071B2B] dark:text-[#EEEEEE]">
                      Social media
                    </h4>
                    <ul className="space-y-2 text-xs font-medium text-[#071B2B]/70 dark:text-[#B9E4E8]/75">
                      <li>
                        <a
                          href="https://wa.me/917224009337"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition"
                        >
                          WhatsApp
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://instagram.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition"
                        >
                          Instagram
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://smartfixhub.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition"
                        >
                          Website
                        </a>
                      </li>
                      <li>
                        <a
                          href="tel:+917224009337"
                          className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition font-mono"
                        >
                          +91 7224009337
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Right Outlined "Contact us" CTA Button */}
                <div className="shrink-0">
                  <a
                    href="https://wa.me/917224009337"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl border border-[#167D8D]/40 dark:border-[#B9E4E8]/35 bg-white dark:bg-[#071B2B] hover:bg-[#167D8D] hover:text-[#EEEEEE] hover:border-[#167D8D] dark:hover:bg-[#B9E4E8] dark:hover:text-[#071B2B] text-[#071B2B] dark:text-[#EEEEEE] text-xs font-bold transition shadow-sm active:scale-95"
                  >
                    Contact us
                  </a>
                </div>
              </div>

              {/* Bottom Legal & Support Row inside Card */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[11px] font-medium text-[#071B2B]/60 dark:text-[#B9E4E8]/70">
                <div className="space-y-0.5 leading-relaxed">
                  <p>&copy; {new Date().getFullYear()} SmartFix Hub. Local Repair Network.</p>
                  <p>Verified Mobile Care &amp; 2% Commission Ecosystem</p>
                </div>

                <div className="flex items-center gap-6">
                  <a
                    href="mailto:support@smartfixhub.com"
                    className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition"
                  >
                    Help &amp; Support
                  </a>
                  <Link
                    href="/track"
                    className="hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition"
                  >
                    Warranty Check
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
