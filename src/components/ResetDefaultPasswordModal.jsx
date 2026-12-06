'use client';

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Lock, KeyRound, ShieldAlert, CheckCircle2, Eye, EyeOff,
  AlertTriangle, ArrowRight, X, ShieldCheck
} from 'lucide-react';

export default function ResetDefaultPasswordModal({ isOpen, onClose, onSuccess }) {
  const { user, updatePassword } = useAuth();

  const [currentPassword, setCurrentPassword] = useState('Seller@123');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!currentPassword) {
      setError('Please provide your current default password (default: Seller@123).');
      return;
    }

    if (!newPassword || newPassword.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }

    if (newPassword === 'Seller@123') {
      setError('Please choose a new private password different from the system default "Seller@123".');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.');
      return;
    }

    try {
      setSubmitting(true);
      await updatePassword(currentPassword, newPassword);
      setSuccess('Password updated successfully! Your partner store account is now secured.');
      if (onSuccess) onSuccess();
      setTimeout(() => {
        if (onClose) onClose();
      }, 1500);
    } catch (err) {
      setError(err.message || 'Failed to update password. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#071B2B]/60 dark:bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-lg bg-white dark:bg-[#0b2438] border border-[#167D8D]/35 dark:border-[#B9E4E8]/40 rounded-3xl p-4 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow Accents */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#167D8D]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#167D8D]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Close Button (Dismiss for current session) */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#071B2B]/60 hover:text-[#071B2B] dark:text-[#B9E4E8]/75 dark:hover:text-white rounded-xl bg-[#EEEEEE] hover:bg-[#B9E4E8]/50 dark:bg-[#0d2a42]/80 dark:hover:bg-[#167D8D]/30 transition"
          title="Remind me later"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Badge */}
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/35 dark:border-[#B9E4E8]/40">
            <AlertTriangle className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
            Security Notice &bull; Action Required
          </span>
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-black text-[#071B2B] dark:text-white tracking-tight flex items-center gap-2.5">
          <KeyRound className="w-6 h-6 text-[#167D8D] dark:text-[#B9E4E8]" />
          <span>Reset Default Password</span>
        </h2>

        {/* Explanation */}
        <p className="text-xs sm:text-sm text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-2 leading-relaxed">
          Welcome <strong className="text-[#071B2B] dark:text-white">{user?.name || 'Partner'}</strong>! Your store account is currently protected by the system temporary default password (<code className="text-[#071B2B] dark:text-[#B9E4E8] bg-[#B9E4E8]/30 dark:bg-[#0d2a42] px-1.5 py-0.5 rounded font-mono text-xs">Seller@123</code>). Please set your own private password to secure your store referrals and commissions.
        </p>

        {/* Status Messages */}
        {error && (
          <div className="mt-4 p-3 bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 rounded-2xl text-xs flex items-center gap-2 animate-in fade-in">
            <ShieldAlert className="w-4 h-4 shrink-0 text-rose-500 dark:text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mt-4 p-3 bg-[#B9E4E8]/35 dark:bg-[#071B2B]/90 border border-[#167D8D]/25 dark:border-[#167D8D]/45 text-[#071B2B] dark:text-[#B9E4E8] rounded-2xl text-xs flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#167D8D] dark:text-[#B9E4E8]" />
            <span>{success}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Current Default Password */}
          <div>
            <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5 flex items-center justify-between">
              <span>Current Default Password</span>
              <span className="text-[10px] text-[#167D8D] dark:text-[#B9E4E8] font-mono">Default: Seller@123</span>
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
              <input
                type={showCurrent ? 'text' : 'password'}
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Seller@123"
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
              <span>New Secure Password</span>
              <span className="text-[10px] text-[#071B2B]/60">Min 6 characters</span>
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 absolute left-3.5 top-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
              <input
                type={showNew ? 'text' : 'password'}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new private password"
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

          {/* Confirm Password */}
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
                placeholder="Re-enter new private password"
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

          {/* Password Guidance */}
          <div className="bg-[#EEEEEE] dark:bg-[#071B2B]/60 border border-[#167D8D]/20 dark:border-[#167D8D]/30 p-3 rounded-2xl text-[11px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 space-y-1">
            <div className="text-[#071B2B] dark:text-[#EEEEEE]/85 font-bold">Why reset your password?</div>
            <div>&bull; Protects referral commission payouts credited to your account.</div>
            <div>&bull; Prevents unauthorized edits to your mobile accessory store catalog.</div>
            <div>&bull; Once updated, this alert will never appear again on login.</div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <button
              type="submit"
              disabled={submitting || !!success}
              className="flex-1 py-3 px-5 bg-gradient-to-r from-[#167D8D] to-[#126876] hover:from-[#071B2B] hover:to-[#167D8D] text-white font-black rounded-xl text-xs shadow-lg shadow-[#167D8D]/30 transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{submitting ? 'Updating Password...' : 'Save New Password & Secure Account'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="py-3 px-4 bg-[#EEEEEE] hover:bg-[#B9E4E8]/50 dark:bg-[#0d2a42] dark:hover:bg-[#167D8D]/30 text-[#071B2B]/80 dark:text-[#EEEEEE]/85 hover:text-[#071B2B] dark:hover:text-white font-bold rounded-xl text-xs transition text-center"
            >
              Remind Me Later
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
