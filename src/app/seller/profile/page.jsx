'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import RoleGuard from '../../../components/RoleGuard';
import { useAuth } from '../../../context/AuthContext';
import { supabaseService } from '../../../services/supabaseService';
import {
  Store, UserCheck, ShieldCheck, KeyRound, Lock, Eye, EyeOff,
  Mail, Phone, ShieldAlert, ArrowLeft, CheckCircle2, AlertTriangle,
  Building, Percent, Sparkles, RefreshCw, Smartphone
} from 'lucide-react';

export default function SellerProfilePage() {
  const { user, isDefaultPassword, updatePassword } = useAuth();

  const [currentPassword, setCurrentPassword] = useState('Seller@123');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Live password record info
  const [pwdInfo, setPwdInfo] = useState(null);

  useEffect(() => {
    if (user?.email) {
      const info = supabaseService.getSellerPasswordInfo(user.email);
      setPwdInfo(info);
    }
  }, [user]);

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!currentPassword) {
      setError('Please provide your current password.');
      return;
    }

    if (!newPassword || newPassword.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }

    if (newPassword === 'Seller@123') {
      setError('Please choose a new custom password different from default "Seller@123".');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.');
      return;
    }

    try {
      setSubmitting(true);
      await updatePassword(currentPassword, newPassword);
      setSuccess('Your password has been updated and secured successfully!');
      setNewPassword('');
      setConfirmPassword('');
      const updatedInfo = supabaseService.getSellerPasswordInfo(user.email);
      setPwdInfo(updatedInfo);
    } catch (err) {
      setError(err.message || 'Failed to update password.');
    } finally {
      setSubmitting(false);
    }
  };

  const isDefaultActive = isDefaultPassword || pwdInfo?.isDefault;

  return (
    <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B] dark:text-[#EEEEEE] flex flex-col font-sans selection:bg-[#167D8D] selection:text-[#EEEEEE] transition-colors duration-200">
      <Navbar />

      <RoleGuard allowedRoles={['SELLER', 'SUPER_ADMIN']}>
        <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 flex-1">

          {/* Navigation Breadcrumb */}
          <div className="flex items-center justify-between">
            <Link
              href="/seller"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#071B2B]/70 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-white transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Seller Workbench</span>
            </Link>

            <span className="text-[11px] font-mono text-[#071B2B] dark:text-[#B9E4E8] bg-[#167D8D]/10 px-3 py-1 rounded-full border border-[#167D8D]/20">
              ROLE: PARTNER SELLER
            </span>
          </div>

          {/* Partner Store Header Card */}
          <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-6 sm:p-8 shadow-xl dark:shadow-2xl relative overflow-hidden backdrop-blur-xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#167D8D]/10 blur-3xl pointer-events-none rounded-full" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#167D8D]/10 blur-3xl pointer-events-none rounded-full" />

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#167D8D] to-[#167D8D] flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-[#167D8D]/30">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'S'}
              </div>

              <div className="space-y-1 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-black text-[#071B2B] dark:text-white tracking-tight">
                    {user?.shopName || user?.name || 'Partner Accessory Store'}
                  </h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/40">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Active Partner Store
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#071B2B]/70 dark:text-[#B9E4E8]/75">
                  Affiliated Mobile Accessories Store &bull; Authorized 2% Referral Commission Partner
                </p>
                {user?.shopName && (
                  <div className="text-xs text-[#167D8D] dark:text-[#B9E4E8] font-semibold pt-0.5">
                    Assigned Repair Hub: <strong>{user?.shopName}</strong>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left Column: Store & Profile Details */}
            <div className="lg:col-span-1 space-y-6">
              
              {/* Profile Overview */}
              <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-6 space-y-4 shadow-sm">
                <h3 className="text-sm font-black text-[#071B2B] dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <Store className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                  <span>Store Details</span>
                </h3>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-[10px] font-bold text-[#071B2B]/60 uppercase tracking-wider block mb-0.5">Store Owner / Partner</label>
                    <div className="font-bold text-[#071B2B] dark:text-white text-sm">{user?.name || 'Store Partner'}</div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-[#071B2B]/60 uppercase tracking-wider block mb-0.5">Login Email</label>
                    <div className="font-mono text-[#071B2B]/80 dark:text-[#EEEEEE]/85 flex items-center gap-1.5 truncate">
                      <Mail className="w-3.5 h-3.5 text-[#071B2B]/45 dark:text-[#B9E4E8]/60 shrink-0" />
                      <span>{user?.email}</span>
                    </div>
                  </div>

                  {user?.phone && (
                    <div>
                      <label className="text-[10px] font-bold text-[#071B2B]/60 uppercase tracking-wider block mb-0.5">Registered Phone</label>
                      <div className="font-mono text-[#071B2B]/80 dark:text-[#EEEEEE]/85 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#071B2B]/45 dark:text-[#B9E4E8]/60 shrink-0" />
                        <span>{user?.phone}</span>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="text-[10px] font-bold text-[#071B2B]/60 uppercase tracking-wider block mb-0.5">Referral Commission Rate</label>
                    <div className="text-[#167D8D] dark:text-[#B9E4E8] font-black flex items-center gap-1 text-sm">
                      <Percent className="w-4 h-4" />
                      <span>2.0% on completed repair billing</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-[#071B2B]/60 uppercase tracking-wider block mb-0.5">Assigned Workshop Admin</label>
                    <div className="text-[#071B2B] dark:text-white font-medium">
                      {user?.shopName || 'Registered Hub Admin'}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#167D8D]/20 dark:border-[#167D8D]/30">
                  <div className="p-3 bg-[#EEEEEE] dark:bg-[#071B2B]/80 rounded-2xl border border-[#167D8D]/20 dark:border-[#167D8D]/25 text-[11px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 space-y-1">
                    <div className="font-bold text-[#071B2B] dark:text-[#EEEEEE]/85">Partner Privileges</div>
                    <div>&bull; Issue walk-in repair referral tickets</div>
                    <div>&bull; Auto-credited 2% referral fee</div>
                    <div>&bull; List store inventory on marketplace</div>
                  </div>
                </div>
              </div>

              {/* Quick Navigation Card */}
              <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-6 space-y-3 shadow-sm">
                <h4 className="text-xs font-black text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">Quick Actions</h4>
                <Link
                  href="/seller"
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-[#EEEEEE] hover:bg-[#EEEEEE] dark:bg-[#071B2B] dark:hover:bg-[#0d2a42] border border-[#167D8D]/20 dark:border-[#167D8D]/30 text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 hover:text-[#071B2B] dark:hover:text-white transition"
                >
                  <span className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                    <span>Repair Referrals Queue</span>
                  </span>
                  <span>&rarr;</span>
                </Link>
              </div>

            </div>

            {/* Right Column: Password Management & Security */}
            <div className="lg:col-span-2 space-y-6">

              {/* Password Status Card */}
              <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-black text-[#071B2B] dark:text-white flex items-center gap-2.5">
                      <KeyRound className="w-5 h-5 text-[#167D8D] dark:text-[#B9E4E8]" />
                      <span>Account Security &amp; Password</span>
                    </h3>
                    <p className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75">
                      Manage your password credentials. Once reset, the default login alert will be permanently disabled.
                    </p>
                  </div>

                  {/* Password Status Badge */}
                  <div>
                    {isDefaultActive ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/50 animate-pulse">
                        <AlertTriangle className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                        Default Password Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/40">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                        Custom Password Active
                      </span>
                    )}
                  </div>
                </div>

                {/* Warning Banner if using default */}
                {isDefaultActive && (
                  <div className="p-4 bg-[#B9E4E8]/30 dark:bg-[#167D8D]/20 border border-[#167D8D]/35 dark:border-[#B9E4E8]/30 rounded-2xl text-xs text-[#071B2B] dark:text-[#B9E4E8] space-y-1.5">
                    <div className="font-black flex items-center gap-2 text-[#071B2B] dark:text-[#B9E4E8]">
                      <AlertTriangle className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8] shrink-0" />
                      <span>Security Recommendation: Reset Default Password</span>
                    </div>
                    <p className="leading-relaxed text-[#071B2B]/90 dark:text-[#B9E4E8]/90">
                      Your store partner account is currently using the system initial password (<code className="font-mono bg-[#B9E4E8]/50 dark:bg-[#0b2438] px-1 py-0.5 rounded text-[#071B2B] dark:text-[#B9E4E8]">Seller@123</code>). Please choose your own private password to secure your store and protect commission withdrawals.
                    </p>
                  </div>
                )}

                {/* Status Alerts */}
                {error && (
                  <div className="p-3.5 bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 rounded-2xl text-xs flex items-center gap-2.5 animate-in fade-in">
                    <ShieldAlert className="w-4 h-4 shrink-0 text-rose-500 dark:text-rose-400" />
                    <span>{error}</span>
                  </div>
                )}

                {success && (
                  <div className="p-3.5 bg-[#B9E4E8]/35 dark:bg-[#071B2B]/90 border border-[#167D8D]/25 dark:border-[#167D8D]/45 text-[#071B2B] dark:text-[#B9E4E8] rounded-2xl text-xs flex items-center gap-2.5 animate-in fade-in">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#167D8D] dark:text-[#B9E4E8]" />
                    <span>{success}</span>
                  </div>
                )}

                {/* Password Change Form */}
                <form onSubmit={handlePasswordUpdate} className="space-y-4">
                  {/* Current Password */}
                  <div>
                    <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5 flex items-center justify-between">
                      <span>Current Password</span>
                      {isDefaultActive && (
                        <span className="text-[11px] text-[#167D8D] dark:text-[#B9E4E8] font-mono">Current Default: Seller@123</span>
                      )}
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute left-3.5 top-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
                      <input
                        type={showCurrent ? 'text' : 'password'}
                        required
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="Current password (default: Seller@123)"
                        className="w-full pl-10 pr-10 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white placeholder-[#071B2B]/45 dark:placeholder-[#B9E4E8]/50 focus:outline-none focus:border-[#167D8D] font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrent(!showCurrent)}
                        className="absolute right-3 top-2.5 text-[#071B2B]/45 hover:text-[#071B2B] dark:text-[#B9E4E8]/60 dark:hover:text-[#B9E4E8]"
                      >
                        {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* New Password */}
                  <div>
                    <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5 flex items-center justify-between">
                      <span>New Private Password</span>
                      <span className="text-[10px] text-[#071B2B]/60">Minimum 6 characters</span>
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 absolute left-3.5 top-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
                      <input
                        type={showNew ? 'text' : 'password'}
                        required
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Enter your new custom password"
                        className="w-full pl-10 pr-10 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white placeholder-[#071B2B]/45 dark:placeholder-[#B9E4E8]/50 focus:outline-none focus:border-[#167D8D]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNew(!showNew)}
                        className="absolute right-3 top-2.5 text-[#071B2B]/45 hover:text-[#071B2B] dark:text-[#B9E4E8]/60 dark:hover:text-[#B9E4E8]"
                      >
                        {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm New Password */}
                  <div>
                    <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <ShieldCheck className="w-4 h-4 absolute left-3.5 top-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
                      <input
                        type={showConfirm ? 'text' : 'password'}
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter your new custom password"
                        className="w-full pl-10 pr-10 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white placeholder-[#071B2B]/45 dark:placeholder-[#B9E4E8]/50 focus:outline-none focus:border-[#167D8D]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm(!showConfirm)}
                        className="absolute right-3 top-2.5 text-[#071B2B]/45 hover:text-[#071B2B] dark:text-[#B9E4E8]/60 dark:hover:text-[#B9E4E8]"
                      >
                        {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="py-3 px-6 bg-gradient-to-r from-[#167D8D] to-[#126876] hover:from-[#071B2B] hover:to-[#167D8D] text-white font-black rounded-xl text-xs shadow-lg shadow-[#167D8D]/30 transition flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>{submitting ? 'Updating Password...' : 'Save New Password & Secure Account'}</span>
                    </button>
                  </div>
                </form>

                {/* Audit Information */}
                {pwdInfo?.lastUpdated && (
                  <div className="text-[11px] text-[#071B2B]/60 border-t border-[#167D8D]/20 dark:border-[#167D8D]/30 pt-4 flex items-center justify-between">
                    <span>Password last updated:</span>
                    <span className="font-mono text-[#071B2B]/70 dark:text-[#B9E4E8]/75">
                      {new Date(pwdInfo.lastUpdated).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                )}
              </div>

            </div>

          </div>

        </main>
      </RoleGuard>
    </div>
  );
}
