'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import { 
  Wrench, Store, ShieldCheck, User, Sparkles, Percent, 
  Layers, CheckCircle2, Clock, MapPin, Compass, ArrowRight, 
  MessageSquare, Heart, Code2, Database, Globe, Smartphone, 
  Terminal, Shield, Check, Mail, ExternalLink, Laptop
} from 'lucide-react';

export default function AboutMePage() {
  return (
    <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B] dark:text-[#EEEEEE] flex flex-col font-sans selection:bg-[#167D8D] selection:text-[#EEEEEE] overflow-x-hidden transition-colors duration-200">
      
      {/* 1. TOP NAVBAR */}
      <Navbar />

      {/* 2. HERO SPOTLIGHT SECTION */}
      <section className="relative overflow-hidden py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-b border-[#167D8D]/15 dark:border-[#B9E4E8]/15 bg-studio-grid bg-gradient-to-b from-[#EEEEEE] via-[#B9E4E8]/25 to-[#EEEEEE] dark:from-[#071B2B] dark:via-[#0b2438] dark:to-[#071B2B]">
        
        {/* Ambient Glow Spotlights */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-[42rem] bg-gradient-to-tr from-[#167D8D]/15 via-[#B9E4E8]/20 to-transparent blur-[140px] pointer-events-none rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-[32rem] h-[32rem] bg-[#167D8D]/15 blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          
          {/* Studio Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/90 dark:bg-[#0d2a42]/90 border border-[#167D8D]/25 dark:border-[#B9E4E8]/20 px-4 py-1.5 rounded-full text-xs font-bold text-[#071B2B] dark:text-[#EEEEEE] shadow-sm dark:shadow-xl backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#167D8D] dark:bg-[#B9E4E8] animate-pulse" />
            <Sparkles className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
            <span className="tracking-wide uppercase text-[11px]">
              Developer Profile &bull; Product Vision &bull; SmartFix Hub
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-[#071B2B] dark:text-[#EEEEEE] tracking-tight leading-tight max-w-4xl mx-auto">
            Building Hyperlocal Tech{' '}
            <span className="bg-gradient-to-r from-[#071B2B] via-[#167D8D] to-[#167D8D] dark:from-[#B9E4E8] dark:via-[#167D8D] dark:to-[#EEEEEE] bg-clip-text text-transparent">
              That Empowers Local Shops.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-3xl mx-auto text-base sm:text-lg text-[#071B2B]/70 dark:text-[#EEEEEE]/75 leading-relaxed font-normal">
            Hi, welcome! I am a passionate full-stack developer dedicated to engineering modern web solutions for local commerce.{' '}
            <strong className="text-[#071B2B] dark:text-[#EEEEEE] font-bold">SmartFix Hub</strong> is an ecosystem born from a real-world problem: helping neighborhood mobile repair technicians and accessory retailers thrive together through automated 2% referral incentives and friction-free consumer discovery.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/#nearby"
              className="px-7 py-4 bg-[#167D8D] hover:bg-[#071B2B] dark:hover:bg-[#B9E4E8] text-[#EEEEEE] dark:hover:text-[#071B2B] font-black rounded-2xl text-sm shadow-xl shadow-[#167D8D]/25 transition flex items-center space-x-2 transform hover:-translate-y-0.5"
            >
              <Compass className="w-4 h-4 text-[#B9E4E8]" />
              <span>Explore Live Marketplace &darr;</span>
            </Link>

            <Link
              href="/track"
              className="px-7 py-4 bg-white hover:bg-[#B9E4E8]/25 dark:bg-[#0d2a42] dark:hover:bg-[#167D8D]/30 border border-[#167D8D]/30 dark:border-[#B9E4E8]/25 text-[#167D8D] dark:text-[#B9E4E8] font-bold rounded-2xl text-sm transition flex items-center space-x-2 shadow-sm dark:shadow-lg backdrop-blur-md transform hover:-translate-y-0.5"
            >
              <Store className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
              <span>Track Live Repair</span>
            </Link>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bento-card p-4 rounded-2xl text-center space-y-1">
                <div className="text-2xl font-black text-[#071B2B] dark:text-white">Verified</div>
                <div className="text-[11px] font-bold text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">Partner Network</div>
              </div>
              <div className="bento-card p-4 rounded-2xl text-center space-y-1">
                <div className="text-2xl font-black text-[#167D8D] dark:text-[#B9E4E8]">2% Split</div>
                <div className="text-[11px] font-bold text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">Automated Ledger Payout</div>
              </div>
              <div className="bento-card p-4 rounded-2xl text-center space-y-1">
                <div className="text-2xl font-black text-[#167D8D] dark:text-[#B9E4E8]">0 Sign-Up</div>
                <div className="text-[11px] font-bold text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">Frictionless Customer Queries</div>
              </div>
              <div className="bento-card p-4 rounded-2xl text-center space-y-1">
                <div className="text-2xl font-black text-[#167D8D] dark:text-[#B9E4E8]">100%</div>
                <div className="text-[11px] font-bold text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">Live Supabase Database</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. ABOUT THE CREATOR & ENGINEERING PHILOSOPHY */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#167D8D]/20 dark:border-[#167D8D]/25 bg-white dark:bg-[#071B2B]">
        <div className="max-w-6xl mx-auto space-y-14">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Card: Developer Profile Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md bento-card rounded-3xl p-7 shadow-xl dark:shadow-2xl border border-[#167D8D]/20 dark:border-[#167D8D]/30 space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-[#167D8D]/20 to-transparent rounded-bl-full pointer-events-none" />

                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#167D8D] via-[#167D8D] to-[#167D8D] flex items-center justify-center text-[#EEEEEE] font-black text-2xl shadow-xl shadow-[#167D8D]/25">
                    👨‍💻
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-[#071B2B] dark:text-white">Full-Stack Engineer</h3>
                    <p className="text-xs text-[#167D8D] dark:text-[#B9E4E8] font-semibold mt-0.5">Mobile &amp; Web Systems Architect</p>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75 mt-1">
                      <MapPin className="w-3 h-3 text-[#071B2B]/45" />
                      <span>Bengaluru, India</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2 text-xs text-[#071B2B]/70 dark:text-[#EEEEEE]/85 leading-relaxed border-t border-[#071B2B]/10 dark:border-[#167D8D]/30">
                  <p>
                    I craft production-grade, highly scalable software with a strong focus on clean architecture, intuitive user interfaces, and robust backend resilience.
                  </p>
                  <p>
                    My work on <strong className="text-[#071B2B] dark:text-white">SmartFix Hub</strong> blends mobile-first responsiveness, real-time relational database design on Supabase PostgreSQL, and practical local business monetization models.
                  </p>
                </div>

                {/* Tech Skills Pills */}
                <div className="space-y-2 pt-2 border-t border-[#071B2B]/10 dark:border-[#167D8D]/30">
                  <span className="text-[11px] font-bold text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">Core Tech Stack:</span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {['Next.js 14 (App Router)', 'React 18', 'Node.js & Express', 'Supabase PostgreSQL', 'Tailwind CSS', 'Live Ticket Tracking', 'RESTful APIs', 'Role-Based Access Control'].map((skill, idx) => (
                      <span 
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-[#EEEEEE] dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 text-[11px] font-medium text-[#071B2B]/80 dark:text-[#EEEEEE]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="mailto:contact@smartfixhub.com"
                    className="w-full py-3 bg-[#EEEEEE] hover:bg-[#B9E4E8]/50 dark:bg-[#0b2438] dark:hover:bg-[#0d2a42] border border-[#167D8D]/20 dark:border-[#167D8D]/35 text-[#071B2B] dark:text-[#EEEEEE] hover:text-[#071B2B] dark:hover:text-white font-bold rounded-xl text-xs transition flex items-center justify-center space-x-2 shadow-sm"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                    <span>Get in Touch Directly</span>
                  </a>
                </div>

              </div>
            </div>

            {/* Right: The Origin & Vision */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#167D8D]/10 text-[#167D8D] dark:text-[#B9E4E8] text-xs font-bold border border-[#167D8D]/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Story &amp; Origin</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-[#071B2B] dark:text-white tracking-tight">
                Why I Created SmartFix Hub
              </h2>

              <div className="space-y-4 text-sm text-[#071B2B]/70 dark:text-[#EEEEEE]/85 leading-relaxed font-normal">
                <p>
                  Every day, thousands of consumers walk into local mobile accessory shops asking: <em>&quot;Can you fix my cracked iPhone display?&quot;</em> or <em>&quot;Do you replace swollen batteries?&quot;</em>.
                </p>
                <p>
                  In most cases, small accessory stores cannot afford precision SMD soldering machines or trained repair technicians. They turn the customer away and miss an easy revenue stream.
                </p>
                <p>
                  Meanwhile, certified device repair centers operate half a kilometer away with empty diagnostic bays, spending money on expensive online ads that yield low-converting leads.
                </p>
                <blockquote className="border-l-4 border-[#167D8D] pl-4 py-2 text-[#071B2B]/80 dark:text-[#EEEEEE] italic font-medium bg-[#EEEEEE] dark:bg-[#0b2438]/75 rounded-r-xl border border-[#167D8D]/15 dark:border-[#167D8D]/20">
                  &ldquo;SmartFix Hub bridges this divide by turning local accessory shops into active referral nodes that earn strictly 2% on completed repair bills, while customers enjoy walking-distance convenience without mandatory account creation.&rdquo;
                </blockquote>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bento-card p-4 rounded-2xl space-y-1.5 border border-[#167D8D]/20 dark:border-[#167D8D]/30">
                  <div className="flex items-center gap-2 text-[#167D8D] dark:text-[#B9E4E8] font-extrabold text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Zero Overhead for Sellers</span>
                  </div>
                  <p className="text-[11px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75">
                    Sellers don&apos;t perform repairs or buy tools. They refer walk-in customers in 1 click and receive automated commission.
                  </p>
                </div>

                <div className="bento-card p-4 rounded-2xl space-y-1.5 border border-[#167D8D]/20 dark:border-[#167D8D]/30">
                  <div className="flex items-center gap-2 text-[#167D8D] dark:text-[#B9E4E8] font-extrabold text-xs">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Quality Assurance for Admins</span>
                  </div>
                  <p className="text-[11px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75">
                    Certified technicians diagnose, repair, and record transparent final bills with genuine OEM replacement warranties.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 4. THE 3 CORE PILLARS (BENTO GRID SHOWCASE) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#167D8D]/20 dark:border-[#167D8D]/25 bg-studio-grid bg-gradient-to-b from-[#EEEEEE] via-[#B9E4E8]/25 to-[#EEEEEE] dark:from-[#071B2B] dark:via-[#0b2438]/40 dark:to-[#071B2B]">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#167D8D]/10 text-[#167D8D] dark:text-[#B9E4E8] text-xs font-bold border border-[#167D8D]/20">
              <Layers className="w-3.5 h-3.5" />
              <span>Architectural Pillars</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#071B2B] dark:text-white tracking-tight">
              Designed with Purpose. Engineered for Trust.
            </h2>
            <p className="text-sm text-[#071B2B]/70 dark:text-[#B9E4E8]/75">
              The technical and economic principles that power every transaction across the platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Pillar 1 */}
            <div className="bento-card rounded-3xl p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#167D8D]/15 border border-[#167D8D]/30 flex items-center justify-center text-[#167D8D] dark:text-[#B9E4E8]">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-[#071B2B] dark:text-white">1. Verified Partner Network</h3>
                <p className="text-xs sm:text-sm text-[#071B2B]/70 dark:text-[#B9E4E8]/75 leading-relaxed">
                  Consumers connect directly with verified repair labs and genuine accessory stores without spam listings, middlemen, or hidden service fees.
                </p>
              </div>

              <div className="pt-4 border-t border-[#071B2B]/10 dark:border-[#167D8D]/30 text-xs font-semibold text-[#167D8D] dark:text-[#B9E4E8] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Direct WhatsApp &amp; OEM quality listings</span>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bento-card rounded-3xl p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#167D8D]/15 border border-[#167D8D]/30 flex items-center justify-center text-[#167D8D] dark:text-[#B9E4E8]">
                  <Percent className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-[#071B2B] dark:text-white">2. Automated 2% Referral Ledger</h3>
                <p className="text-xs sm:text-sm text-[#071B2B]/70 dark:text-[#B9E4E8]/75 leading-relaxed">
                  When a repair is completed, the system calculates strictly 2% credited to the referring accessory shop&apos;s ledger. Payouts are reconciled with UPI reference numbers in real time.
                </p>
              </div>

              <div className="pt-4 border-t border-[#071B2B]/10 dark:border-[#167D8D]/30 text-xs font-semibold text-[#167D8D] dark:text-[#B9E4E8] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Zero accounting disputes &bull; Transparent audit</span>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bento-card rounded-3xl p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#167D8D]/15 border border-[#167D8D]/30 flex items-center justify-center text-[#167D8D] dark:text-[#B9E4E8]">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-[#071B2B] dark:text-white">3. Zero-Account Customer Access</h3>
                <p className="text-xs sm:text-sm text-[#071B2B]/70 dark:text-[#B9E4E8]/75 leading-relaxed">
                  Consumers shouldn&apos;t need to remember another password just to ask about a phone charger or screen repair. Inquiries bridge directly into 1-click WhatsApp chats and direct phone calls.
                </p>
              </div>

              <div className="pt-4 border-t border-[#071B2B]/10 dark:border-[#167D8D]/30 text-xs font-semibold text-[#167D8D] dark:text-[#B9E4E8] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>1-Click WhatsApp &bull; Direct calling</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. TECH ARCHITECTURE SUMMARY */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#167D8D]/20 dark:border-[#167D8D]/25 bg-white dark:bg-[#071B2B]">
        <div className="max-w-6xl mx-auto space-y-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-black uppercase tracking-wider text-[#167D8D] dark:text-[#B9E4E8]">Full-Stack Blueprint</span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#071B2B] dark:text-white">How the System is Built</h2>
            <p className="text-xs sm:text-sm text-[#071B2B]/70 dark:text-[#B9E4E8]/75">
              Modern engineering practices applied to hyperlocal mobile commerce.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bento-card p-5 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-[#071B2B] dark:text-white font-extrabold text-sm">
                <Globe className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                <span>Frontend Layer</span>
              </div>
              <p className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 leading-relaxed">
                Next.js 14 App Router, React 18, Tailwind CSS, Lucide icons, responsive design.
              </p>
            </div>

            <div className="bento-card p-5 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-[#071B2B] dark:text-white font-extrabold text-sm">
                <Terminal className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                <span>Node.js Backend</span>
              </div>
              <p className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 leading-relaxed">
                Dedicated Express REST API in <code className="text-[#167D8D] dark:text-[#B9E4E8] font-mono">server/</code> with role-based auth middleware and 2% split controllers.
              </p>
            </div>

            <div className="bento-card p-5 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-[#071B2B] dark:text-white font-extrabold text-sm">
                <Database className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                <span>Supabase PostgreSQL</span>
              </div>
              <p className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 leading-relaxed">
                Relational tables, Row-Level Security (RLS), foreign key cascades, and real-time ledger storage.
              </p>
            </div>

            <div className="bento-card p-5 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-[#071B2B] dark:text-white font-extrabold text-sm">
                <Shield className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                <span>Auth &amp; Security</span>
              </div>
              <p className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 leading-relaxed">
                Supabase Auth for staff JWT tokens, edge middleware guards, and zero-account customer access.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 6. CALL TO ACTION & FOOTER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#EEEEEE]/80 via-[#EEEEEE] to-[#EEEEEE]/80 dark:from-[#071B2B] dark:via-[#0b2438]/70 dark:to-[#071B2B]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-[#167D8D] via-[#167D8D] to-[#167D8D] flex items-center justify-center text-[#EEEEEE] font-black text-2xl shadow-xl mx-auto">
            ⚡
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#071B2B] dark:text-white tracking-tight">
            Ready to Explore the Platform?
          </h2>
          <p className="text-sm text-[#071B2B]/70 dark:text-[#B9E4E8]/75 max-w-xl mx-auto">
            Track live device repairs, refer repair jobs as a shop partner, or join the workshop network to start earning 2% referrals.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="px-6 py-3.5 bg-gradient-to-r from-[#167D8D] to-[#071B2B] hover:from-[#071B2B] hover:to-[#167D8D] text-[#EEEEEE] font-black rounded-xl text-xs shadow-md transition transform hover:-translate-y-0.5"
            >
              Go to Home
            </Link>
            <Link
              href="/track"
              className="px-6 py-3.5 bg-white hover:bg-[#EEEEEE]/80 dark:bg-[#0b2438] dark:hover:bg-[#0d2a42] border border-[#167D8D]/20 dark:border-[#167D8D]/35 text-[#167D8D] dark:text-[#B9E4E8] font-bold rounded-xl text-xs transition shadow-sm transform hover:-translate-y-0.5"
            >
              Track Repair Live
            </Link>
            <Link
              href="/login"
              className="px-6 py-3.5 bg-[#EEEEEE] hover:bg-[#B9E4E8]/50 dark:bg-[#071B2B] dark:hover:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 text-[#071B2B]/80 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-white font-bold rounded-xl text-xs transition shadow-sm transform hover:-translate-y-0.5"
            >
              Staff &amp; Partner Portal
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#167D8D]/20 dark:border-[#167D8D]/25 bg-[#EEEEEE]/70 dark:bg-[#071B2B] py-10 text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#167D8D] to-[#071B2B] flex items-center justify-center text-[#EEEEEE] font-black">
              ⚡
            </div>
            <div>
              <span className="font-extrabold text-[#071B2B] dark:text-white">SmartFix Hub</span> &mdash; Hyperlocal Mobile Care Ecosystem
            </div>
          </div>
          <div className="flex items-center space-x-4 text-[#071B2B]/60 dark:text-[#B9E4E8]/75 text-[11px]">
            <Link href="/" className="hover:text-[#071B2B] dark:hover:text-[#EEEEEE] transition">
              Home
            </Link>
            <span>&bull;</span>
            <Link href="/track" className="hover:text-[#071B2B] dark:hover:text-[#EEEEEE] transition">
              Track Repair
            </Link>
            <span>&bull;</span>
            <Link href="/aboutme" className="hover:text-[#167D8D] dark:hover:text-[#B9E4E8] transition text-[#167D8D] dark:text-[#B9E4E8] font-semibold">
              About Me
            </Link>
            <span>&bull;</span>
            <Link href="/login" className="hover:text-[#071B2B] dark:hover:text-[#EEEEEE] transition">
              Partner Login
            </Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
