'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import {
  Wrench, ArrowRight, Lock, Mail, AlertCircle, ShieldAlert,
  Store, UserCheck, ShieldCheck, Sparkles, Eye, EyeOff, ArrowLeft,
  KeyRound, CheckCircle2
} from 'lucide-react';
import ThemeToggle from '../../components/ThemeToggle';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get('redirect') || '/dashboard';
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your registered email address');
      return;
    }
    if (!password) {
      setError('Please enter your password');
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail === 'superadmin@smartfix.com' || cleanEmail === 'superadmin') {
      setError('Super Admin account detected: Please sign in via the Protected Super Admin Portal.');
      setTimeout(() => {
        router.push('/super-admin/login');
      }, 1200);
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      const loggedUser = await login(email.trim(), password);
      if (loggedUser?.role === 'SELLER') {
        router.push(redirectTarget !== '/dashboard' ? redirectTarget : '/seller');
      } else {
        router.push(redirectTarget);
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full space-y-6">

      {redirectTarget !== '/dashboard' && (
        <div className="bg-[#B9E4E8]/30 dark:bg-[#167D8D]/20 border border-[#167D8D]/25 dark:border-[#B9E4E8]/30 text-[#071B2B] dark:text-[#B9E4E8] p-3.5 rounded-2xl text-xs flex items-center gap-2.5 animate-in fade-in">
          <ShieldAlert className="w-4 h-4 shrink-0 text-[#167D8D] dark:text-[#B9E4E8]" />
          <span>Please sign in to access: <strong className="text-[#071B2B] dark:text-white font-mono">{redirectTarget}</strong></span>
        </div>
      )}
      {error && (
        <div className="bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 p-3.5 rounded-2xl text-xs flex items-center gap-2.5 shadow-sm dark:shadow-lg animate-in fade-in">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400" />
          <span className="leading-relaxed">{error}</span>
        </div>
      )}

      {/* Email / Password Form */}
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5">Email Address</label>
          <div className="relative">
            <Mail className="w-4 h-4 absolute left-3.5 top-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. partner@smartfixhub.com"
              className="w-full pl-10 pr-4 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B]/90 border border-[#167D8D]/30 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white placeholder-[#071B2B]/45 dark:placeholder-[#B9E4E8]/50 focus:outline-none focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/25 font-medium transition shadow-inner"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85">Password</label>
            <span className="text-[11px] text-[#071B2B]/60">Secured via Supabase</span>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 absolute left-3.5 top-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-10 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B]/90 border border-[#167D8D]/30 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white placeholder-[#071B2B]/45 dark:placeholder-[#B9E4E8]/50 focus:outline-none focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/25 font-medium transition shadow-inner"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-2.5 text-[#071B2B]/45 dark:text-[#B9E4E8]/60 hover:text-[#071B2B] dark:hover:text-white transition"
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 mt-2 bg-gradient-to-r from-[#167D8D] via-[#167D8D] to-[#071B2B] hover:from-[#071B2B] hover:to-[#167D8D] text-[#EEEEEE] font-black rounded-xl text-xs shadow-xl shadow-[#167D8D]/20 transition flex items-center justify-center space-x-2 transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          <span>{submitting ? 'Authenticating...' : 'Sign In to Workspace'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Helpful Hint for Sellers */}
      <div className="bg-[#EEEEEE] dark:bg-[#071B2B]/80 border border-[#167D8D]/20 dark:border-[#167D8D]/25 p-3.5 rounded-2xl text-[11px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 flex items-start gap-2.5">
        <Store className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8] shrink-0 mt-0.5" />
        <span className="leading-relaxed">
          <strong className="text-[#071B2B] dark:text-[#EEEEEE]">Affiliated Seller?</strong> Sign in with the credentials created for you by your partner Repair Shop Admin.
        </span>
      </div>

      {/* Customer Notice & Registration links */}
      <div className="pt-3 space-y-2 border-t border-[#167D8D]/20 dark:border-[#167D8D]/30 text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 text-center">
        <div>
          Repair workshop owner?{' '}
          <Link
            href={`/register${redirectTarget !== '/dashboard' ? `?redirect=${encodeURIComponent(redirectTarget)}` : ''}`}
            className="font-bold text-[#167D8D] dark:text-[#B9E4E8] hover:text-[#071B2B] dark:hover:text-[#EEEEEE] inline-flex items-center gap-1 ml-1"
          >
            <span>Register Workshop Admin</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="text-[11px] text-[#071B2B]/60 pt-1">
          Customer tracking a device? No account needed.{' '}
          <Link href="/track" className="text-[#167D8D] dark:text-[#B9E4E8] hover:text-[#071B2B] dark:hover:text-[#EEEEEE] font-bold inline-flex items-center gap-0.5 ml-1">
            <span>Track Repair Live</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B] dark:text-[#EEEEEE] flex flex-col font-sans selection:bg-[#167D8D] selection:text-[#EEEEEE] relative overflow-hidden transition-colors duration-200">

      {/* Subtle studio dot grid & background ambient lighting */}
      <div className="absolute inset-0 bg-studio-grid pointer-events-none opacity-60" />
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-[#167D8D]/15 dark:bg-[#167D8D]/20 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-[#B9E4E8]/35 dark:bg-[#B9E4E8]/10 blur-[120px] pointer-events-none rounded-full" />

      {/* Header */}
      <header className="px-4 sm:px-6 py-3.5 border-b border-[#167D8D]/15 dark:border-[#B9E4E8]/15 bg-[#EEEEEE]/85 dark:bg-[#071B2B]/80 backdrop-blur-xl relative z-20 transition-colors duration-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-flex items-center space-x-2 text-xs font-semibold text-[#071B2B]/70 dark:text-[#EEEEEE]/75 hover:text-[#071B2B] dark:hover:text-[#EEEEEE] transition">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <div className="hidden sm:flex items-center gap-2 pl-4 border-l border-[#167D8D]/20 dark:border-[#B9E4E8]/15">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-[#071B2B] to-[#167D8D] dark:from-[#167D8D] dark:to-[#B9E4E8] flex items-center justify-center text-[#EEEEEE] dark:text-[#EEEEEE] shadow-sm">
                <Wrench className="w-3.5 h-3.5" />
              </div>
              <span className="font-black text-sm tracking-tight text-[#071B2B] dark:text-[#EEEEEE]">
                SmartFix<span className="text-[#167D8D] dark:text-[#B9E4E8]">Hub</span>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center space-x-2 text-[11px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#167D8D] dark:bg-[#B9E4E8] animate-pulse"></span>
              <span>Supabase Live Connection</span>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Dual-Column Content */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 flex-1 flex items-center justify-center relative z-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* LEFT COLUMN: BRAND STORY & QUICK ACCESS */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">

            <div className="inline-flex items-center space-x-2 bg-white dark:bg-[#0d2a42] border border-[#167D8D]/25 dark:border-[#B9E4E8]/20 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#071B2B] dark:text-[#EEEEEE] shadow-sm dark:shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
              <span>SmartFix Hub Platform Access</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl font-black text-[#071B2B] dark:text-[#EEEEEE] tracking-tight leading-tight">
                Welcome Back to Your{' '}
                <span className="bg-gradient-to-r from-[#071B2B] via-[#167D8D] to-[#167D8D] dark:from-[#B9E4E8] dark:via-[#167D8D] dark:to-[#EEEEEE] bg-clip-text text-transparent">
                  Repair Workspace
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#071B2B]/70 dark:text-[#EEEEEE]/75 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Log in to access your role-based dashboard, track live device tickets, manage customer referrals, and settle 2% commissions seamlessly.
              </p>
            </div>

            {/* Quick Role Badges */}
            <div className="space-y-3 pt-2 text-left max-w-md mx-auto lg:mx-0">
              <div className="flex items-center space-x-3 bg-white/90 dark:bg-[#0d2a42]/80 border border-[#167D8D]/20 dark:border-[#B9E4E8]/15 p-3.5 rounded-2xl shadow-sm">
                <div className="w-8 h-8 rounded-xl bg-[#B9E4E8]/50 dark:bg-[#167D8D]/25 text-[#167D8D] dark:text-[#B9E4E8] flex items-center justify-center shrink-0">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#071B2B] dark:text-white">Repair Shop Admin</div>
                  <div className="text-[11px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75">Diagnosis, parts billing, work order dispatch &amp; seller payouts</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 bg-white/90 dark:bg-[#0b2438]/75 border border-[#167D8D]/25 dark:border-[#167D8D]/25 p-3.5 rounded-2xl shadow-sm">
                <div className="w-8 h-8 rounded-xl bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#167D8D] dark:text-[#B9E4E8] flex items-center justify-center shrink-0">
                  <Store className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#071B2B] dark:text-white">Affiliated Accessory Seller</div>
                  <div className="text-[11px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75">Refer walk-in device repairs &amp; track 2% commission balance</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 bg-white/90 dark:bg-[#0b2438]/75 border border-[#167D8D]/25 dark:border-[#167D8D]/25 p-3.5 rounded-2xl shadow-sm">
                <div className="w-8 h-8 rounded-xl bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#167D8D] dark:text-[#B9E4E8] flex items-center justify-center shrink-0">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#071B2B] dark:text-white">Customer &amp; Device Owner</div>
                  <div className="text-[11px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75">View real-time diagnostic progress &amp; itemized repair invoice</div>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: LOGIN CARD */}
          <div className="lg:col-span-6 w-full max-w-lg mx-auto">
            <div className="bg-white/95 dark:bg-[#0b2438]/90 border border-[#167D8D]/25 dark:border-[#167D8D]/30 rounded-3xl p-6 sm:p-9 shadow-xl dark:shadow-2xl backdrop-blur-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#167D8D]/10 rounded-bl-full pointer-events-none" />

              <div className="mb-6 space-y-1">
                <div className="flex items-center space-x-2 text-[#167D8D] dark:text-[#B9E4E8] text-xs font-bold uppercase tracking-wider mb-1">
                  <KeyRound className="w-4 h-4" />
                  <span>Secure Sign-In</span>
                </div>
                <h2 className="text-2xl font-black text-[#071B2B] dark:text-white">Sign In to Account</h2>
                <p className="text-xs text-[#071B2B]/60 dark:text-[#B9E4E8]/75">
                  Enter your verified email and password to continue
                </p>
              </div>

              <Suspense fallback={<div className="p-12 text-center text-xs text-[#071B2B]/60 dark:text-[#B9E4E8]/75">Loading sign in form...</div>}>
                <LoginForm />
              </Suspense>

            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#167D8D]/20 dark:border-[#167D8D]/25 bg-white/80 dark:bg-[#071B2B] py-6 px-4 text-xs text-[#071B2B]/60 text-center flex flex-col sm:flex-row items-center justify-center gap-2 relative z-10 transition-colors duration-200">
        <span>SmartFix Hub &bull; Hyperlocal Mobile Repair &amp; 2% Referral Platform &bull; Powered by Next.js &amp; Supabase</span>
        <span className="hidden sm:inline">&bull;</span>
        <Link href="/super-admin/login" className="text-[#071B2B]/60 dark:text-[#B9E4E8]/45 hover:text-[#071B2B] dark:hover:text-[#B9E4E8] text-[11px] font-medium transition">
          Restricted Super Admin Portal
        </Link>
      </footer>

    </div>
  );
}
