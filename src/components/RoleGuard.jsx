'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, LogIn, ArrowRight, Lock, Clock, MessageSquare } from 'lucide-react';
import { getWhatsAppSuperAdminRegistrationAlertUrl } from '../utils/productImages';

export default function RoleGuard({ allowedRoles = [], children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, role, isAuthenticated, loading, refreshSession } = useAuth();

  const isSuperAdminOnly = allowedRoles.length === 1 && allowedRoles.includes('SUPER_ADMIN');
  
  // Public auth pages must never be guarded by RoleGuard
  const isAuthPage = 
    pathname === '/login' || 
    pathname === '/register' || 
    pathname === '/super-admin/login' ||
    Boolean(pathname && (pathname.startsWith('/login') || pathname.startsWith('/register') || pathname.startsWith('/super-admin/login')));

  // Clean redirect target: never redirect back to a login page
  const cleanRedirectPath = pathname && !pathname.includes('/login') && !pathname.includes('/register') 
    ? encodeURIComponent(pathname) 
    : '';

  const targetLoginUrl = isSuperAdminOnly
    ? (cleanRedirectPath ? `/super-admin/login?redirect=${cleanRedirectPath}` : '/super-admin/login')
    : (cleanRedirectPath ? `/login?redirect=${cleanRedirectPath}` : '/login');

  useEffect(() => {
    if (!loading && !isAuthPage && (!isAuthenticated || !user)) {
      // Auto-redirect to appropriate login with target path
      router.push(targetLoginUrl);
    }
  }, [loading, isAuthPage, isAuthenticated, user, pathname, router, targetLoginUrl]);

  if (isAuthPage) {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] flex flex-col items-center justify-center text-[#071B2B]/70 dark:text-[#B9E4E8]/80 gap-3 transition-colors duration-200">
        <div className="w-9 h-9 border-4 border-[#167D8D] border-t-transparent rounded-full animate-spin"></div>
        <span className="text-xs font-semibold text-[#071B2B]/65 dark:text-[#B9E4E8]/75">Verifying security credentials...</span>
      </div>
    );
  }

  // 1. Check Authentication (Who you are)
  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] flex items-center justify-center p-4 transition-colors duration-200">
        <div className="max-w-lg w-full mx-auto p-8 bg-white dark:bg-[#0b2438] border border-[#167D8D]/25 dark:border-[#167D8D]/35 rounded-3xl text-center space-y-4 shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-[#167D8D]/15 text-[#167D8D] dark:text-[#B9E4E8] flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-[#071B2B] dark:text-[#EEEEEE]">Authentication Required</h2>
          <p className="text-xs text-[#071B2B]/70 dark:text-[#EEEEEE]/75 leading-relaxed">
            {isSuperAdminOnly 
              ? 'Super Admin authorization required. Please authenticate via the restricted governance vault.'
              : 'You must be signed in to access this workbench. Please sign in with your account to proceed.'}
          </p>
          <Link
            href={targetLoginUrl}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#167D8D] hover:bg-[#071B2B] dark:hover:bg-[#B9E4E8] text-[#EEEEEE] dark:hover:text-[#071B2B] font-black rounded-xl text-xs shadow-lg transition"
          >
            <LogIn className="w-4 h-4" />
            <span>{isSuperAdminOnly ? 'Access Super Admin Vault' : 'Sign In to Continue'}</span>
          </Link>
        </div>
      </div>
    );
  }

  // 1.5 Super Admin Approval Guard for Workshop Admins
  if (role === 'ADMIN' && user?.status === 'PENDING') {
    return (
      <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] flex items-center justify-center p-4 transition-colors duration-200">
        <div className="max-w-lg w-full mx-auto p-8 bg-white dark:bg-[#0b2438] border border-[#167D8D]/40 rounded-3xl text-center space-y-4 shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-[#167D8D]/15 text-[#167D8D] dark:text-[#B9E4E8] flex items-center justify-center mx-auto">
            <Clock className="w-6 h-6 animate-pulse" />
          </div>
          <h2 className="text-xl font-black text-[#071B2B] dark:text-[#EEEEEE]">Application Pending Super Admin Approval</h2>
          <p className="text-xs text-[#071B2B]/70 dark:text-[#EEEEEE]/75 leading-relaxed">
            Your Repair Shop Admin account (<strong className="text-[#071B2B] dark:text-[#EEEEEE]">{user?.shopName || user?.name}</strong>) has been registered and is currently under review by the platform Super Admin. You will gain full workbench access once accepted.
          </p>
          <div className="p-3 bg-[#EEEEEE] dark:bg-[#071B2B] rounded-2xl border border-[#167D8D]/20 dark:border-[#167D8D]/30 text-[11px] text-[#071B2B]/75 dark:text-[#EEEEEE]/80 text-left">
            <strong className="text-[#071B2B] dark:text-[#EEEEEE]">Governance Status:</strong> Awaiting platform root acceptance. Super Admin will verify your repair center details.
          </div>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <a
              href={getWhatsAppSuperAdminRegistrationAlertUrl({
                shopName: user?.shopName,
                ownerName: user?.name,
                email: user?.email,
                phone: user?.phone,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-4 py-2 bg-[#167D8D] hover:bg-[#126876] text-[#EEEEEE] font-black rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              <span>Alert Super Admin on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={async () => {
                if (refreshSession) await refreshSession();
                window.location.reload();
              }}
              className="w-full sm:w-auto px-4 py-2 bg-[#071B2B] hover:bg-[#167D8D] dark:bg-[#B9E4E8] dark:hover:bg-[#EEEEEE] text-[#EEEEEE] dark:text-[#071B2B] font-bold rounded-xl text-xs transition"
            >
              Refresh Status
            </button>
            <button
              type="button"
              onClick={() => window.location.href = '/'}
              className="w-full sm:w-auto px-4 py-2 bg-[#EEEEEE] hover:bg-[#B9E4E8]/40 dark:bg-[#071B2B] dark:hover:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#EEEEEE] font-bold rounded-xl text-xs transition border border-[#167D8D]/25"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (role === 'ADMIN' && (user?.status === 'REJECTED' || user?.status === 'SUSPENDED')) {
    return (
      <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] flex items-center justify-center p-4 transition-colors duration-200">
        <div className="max-w-lg w-full mx-auto p-8 bg-white dark:bg-[#0b2438] border border-rose-300 dark:border-rose-900/60 rounded-3xl text-center space-y-4 shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-[#071B2B] dark:text-[#EEEEEE]">Application Rejected by Super Admin</h2>
          <p className="text-xs text-[#071B2B]/70 dark:text-[#EEEEEE]/75 leading-relaxed">
            Your Repair Shop Admin registration was rejected by the platform Super Admin. If you have questions or require re-consideration, please contact governance support at <span className="text-[#167D8D] dark:text-[#B9E4E8] font-mono">superadmin@smartfix.com</span>.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => window.location.href = '/'}
              className="px-4 py-2 bg-[#EEEEEE] hover:bg-[#B9E4E8]/40 dark:bg-[#071B2B] dark:hover:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#EEEEEE] font-bold rounded-xl text-xs transition border border-[#167D8D]/25"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. Check Authorization (What you are permitted to do)
  const isAuthorized = allowedRoles.length === 0 || allowedRoles.includes(role);

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] flex items-center justify-center p-4 transition-colors duration-200">
        <div className="max-w-lg w-full mx-auto p-8 bg-white dark:bg-[#0b2438] border border-rose-300 dark:border-rose-900/60 rounded-3xl text-center space-y-4 shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-[#071B2B] dark:text-[#EEEEEE]">Access Denied &bull; Unauthorized</h2>
          <div className="text-xs text-[#071B2B]/70 dark:text-[#EEEEEE]/75 leading-relaxed space-y-1">
            <p>
              Your current account role is <strong className="text-rose-600 dark:text-rose-400 font-bold">{role}</strong>.
            </p>
            <p>
              This section requires one of the following roles: <strong className="text-[#071B2B] dark:text-[#EEEEEE] font-bold">{allowedRoles.join(', ')}</strong>.
            </p>
          </div>

          {/* Business Rule Reminder */}
          <div className="bg-[#EEEEEE] dark:bg-[#071B2B] p-3.5 rounded-2xl border border-[#167D8D]/20 dark:border-[#167D8D]/30 text-[11px] text-[#071B2B]/75 dark:text-[#EEEEEE]/80 text-left">
            <strong className="text-[#071B2B] dark:text-[#EEEEEE]">Business Rule Enforced:</strong>
            {role === 'SELLER' && ' Sellers earn 2% referral commissions on completed jobs but cannot conduct repairs or alter final repair bills.'}
            {role === 'ADMIN' && ' Repair Shop Owners manage their workshop but do not access platform Super Admin controls.'}
            {role === 'CUSTOMER' && ' Customers can only track their assigned repair tickets and browse public accessories.'}
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              href={role === 'CUSTOMER' ? '/track' : '/dashboard'}
              className="px-4 py-2 bg-[#EEEEEE] hover:bg-[#B9E4E8]/40 dark:bg-[#071B2B] dark:hover:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#EEEEEE] font-bold rounded-xl text-xs transition border border-[#167D8D]/25"
            >
              {role === 'CUSTOMER' ? 'Go to Repair Tracker' : 'Go to Your Dashboard'}
            </Link>
            <Link
              href={`/login?redirect=${encodeURIComponent(pathname)}`}
              className="px-4 py-2 bg-[#167D8D] hover:bg-[#071B2B] dark:hover:bg-[#B9E4E8] text-[#EEEEEE] dark:hover:text-[#071B2B] font-black rounded-xl text-xs shadow transition flex items-center space-x-1"
            >
              <span>Switch Account</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
