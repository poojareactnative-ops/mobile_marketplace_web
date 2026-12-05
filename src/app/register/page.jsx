'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { 
  Wrench, Store, User, ArrowRight, Lock, Mail, Phone, 
  Building, AlertCircle, CheckCircle2, ShieldCheck, Sparkles, 
  Eye, EyeOff, ArrowLeft, Zap, Layers, MessageSquare
} from 'lucide-react';
import { getWhatsAppSuperAdminRegistrationAlertUrl } from '../../utils/productImages';
import ThemeToggle from '../../components/ThemeToggle';

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get('redirect') || '/dashboard';
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'ADMIN',
    shopName: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [registeredSuccess, setRegisteredSuccess] = useState(null);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError('Please fill in your name, email, and password.');
      return;
    }

    if (!form.shopName.trim()) {
      setError('Please enter your repair workshop / shop name.');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      await register({ ...form, role: 'ADMIN' });

      // Generate WhatsApp Alert URL for Super Admin
      const waUrl = getWhatsAppSuperAdminRegistrationAlertUrl({
        shopName: form.shopName.trim(),
        ownerName: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        registeredAt: new Date().toISOString(),
      });

      setRegisteredSuccess({
        ...form,
        waUrl,
      });

      // Attempt immediate dispatch on WhatsApp
      if (typeof window !== 'undefined') {
        try {
          window.open(waUrl, '_blank');
        } catch (e) {
          // Fallback handled by visual button
        }
      }
    } catch (err) {
      setError(err.message || 'Registration failed. Please check details.');
    } finally {
      setSubmitting(false);
    }
  };

  // SUCCESS VIEW: Registration done, WhatsApp Alert ready
  if (registeredSuccess) {
    return (
      <div className="w-full space-y-5 animate-in fade-in zoom-in-95">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10 dark:shadow-emerald-950/40">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-950 dark:text-white">
            Workshop Account Submitted!
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
            Your application is registered. We have prepared an instant WhatsApp alert to dispatch to the Super Admin.
          </p>
        </div>

        {/* Application details pill */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
          <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
            <span>Workshop Name:</span>
            <strong className="text-slate-950 dark:text-white font-mono">{registeredSuccess.shopName}</strong>
          </div>
          <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
            <span>Owner Name:</span>
            <span className="text-slate-900 dark:text-white font-semibold">{registeredSuccess.name}</span>
          </div>
          <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
            <span>Contact Email:</span>
            <span className="text-slate-700 dark:text-slate-300 font-mono">{registeredSuccess.email}</span>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-slate-200 dark:border-slate-800/80">
            <span className="text-slate-600 dark:text-slate-400">Platform Status:</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30">
              Awaiting Approval
            </span>
          </div>
        </div>

        {/* PRIMARY CTA: Send / Open Alert on WhatsApp */}
        <div className="space-y-2.5 pt-1">
          <a
            href={registeredSuccess.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 bg-[#25D366] hover:bg-[#20ba59] text-slate-950 font-black rounded-xl text-xs sm:text-sm shadow-xl shadow-[#25D366]/20 transition flex items-center justify-center gap-2 transform active:scale-95"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Open WhatsApp Alert to Super Admin</span>
          </a>

          <Link
            href={redirectTarget || '/dashboard'}
            className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 font-bold rounded-xl text-xs transition flex items-center justify-center gap-1.5"
          >
            <span>Proceed to Pending Approval Workspace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <p className="text-[11px] text-slate-500 text-center">
          Super Admin will verify your repair center. You will receive immediate WhatsApp access updates.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-5">
      
      {/* Error notification */}
      {error && (
        <div className="bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 p-4 rounded-2xl text-xs flex items-center gap-3 shadow-sm dark:shadow-lg animate-in fade-in">
          <AlertCircle className="w-5 h-5 shrink-0 text-rose-600 dark:text-rose-400" />
          <span className="leading-relaxed">{error}</span>
        </div>
      )}

      {/* Customer Notice: Customers do NOT register */}
      <div className="bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 p-3.5 rounded-2xl text-[11px] text-blue-800 dark:text-blue-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm dark:shadow-md">
        <div className="flex items-start gap-2.5">
          <User className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="text-slate-950 dark:text-white">Looking to track your repair?</strong> Customers do not need to register. You can check your device status instantly using your ticket ID.
          </div>
        </div>
        <Link
          href="/track"
          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs shrink-0 flex items-center gap-1 transition shadow"
        >
          <span>Track Device</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Accessory Store Partner Notice */}
      <div className="bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800/80 p-3.5 rounded-2xl text-[11px] text-slate-600 dark:text-slate-400 flex items-start gap-3">
        <Store className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-slate-900 dark:text-slate-200">Mobile Accessory Store Partner?</strong> Sellers are onboarded directly by their affiliated Repair Shop Admin to preserve 2% referral commissions.
        </div>
      </div>

      {/* Registration Input Form */}
      <form onSubmit={handleRegister} className="space-y-4 pt-1">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Repair Shop Admin Registration
          </label>
          <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
            Workshop Hub
          </span>
        </div>

        {/* Repair Shop Name */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Repair Shop / Center Name <span className="text-amber-600 dark:text-amber-400">*</span>
          </label>
          <div className="relative">
            <Building className="w-4 h-4 absolute left-3.5 top-3 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              required
              value={form.shopName}
              onChange={(e) => setForm({ ...form, shopName: e.target.value })}
              placeholder="e.g. Apex Mobile Care &amp; Repair Hub"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950/90 border border-slate-300 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 font-medium transition shadow-inner"
            />
          </div>
        </div>

        {/* Full Name */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Workshop Owner Full Name <span className="text-amber-600 dark:text-amber-400">*</span>
          </label>
          <div className="relative">
            <User className="w-4 h-4 absolute left-3.5 top-3 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Rahul Verma"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950/90 border border-slate-300 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 font-medium transition shadow-inner"
            />
          </div>
        </div>

        {/* Email & Phone Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-3 text-slate-400 dark:text-slate-500" />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@email.com"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950/90 border border-slate-300 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 font-medium transition shadow-inner"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Phone Number</label>
            <div className="relative">
              <Phone className="w-4 h-4 absolute left-3.5 top-3 text-slate-400 dark:text-slate-500" />
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="9876543210"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950/90 border border-slate-300 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 font-medium transition shadow-inner"
              />
            </div>
          </div>
        </div>

        {/* Password with Eye Toggle */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Create Secure Password</label>
          <div className="relative">
            <Lock className="w-4 h-4 absolute left-3.5 top-3 text-slate-400 dark:text-slate-500" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Minimum 6 characters"
              className="w-full pl-10 pr-10 py-2.5 bg-slate-50 dark:bg-slate-950/90 border border-slate-300 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 font-medium transition shadow-inner"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-2.5 text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white transition"
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 mt-4 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black rounded-xl text-xs shadow-xl shadow-amber-500/20 transition flex items-center justify-center space-x-2 transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          <span>{submitting ? 'Registering Workshop...' : 'Register Workshop Admin'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Footer Link to Login */}
      <div className="pt-4 text-center text-xs text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
        Already have an active account?{' '}
        <Link 
          href={`/login${redirectTarget !== '/dashboard' ? `?redirect=${encodeURIComponent(redirectTarget)}` : ''}`} 
          className="font-bold text-[#167D8D] dark:text-[#B9E4E8] hover:text-[#071B2B] dark:hover:text-[#EEEEEE] inline-flex items-center gap-1"
        >
          <span>Sign In directly</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

    </div>
  );
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B] dark:text-[#EEEEEE] flex flex-col font-sans selection:bg-[#167D8D] selection:text-[#EEEEEE] relative overflow-hidden transition-colors duration-200">
      
      {/* Subtle studio dot grid & background ambient lighting glows */}
      <div className="absolute inset-0 bg-studio-grid pointer-events-none opacity-60" />
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-[#167D8D]/15 dark:bg-[#167D8D]/20 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-[#B9E4E8]/35 dark:bg-[#B9E4E8]/10 blur-[120px] pointer-events-none rounded-full" />

      {/* Top Simple Navigation */}
      <header className="px-4 sm:px-6 py-3.5 border-b border-[#167D8D]/15 dark:border-[#B9E4E8]/15 bg-[#EEEEEE]/85 dark:bg-[#071B2B]/80 backdrop-blur-xl relative z-20 transition-colors duration-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-flex items-center space-x-2 text-xs font-semibold text-[#071B2B]/70 dark:text-[#EEEEEE]/75 hover:text-[#071B2B] dark:hover:text-[#EEEEEE] transition">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <div className="hidden sm:flex items-center gap-2 pl-4 border-l border-[#167D8D]/20 dark:border-[#B9E4E8]/15">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-[#071B2B] to-[#167D8D] dark:from-[#167D8D] dark:to-[#B9E4E8] flex items-center justify-center text-[#EEEEEE] dark:text-[#071B2B] shadow-sm">
                <Wrench className="w-3.5 h-3.5" />
              </div>
              <span className="font-black text-sm tracking-tight text-[#071B2B] dark:text-[#EEEEEE]">
                SmartFix<span className="text-[#167D8D] dark:text-[#B9E4E8]">Hub</span>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center space-x-2 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse"></span>
              <span>Supabase Live Database</span>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Dual-Column Content */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 flex-1 flex items-center justify-center relative z-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: BRAND STORY & BENEFITS SHOWCASE */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            
            <div className="inline-flex items-center space-x-2 bg-white dark:bg-[#0d2a42] border border-[#167D8D]/25 dark:border-[#B9E4E8]/20 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#071B2B] dark:text-[#EEEEEE] shadow-sm dark:shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
              <span>Hyperlocal Mobile Repair Platform</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl font-black text-[#071B2B] dark:text-[#EEEEEE] tracking-tight leading-tight">
                Join the Network of{' '}
                <span className="bg-gradient-to-r from-[#071B2B] via-[#167D8D] to-[#167D8D] dark:from-[#B9E4E8] dark:via-[#167D8D] dark:to-[#EEEEEE] bg-clip-text text-transparent">
                  Local Repair Pros
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#071B2B]/70 dark:text-[#EEEEEE]/75 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Connect your mobile repair shop with neighborhood accessory stores. Receive walk-in customer referrals and auto-settle guaranteed 2% commissions.
              </p>
            </div>

            {/* Feature Checklist */}
            <div className="space-y-4 pt-2 text-left max-w-md mx-auto lg:mx-0">
              <div className="flex items-start space-x-3 bg-white/90 dark:bg-[#0d2a42]/80 border border-[#167D8D]/20 dark:border-[#B9E4E8]/15 p-3.5 rounded-2xl shadow-sm">
                <div className="w-7 h-7 rounded-lg bg-[#B9E4E8]/50 dark:bg-[#167D8D]/25 text-[#167D8D] dark:text-[#B9E4E8] flex items-center justify-center shrink-0 mt-0.5">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Full Repair Shop Workbench</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Manage technician work orders, update device diagnostic states, and generate transparent bills.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-white/90 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800/80 p-3.5 rounded-2xl shadow-sm">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Store className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Direct Seller Partner Onboarding</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Admins onboard local accessory shops as 2% referral partners with dedicated login credentials.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-white/90 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800/80 p-3.5 rounded-2xl shadow-sm">
                <div className="w-7 h-7 rounded-lg bg-blue-500/15 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Real-Time Supabase Ledger</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Automated 2% commission splits, public customer ticket tracker, and tamper-proof audit trails.</p>
                </div>
              </div>
            </div>

            {/* Testimonial / Trust banner */}
            <div className="pt-2 flex items-center justify-center lg:justify-start space-x-3 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-slate-950 font-bold border-2 border-white dark:border-slate-950">A</div>
                <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-slate-950 font-bold border-2 border-white dark:border-slate-950">S</div>
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-slate-950 font-bold border-2 border-white dark:border-slate-950">C</div>
              </div>
              <span>Trusted by local repair centers &amp; accessory partners</span>
            </div>

          </div>

          {/* RIGHT COLUMN: REGISTRATION FORM CARD */}
          <div className="lg:col-span-6 w-full max-w-lg mx-auto">
            <div className="bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800/90 rounded-3xl p-6 sm:p-9 shadow-xl dark:shadow-2xl backdrop-blur-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full pointer-events-none" />

              <div className="mb-6 space-y-1">
                <h2 className="text-2xl font-black text-slate-950 dark:text-white">Register Repair Workshop</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Register your repair shop to join the SmartFix partner network
                </p>
              </div>

              <Suspense fallback={<div className="p-12 text-center text-xs text-slate-500 dark:text-slate-400">Loading registration form...</div>}>
                <RegisterForm />
              </Suspense>

            </div>
          </div>

        </div>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950 py-6 px-4 text-xs text-slate-500 text-center relative z-10 transition-colors duration-200">
        SmartFix Hub &bull; Hyperlocal Mobile Repair &amp; 2% Referral Platform &bull; Powered by Next.js &amp; Supabase
      </footer>

    </div>
  );
}
