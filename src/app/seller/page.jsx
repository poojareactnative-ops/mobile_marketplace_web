'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import SellerReferralModal from '../../components/SellerReferralModal';
import ResetDefaultPasswordModal from '../../components/ResetDefaultPasswordModal';
import SellerPayoutRequestModal from '../../components/SellerPayoutRequestModal';
import ImageLightboxModal from '../../components/ImageLightboxModal';
import RoleGuard from '../../components/RoleGuard';
import { supabaseService } from '../../services/supabaseService';
import { useAuth } from '../../context/AuthContext';
import { getWhatsAppRepairTrackingUrl, getWhatsAppAdminRepairAlertUrl, getRepairJobImages } from '../../utils/productImages';
import {
  Store, CheckCircle2, Smartphone, Search, AlertCircle, MessageSquare, Phone, Plus,
  RefreshCw, IndianRupee, ArrowRight,
  ShieldCheck, KeyRound, AlertTriangle,
  UserCheck, Lock, Eye, EyeOff, Wrench
} from 'lucide-react';

export default function SellerPage() {
  const { user, isDefaultPassword, updatePassword } = useAuth();

  // Active Tab
  const [activeTab, setActiveTab] = useState('REFERRALS'); // 'REFERRALS' | 'COMMISSIONS' | 'INQUIRIES' | 'TRACKER' | 'PROFILE'

  // Reset Default Password Modal State
  const [isResetPasswordOpen, setIsResetPasswordOpen] = useState(false);

  // In-tab Profile Password Reset Form State
  const [profileCurrentPwd, setProfileCurrentPwd] = useState('Seller@123');
  const [profileNewPwd, setProfileNewPwd] = useState('');
  const [profileConfirmPwd, setProfileConfirmPwd] = useState('');
  const [profileShowCurrent, setProfileShowCurrent] = useState(false);
  const [profileShowNew, setProfileShowNew] = useState(false);
  const [profileShowConfirm, setProfileShowConfirm] = useState(false);
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileSubmitting, setProfileSubmitting] = useState(false);

  // Auto-prompt Reset Default Password popup on login / mount if default password is still active
  useEffect(() => {
    if (user && user.role === 'SELLER') {
      const pwdInfo = supabaseService.getSellerPasswordInfo(user.email);
      if (pwdInfo?.isDefault || isDefaultPassword) {
        setIsResetPasswordOpen(true);
      }
    }
  }, [user, isDefaultPassword]);

  // Data states
  const [jobs, setJobs] = useState([]);
  const [commissions, setCommissions] = useState({ data: [], summary: {} });
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters & Search
  const [jobSearch, setJobSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Modals state
  const [isReferralOpen, setIsReferralOpen] = useState(false);
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);

  // Dedicated Ticket tracker state
  const [ticketInput, setTicketInput] = useState('');
  const [trackedJob, setTrackedJob] = useState(null);
  const [trackingError, setTrackingError] = useState('');
  const [trackingLoading, setTrackingLoading] = useState(false);

  // Lightbox Image Viewer State
  const [lightboxImages, setLightboxImages] = useState([]);
  const [lightboxTitle, setLightboxTitle] = useState('Device Photos');

  // Assigned Admin Workshop Profile for alerts
  const [assignedAdmin, setAssignedAdmin] = useState(null);

  // Load seller data
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [list, comm, inq] = await Promise.all([
        supabaseService.getRepairJobs({ sellerId: user?.id }),
        supabaseService.getCommissions({ sellerId: user?.id }),
        supabaseService.getInquiries({ ownerRole: 'SELLER' }),
      ]);
      setJobs(list || []);
      setCommissions(comm || { data: [], summary: {} });
      setInquiries(inq || []);

      // Resolve assigned Admin Workshop profile / phone
      let adminData = null;
      if (user?.shopId) {
        adminData = await supabaseService.getShopById(user.shopId);
      }
      if (!adminData && user?.adminId) {
        adminData = await supabaseService.getProfileById(user.adminId);
      }
      setAssignedAdmin(adminData);
    } catch (err) {
      console.error('Failed to load seller repair jobs:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user, loadData]);

  // Handle Create Referral
  const handleCreateReferral = async (data) => {
    const res = await supabaseService.createRepairReferral({
      ...data,
      sellerId: user?.id,
      sellerName: user?.shopName || user?.name || 'Seller Partner',
      sellerPhone: user?.phone || null,
      adminId: user?.adminId || null,
      shopId: user?.shopId || null,
      adminPhone: assignedAdmin?.phone || user?.adminPhone || null,
    });
    await loadData();
    return res;
  };

  // Dedicated Ticket tracking
  const handleTrackTicket = async (e) => {
    e?.preventDefault();
    const cleanTicket = ticketInput.trim().replace(/[\u2010-\u2015\u2212]/g, '-').toUpperCase();
    if (!cleanTicket) return;

    try {
      setTrackingLoading(true);
      setTrackingError('');
      setTrackedJob(null);
      const res = await supabaseService.trackRepair(cleanTicket);
      setTrackedJob(res);
    } catch (err) {
      setTrackingError(err.message || 'Ticket not found');
    } finally {
      setTrackingLoading(false);
    }
  };

  // In-tab Password Reset Handler
  const handleInTabPasswordUpdate = async (e) => {
    e.preventDefault();
    setProfileError('');
    setProfileSuccess('');

    if (!profileCurrentPwd) {
      setProfileError('Please provide your current default password (default: Seller@123).');
      return;
    }
    if (!profileNewPwd || profileNewPwd.length < 6) {
      setProfileError('New password must be at least 6 characters long.');
      return;
    }
    if (profileNewPwd === 'Seller@123') {
      setProfileError('Please choose a new private password different from "Seller@123".');
      return;
    }
    if (profileNewPwd !== profileConfirmPwd) {
      setProfileError('New password and confirmation do not match.');
      return;
    }

    try {
      setProfileSubmitting(true);
      await updatePassword(profileCurrentPwd, profileNewPwd);
      setProfileSuccess('Password updated successfully! Your account is now secured.');
      setProfileNewPwd('');
      setProfileConfirmPwd('');
      await loadData();
    } catch (err) {
      setProfileError(err.message || 'Failed to update password.');
    } finally {
      setProfileSubmitting(false);
    }
  };

  // Filtered jobs calculation
  const filteredJobs = jobs.filter((j) => {
    const matchesStatus = statusFilter === 'ALL' || j.status === statusFilter;
    const q = jobSearch.toLowerCase();
    const matchesSearch =
      !jobSearch ||
      (j.ticket_id && j.ticket_id.toLowerCase().includes(q)) ||
      (j.customer_name && j.customer_name.toLowerCase().includes(q)) ||
      (j.customer_phone && j.customer_phone.includes(q)) ||
      (j.device_model && j.device_model.toLowerCase().includes(q));

    return matchesStatus && matchesSearch;
  });

  // Calculate Metrics
  const totalCommissionEarned = Number(commissions.summary?.totalCommission || 0);
  const pendingCommission = Number(commissions.summary?.pendingCommission || 0);
  const paidCommission = Number(commissions.summary?.paidCommission || 0);
  const completedJobsCount = jobs.filter(j => j.status === 'COMPLETED').length;

  return (
    <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B] dark:text-[#EEEEEE] flex flex-col font-sans selection:bg-[#167D8D] selection:text-[#EEEEEE] transition-colors duration-200">
      <Navbar />

      <RoleGuard allowedRoles={['SELLER', 'SUPER_ADMIN']}>
        <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 flex-1">

          {/* DEFAULT PASSWORD ALERT BANNER */}
          {(isDefaultPassword || supabaseService.getSellerPasswordInfo(user?.email)?.isDefault) && (
            <div className="bg-[#B9E4E8]/30 dark:bg-[#167D8D]/20 border border-[#167D8D]/35 dark:border-[#B9E4E8]/40 text-[#071B2B] dark:text-[#B9E4E8] p-4 sm:p-5 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#167D8D] dark:text-[#B9E4E8] flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-black text-sm text-[#071B2B] dark:text-white flex items-center gap-2 flex-wrap">
                    <span>Default Password Active &bull; Action Required</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#167D8D]/20 text-[#071B2B] dark:text-[#B9E4E8] font-mono">Seller@123</span>
                  </div>
                  <p className="text-xs text-[#071B2B]/80 dark:text-[#B9E4E8]/80 mt-0.5 leading-relaxed">
                    Your partner store account is currently using the system default password. Please reset your password to secure referral earnings and catalog access.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setIsResetPasswordOpen(true)}
                  className="px-4 py-2.5 bg-[#167D8D] hover:bg-[#071B2B] text-[#EEEEEE] font-black rounded-xl text-xs transition shadow-lg flex items-center gap-1.5"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>Reset Password Now</span>
                </button>
                <Link
                  href="/seller/profile"
                  className="px-4 py-2.5 bg-white hover:bg-[#EEEEEE] dark:bg-[#0b2438] dark:hover:bg-[#0d2a42] text-[#071B2B] dark:text-white font-bold rounded-xl text-xs transition border border-[#167D8D]/20 dark:border-[#167D8D]/30 flex items-center gap-1.5"
                >
                  <span>Go to Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* 1. SELLER STORE PROFILE & HEADER */}
          <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-6 sm:p-8 shadow-xl dark:shadow-2xl relative overflow-hidden backdrop-blur-xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#167D8D]/10 blur-3xl pointer-events-none rounded-full" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#167D8D]/10 blur-3xl pointer-events-none rounded-full" />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#167D8D]/10 dark:bg-[#167D8D]/20 text-[#071B2B] dark:text-[#B9E4E8] text-xs font-black border border-[#167D8D]/30">
                  <Store className="w-3.5 h-3.5" />
                  <span>Affiliated Mobile Accessory Store (2% Referral Partner)</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-[#071B2B] dark:text-white tracking-tight">
                  {user?.shopName || user?.name || 'Partner Accessory Store'} &mdash; Partner Workbench
                </h1>
                <p className="text-xs sm:text-sm text-[#071B2B]/70 dark:text-[#B9E4E8]/75 max-w-2xl leading-relaxed">
                  Refer walk-in customers with damaged phones to your affiliated repair hub, track repair progress, and earn strictly 2% on completed billings.
                </p>
                {user?.shopName && (
                  <div className="text-xs text-[#167D8D] dark:text-[#B9E4E8] font-semibold pt-1">
                    Assigned Partner Repair Hub: <strong>{user?.shopName}</strong>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsReferralOpen(true)}
                  className="px-5 py-3 bg-gradient-to-r from-[#167D8D] to-[#126876] hover:from-[#071B2B] hover:to-[#167D8D] text-white font-black rounded-xl text-xs shadow-lg shadow-[#167D8D]/25 transition flex items-center gap-2 transform hover:-translate-y-0.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ New Repair Referral Ticket</span>
                </button>

                <button
                  type="button"
                  onClick={loadData}
                  disabled={loading}
                  className="p-2.5 bg-[#EEEEEE] hover:bg-[#B9E4E8]/50 dark:bg-[#071B2B] dark:hover:bg-[#0d2a42] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-white rounded-xl border border-[#167D8D]/20 dark:border-[#167D8D]/30 transition"
                  title="Refresh Data"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-6 mt-6 border-t border-[#167D8D]/20 dark:border-[#167D8D]/25">
              <div className="bg-[#EEEEEE] dark:bg-[#071B2B]/70 border border-[#167D8D]/20 dark:border-[#167D8D]/25 p-3.5 rounded-2xl">
                <div className="text-[10px] font-bold text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">Total 2% Earned</div>
                <div className="text-xl font-black text-[#167D8D] dark:text-[#B9E4E8] mt-1">₹{totalCommissionEarned.toLocaleString('en-IN')}</div>
              </div>

              <div className="bg-[#EEEEEE] dark:bg-[#071B2B]/70 border border-[#167D8D]/20 dark:border-[#167D8D]/25 p-3.5 rounded-2xl">
                <div className="text-[10px] font-bold text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">Pending Payout</div>
                <div className="text-xl font-black text-[#167D8D] dark:text-[#B9E4E8] mt-1">₹{pendingCommission.toLocaleString('en-IN')}</div>
              </div>

              <div className="bg-[#EEEEEE] dark:bg-[#071B2B]/70 border border-[#167D8D]/20 dark:border-[#167D8D]/25 p-3.5 rounded-2xl">
                <div className="text-[10px] font-bold text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">Paid to Bank/UPI</div>
                <div className="text-xl font-black text-[#071B2B] dark:text-white mt-1">₹{paidCommission.toLocaleString('en-IN')}</div>
              </div>

              <div className="bg-[#EEEEEE] dark:bg-[#071B2B]/70 border border-[#167D8D]/20 dark:border-[#167D8D]/25 p-3.5 rounded-2xl">
                <div className="text-[10px] font-bold text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">Referrals Sent</div>
                <div className="text-xl font-black text-[#167D8D] dark:text-[#B9E4E8] mt-1">{jobs.length}</div>
              </div>

              <div className="bg-[#EEEEEE] dark:bg-[#071B2B]/70 border border-[#167D8D]/20 dark:border-[#167D8D]/25 p-3.5 rounded-2xl">
                <div className="text-[10px] font-bold text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">Completed Repairs</div>
                <div className="text-xl font-black text-[#167D8D] dark:text-[#B9E4E8] mt-1">{completedJobsCount}</div>
              </div>
            </div>
          </div>

          {/* 2. TAB CONTROLS */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-2xl shadow-sm">
            <button
              onClick={() => setActiveTab('REFERRALS')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${activeTab === 'REFERRALS'
                ? 'bg-[#167D8D] text-white shadow-md font-black'
                : 'text-[#071B2B]/70 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-white'
                }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>Repair Referrals Queue</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === 'REFERRALS' ? 'bg-[#071B2B]/25 text-white' : 'bg-[#EEEEEE] dark:bg-[#071B2B]/40 text-[#071B2B]/80 dark:text-[#EEEEEE]/85'}`}>{jobs.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('COMMISSIONS')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${activeTab === 'COMMISSIONS'
                ? 'bg-[#167D8D] text-white shadow-md font-black'
                : 'text-[#071B2B]/70 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-white'
                }`}
            >
              <IndianRupee className="w-4 h-4" />
              <span>2% Earnings Ledger</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === 'COMMISSIONS' ? 'bg-[#071B2B]/25 text-white' : 'bg-[#EEEEEE] dark:bg-[#071B2B]/40 text-[#071B2B]/80 dark:text-[#EEEEEE]/85'}`}>₹{pendingCommission}</span>
            </button>

            <button
              onClick={() => setActiveTab('INQUIRIES')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${activeTab === 'INQUIRIES'
                ? 'bg-[#167D8D] text-white shadow-md font-black'
                : 'text-[#071B2B]/70 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-white'
                }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Customer Leads</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === 'INQUIRIES' ? 'bg-[#071B2B]/25 text-white' : 'bg-[#EEEEEE] dark:bg-[#071B2B]/40 text-[#071B2B]/80 dark:text-[#EEEEEE]/85'}`}>{inquiries.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('TRACKER')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${activeTab === 'TRACKER'
                ? 'bg-[#167D8D] text-white shadow-md font-black'
                : 'text-[#071B2B]/70 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-white'
                }`}
            >
              <Search className="w-4 h-4" />
              <span>Instant Ticket Tracker</span>
            </button>

            <button
              onClick={() => setActiveTab('PROFILE')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${activeTab === 'PROFILE'
                ? 'bg-[#167D8D] text-white shadow-md font-black'
                : 'text-[#071B2B]/70 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-white'
                }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Store Profile &amp; Security</span>
              {(isDefaultPassword || supabaseService.getSellerPasswordInfo(user?.email)?.isDefault) && (
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#167D8D]/20 text-[#071B2B] dark:text-[#B9E4E8] font-bold border border-[#167D8D]/30 animate-pulse">
                  Reset Needed
                </span>
              )}
            </button>
          </div>

          {/* ============================================================== */}
          {/* TAB 1: REPAIR REFERRALS QUEUE                                   */}
          {/* ============================================================== */}
          {activeTab === 'REFERRALS' && (
            <div className="space-y-4 animate-in fade-in duration-300">

              {/* Search & Status Filters */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white dark:bg-[#0b2438] p-4 rounded-2xl border border-[#167D8D]/20 dark:border-[#167D8D]/30 shadow-sm">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
                  <input
                    type="text"
                    value={jobSearch}
                    onChange={(e) => setJobSearch(e.target.value)}
                    placeholder="Search by ticket, customer, phone, device..."
                    className="w-full pl-9 pr-3 py-2 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white focus:outline-none focus:border-[#167D8D] font-medium"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  {['ALL', 'PENDING_APPROVAL', 'ACCEPTED', 'IN_PROGRESS', 'COMPLETED'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-xl font-bold transition ${statusFilter === st
                        ? 'bg-[#167D8D] text-white shadow'
                        : 'bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-white border border-[#167D8D]/20 dark:border-[#167D8D]/30'
                        }`}
                    >
                      {st.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Referrals Table */}
              <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl overflow-hidden shadow-xl">
                <div className="p-4 border-b border-[#167D8D]/20 dark:border-[#167D8D]/30 flex items-center justify-between">
                  <h3 className="font-extrabold text-[#071B2B] dark:text-white text-sm">Customer Referrals Dispatched to Admin Hub</h3>
                  <button
                    onClick={() => setIsReferralOpen(true)}
                    className="text-xs font-bold text-[#167D8D] dark:text-[#B9E4E8] hover:text-[#167D8D] dark:hover:text-[#EEEEEE] transition"
                  >
                    + Create New Referral
                  </button>
                </div>

                {loading ? (
                  <div className="p-12 text-center text-[#071B2B]/60 dark:text-[#B9E4E8]/75 text-xs">Loading referrals from Supabase...</div>
                ) : filteredJobs.length === 0 ? (
                  <div className="p-12 text-center text-[#071B2B]/60 space-y-3">
                    <Smartphone className="w-10 h-10 mx-auto text-[#071B2B]/45 dark:text-[#B9E4E8]/35" />
                    <div className="text-sm font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85">No referral tickets found</div>
                    <p className="text-xs text-[#071B2B]/60 max-w-md mx-auto">
                      When a customer visits your store with a damaged phone, click &quot;+ New Repair Referral Ticket&quot; to send the job to the partner repair hub and earn 2%.
                    </p>
                    <button
                      onClick={() => setIsReferralOpen(true)}
                      className="px-4 py-2 bg-[#167D8D] hover:bg-[#126876] text-white font-bold rounded-xl text-xs transition"
                    >
                      Create First Referral
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#EEEEEE] dark:bg-[#071B2B]/80 text-[#071B2B]/70 dark:text-[#B9E4E8]/75 uppercase font-bold border-b border-[#167D8D]/20 dark:border-[#167D8D]/30">
                        <tr>
                          <th className="py-3.5 px-4">Ticket</th>
                          <th className="py-3.5 px-4">Customer Details</th>
                          <th className="py-3.5 px-4">Device &amp; Issue</th>
                          <th className="py-3.5 px-4">Repair Status</th>
                          <th className="py-3.5 px-4">Final Bill</th>
                          <th className="py-3.5 px-4">Your 2% Cut</th>
                          <th className="py-3.5 px-4">Payout Status</th>
                          <th className="py-3.5 px-4 text-right">Send Ticket</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#167D8D]/15 dark:divide-[#167D8D]/20 font-medium">
                        {filteredJobs.map((job) => {
                          const isCompleted = job.status === 'COMPLETED';
                          const isPaid = job.commission_status === 'PAID';
                          const jobImages = getRepairJobImages(job);
                          return (
                            <tr key={job.id} className="hover:bg-[#EEEEEE]/80 dark:hover:bg-[#0d2a42]/40 transition">
                              <td className="py-3 px-4">
                                <div className="font-mono font-black text-[#167D8D] dark:text-[#B9E4E8] text-sm">{job.ticket_id}</div>
                                <div className="text-[10px] text-[#071B2B]/60">
                                  {new Date(job.created_at).toLocaleDateString('en-IN', {
                                    day: 'numeric',
                                    month: 'short',
                                  })}
                                </div>
                              </td>

                              <td className="py-3 px-4">
                                <div className="font-bold text-[#071B2B] dark:text-white">{job.customer_name}</div>
                                <div className="text-[11px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 flex items-center gap-1.5 mt-0.5">
                                  <Phone className="w-3 h-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
                                  <span>{job.customer_phone}</span>
                                </div>
                              </td>

                              <td className="py-3 px-4 max-w-xs">
                                <div className="flex items-start gap-2.5">
                                  {jobImages.length > 0 && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setLightboxImages(jobImages);
                                        setLightboxTitle(`${job.ticket_id} • ${job.device_brand} ${job.device_model} Photos`);
                                      }}
                                      className="relative group shrink-0 rounded-xl overflow-hidden border border-[#167D8D]/20 dark:border-[#167D8D]/35 w-11 h-11 bg-[#EEEEEE] dark:bg-[#071B2B] hover:border-[#167D8D] transition shadow"
                                      title="Click to view device intake photos"
                                    >
                                      <img src={jobImages[0]} alt="device" className="w-full h-full object-cover group-hover:scale-110 transition duration-200" />
                                      <span className="absolute bottom-0 inset-x-0 bg-black/85 text-[8px] font-bold text-[#B9E4E8] text-center py-0.5">
                                        📷 {jobImages.length}
                                      </span>
                                    </button>
                                  )}
                                  <div className="min-w-0">
                                    <div className="font-bold text-[#071B2B] dark:text-[#EEEEEE]">
                                      {job.device_brand} &bull; {job.device_model}
                                    </div>
                                    <div className="text-[11px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 truncate mt-0.5">
                                      {job.problem_description}
                                    </div>
                                  </div>
                                </div>
                              </td>

                              <td className="py-3 px-4">
                                <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border ${job.status === 'COMPLETED'
                                  ? 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/40'
                                  : job.status === 'IN_PROGRESS'
                                    ? 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/40'
                                    : job.status === 'ACCEPTED'
                                      ? 'bg-[#071B2B]/15 dark:bg-[#B9E4E8]/20 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/40'
                                      : 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/40'
                                  }`}>
                                  {job.status.replace('_', ' ')}
                                </span>
                              </td>

                              <td className="py-3 px-4">
                                {isCompleted ? (
                                  <div className="font-black text-[#071B2B] dark:text-white text-sm">
                                    ₹{Number(job.final_amount).toLocaleString('en-IN')}
                                  </div>
                                ) : (
                                  <div className="text-[#071B2B]/70 dark:text-[#B9E4E8]/75 text-xs">Est: ₹{job.estimated_cost || 0}</div>
                                )}
                              </td>

                              <td className="py-3 px-4">
                                {isCompleted ? (
                                  <div className="font-black text-[#167D8D] dark:text-[#B9E4E8] text-sm">
                                    ₹{Number(job.seller_commission_amount || 0).toLocaleString('en-IN')}
                                  </div>
                                ) : (
                                  <div className="text-[11px] text-[#071B2B]/60 italic">2% upon repair</div>
                                )}
                              </td>

                              <td className="py-3 px-4">
                                {isCompleted ? (
                                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isPaid
                                    ? 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/30'
                                    : 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/30'
                                    }`}>
                                    {isPaid ? 'PAID TO BANK' : 'PENDING SETTLEMENT'}
                                  </span>
                                ) : (
                                  <span className="text-[#071B2B]/60 text-[10px]">&mdash;</span>
                                )}
                              </td>

                              <td className="py-3 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5 flex-wrap">
                                  {job.customer_phone && (
                                    <a
                                      href={getWhatsAppRepairTrackingUrl({
                                        customerPhone: job.customer_phone,
                                        customerName: job.customer_name,
                                        ticketId: job.ticket_id,
                                        deviceBrand: job.device_brand,
                                        deviceModel: job.device_model,
                                        problemDescription: job.problem_description,
                                        shopName: user?.shopName,
                                        status: job.status,
                                      })}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#25D366]/15 hover:bg-[#25D366] text-[#071B2B] dark:text-[#25D366] hover:text-[#071B2B] font-bold rounded-xl text-xs transition border border-[#25D366]/30 shadow-sm"
                                      title="Send Tracking ID to Customer WhatsApp"
                                    >
                                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.06-2.222-.572-1.828-.757-3.003-2.617-3.094-2.738-.09-.122-.74-1.024-.74-1.953 0-.929.479-1.386.65-1.577.171-.191.373-.239.498-.239.125 0 .25.002.359.007.114.005.267-.043.418.32.155.373.53 1.293.576 1.388.046.096.077.208.016.331-.061.123-.092.2-.183.308-.092.107-.193.24-.275.322-.093.093-.19.194-.082.38.109.186.483.797 1.036 1.29 0.713.636 1.314.833 1.5.926.186.093.295.077.404-.047.109-.123.468-.544.592-.73.125-.187.25-.156.421-.093.171.062 1.089.513 1.276.607.187.094.312.14.359.219.046.078.046.452-.098.857z" />
                                      </svg>
                                      <span>Customer</span>
                                    </a>
                                  )}
                                  <a
                                    href={getWhatsAppAdminRepairAlertUrl({
                                      adminPhone: job.admin_phone || assignedAdmin?.phone || user?.adminPhone || '',
                                      ticketId: job.ticket_id,
                                      customerName: job.customer_name,
                                      customerPhone: job.customer_phone,
                                      deviceBrand: job.device_brand,
                                      deviceModel: job.device_model,
                                      problemDescription: job.problem_description,
                                      estimatedCost: job.estimated_cost,
                                      sellerName: job.seller_name || user?.shopName,
                                      sellerPhone: user?.phone,
                                      notes: job.notes,
                                    })}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#167D8D]/15 hover:bg-[#126876] text-[#071B2B] dark:text-[#B9E4E8] hover:text-[#EEEEEE] font-bold rounded-xl text-xs transition border border-[#167D8D]/30 shadow-sm"
                                    title="Alert Admin Workshop on WhatsApp"
                                  >
                                    <Wrench className="w-3.5 h-3.5" />
                                    <span>Admin Alert</span>
                                  </a>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 2: 2% COMMISSION EARNINGS LEDGER                            */}
          {/* ============================================================== */}
          {activeTab === 'COMMISSIONS' && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-6 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <h3 className="font-extrabold text-[#071B2B] dark:text-white text-base">Your 2% Referral Commission Ledger</h3>
                  <p className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-1 max-w-xl">
                    Every completed repair referred by your store earns you strictly 2% of the total billing amount. Payouts are settled directly by the Admin Hub via UPI.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 p-4 rounded-2xl shrink-0">
                  <div>
                    <div className="text-[10px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase font-bold">Awaiting Payout</div>
                    <div className="text-2xl font-black text-[#167D8D] dark:text-[#B9E4E8]">₹{pendingCommission}</div>
                  </div>
                  <div className="hidden sm:block h-8 w-px bg-[#B9E4E8]/45 dark:bg-[#0d2a42]" />
                  <div>
                    <div className="text-[10px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase font-bold">Total Paid to Date</div>
                    <div className="text-2xl font-black text-[#167D8D] dark:text-[#B9E4E8]">₹{paidCommission}</div>
                  </div>
                  {pendingCommission > 0 && (
                    <button
                      type="button"
                      onClick={() => setIsPayoutModalOpen(true)}
                      className="px-4 py-2 bg-gradient-to-r from-[#167D8D] to-[#126876] hover:from-[#071B2B] hover:to-[#167D8D] text-white font-black text-xs rounded-xl shadow-lg shadow-[#167D8D]/20 transition flex items-center justify-center gap-1.5 self-center sm:self-auto mt-2 sm:mt-0"
                    >
                      <IndianRupee className="w-3.5 h-3.5" />
                      <span>Request Payout</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Commission Ledger Table */}
              <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl overflow-hidden shadow-xl">
                <div className="p-4 border-b border-[#167D8D]/20 dark:border-[#167D8D]/30 flex items-center justify-between">
                  <h4 className="font-bold text-[#071B2B] dark:text-white text-sm">Payout History &amp; UPI Reference Log</h4>
                  <span className="text-xs text-[#071B2B]/60 dark:text-[#B9E4E8]/75">{commissions.data?.length || 0} payout records</span>
                </div>

                {commissions.data?.length === 0 ? (
                  <div className="p-12 text-center text-[#071B2B]/60 space-y-2">
                    <IndianRupee className="w-10 h-10 mx-auto text-[#071B2B]/45 dark:text-[#B9E4E8]/35" />
                    <div className="text-sm font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85">No commission records yet</div>
                    <p className="text-xs text-[#071B2B]/60">When your referred customers complete repairs at the admin shop, your 2% fees will reflect here.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#EEEEEE] dark:bg-[#071B2B]/80 text-[#071B2B]/70 dark:text-[#B9E4E8]/75 uppercase font-bold border-b border-[#167D8D]/20 dark:border-[#167D8D]/30">
                        <tr>
                          <th className="py-3.5 px-4">Ticket</th>
                          <th className="py-3.5 px-4">Final Repair Bill</th>
                          <th className="py-3.5 px-4">Your 2% Commission</th>
                          <th className="py-3.5 px-4">Status</th>
                          <th className="py-3.5 px-4">UPI Reference / Settlement Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#167D8D]/15 dark:divide-[#167D8D]/20 font-medium">
                        {commissions.data.map((c) => {
                          const isPaid = c.status === 'PAID';
                          return (
                            <tr key={c.id} className="hover:bg-[#EEEEEE]/80 dark:hover:bg-[#0d2a42]/40 transition">
                              <td className="py-3 px-4 font-mono font-bold text-[#167D8D] dark:text-[#B9E4E8]">{c.ticket_id}</td>
                              <td className="py-3 px-4 font-bold text-[#071B2B] dark:text-[#EEEEEE]">
                                ₹{Number(c.final_repair_amount).toLocaleString('en-IN')}
                              </td>
                              <td className="py-3 px-4 font-black text-[#167D8D] dark:text-[#B9E4E8] text-sm">
                                ₹{Number(c.commission_amount).toLocaleString('en-IN')}
                              </td>
                              <td className="py-3 px-4">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isPaid
                                  ? 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/30'
                                  : 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/30'
                                  }`}>
                                  {c.status}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-[#071B2B]/70 dark:text-[#B9E4E8]/75 text-[11px]">
                                {isPaid ? (
                                  <div>
                                    <div className="font-mono text-[#167D8D] dark:text-[#B9E4E8] font-bold">{c.payment_reference}</div>
                                    <div className="text-[10px] text-[#071B2B]/60">
                                      {c.paid_at ? new Date(c.paid_at).toLocaleDateString('en-IN') : 'Paid'}
                                    </div>
                                  </div>
                                ) : (
                                  <span className="text-[#071B2B]/60 italic">Pending payout from Admin Hub</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 3: CUSTOMER INQUIRIES & LEADS                               */}
          {/* ============================================================== */}
          {activeTab === 'INQUIRIES' && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 p-6 rounded-3xl shadow-xl">
                <h3 className="font-extrabold text-[#071B2B] dark:text-white text-base">Incoming Product Inquiries &amp; Customer Leads</h3>
                <p className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-1">
                  Questions sent by nearby customers browsing accessories uploaded by your store.
                </p>
              </div>

              {inquiries.length === 0 ? (
                <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-12 text-center text-[#071B2B]/60 space-y-2">
                  <MessageSquare className="w-10 h-10 mx-auto text-[#071B2B]/45 dark:text-[#B9E4E8]/35" />
                  <div className="text-sm font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85">No customer leads in inbox</div>
                  <p className="text-xs text-[#071B2B]/60">When visitors send queries about your products, they will appear here instantly.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-5 shadow-lg space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-[#071B2B] dark:text-[#B9E4E8] uppercase bg-[#167D8D]/10 px-2 py-0.5 rounded-full border border-[#167D8D]/20">
                            PRODUCT QUERY
                          </span>
                          <h4 className="font-extrabold text-[#071B2B] dark:text-white text-sm mt-1">{inq.item_name}</h4>
                        </div>
                        <span className="text-[10px] text-[#071B2B]/60">
                          {new Date(inq.created_at).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </span>
                      </div>

                      <div className="bg-[#EEEEEE] dark:bg-[#071B2B] p-3 rounded-2xl border border-[#167D8D]/20 dark:border-[#167D8D]/25 space-y-1 text-xs">
                        <div className="text-[#071B2B] dark:text-[#EEEEEE]/85 font-bold">{inq.customer_name}</div>
                        <div className="text-[#071B2B]/70 dark:text-[#B9E4E8]/75 text-[11px] flex items-center gap-1">
                          <Phone className="w-3 h-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
                          <span>{inq.customer_phone}</span>
                        </div>
                        {inq.message && (
                          <p className="text-[#071B2B]/80 dark:text-[#EEEEEE]/85 text-xs italic pt-1 border-t border-[#167D8D]/20 dark:border-[#167D8D]/20 mt-1">
                            &ldquo;{inq.message}&rdquo;
                          </p>
                        )}
                      </div>

                      <div className="pt-2 flex items-center justify-between">
                        <span className="text-[11px] text-[#071B2B]/60">Quick Response:</span>
                        <a
                          href={`https://wa.me/${inq.customer_phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${inq.customer_name}, thank you for contacting ${user?.shopName || 'our shop'} regarding ${inq.item_name}: `)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-1.5 bg-[#167D8D] hover:bg-[#126876] text-white font-bold rounded-xl text-xs transition flex items-center gap-1.5 shadow"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Chat on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 5: INSTANT TICKET TRACKER                                   */}
          {/* ============================================================== */}
          {activeTab === 'TRACKER' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 p-6 rounded-3xl shadow-xl max-w-2xl mx-auto space-y-4">
                <div className="text-center space-y-1">
                  <h3 className="font-extrabold text-[#071B2B] dark:text-white text-lg">Instant Repair Ticket Progress Lookup</h3>
                  <p className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75">Enter a customer ticket code to inspect repair stage and payout readiness.</p>
                </div>

                <form onSubmit={handleTrackTicket} className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={ticketInput}
                    onChange={(e) => setTicketInput(e.target.value)}
                    placeholder="Enter Ticket ID (e.g. REP-1001)"
                    className="flex-1 px-4 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/35 rounded-xl text-[#071B2B] dark:text-white font-mono text-sm uppercase focus:outline-none focus:border-[#167D8D]"
                  />
                  <button
                    type="submit"
                    disabled={trackingLoading}
                    className="px-5 py-2.5 bg-[#167D8D] hover:bg-[#126876] text-white font-bold rounded-xl text-xs shadow transition"
                  >
                    {trackingLoading ? 'Checking...' : 'Track Ticket'}
                  </button>
                </form>

                {trackingError && (
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{trackingError}</span>
                  </div>
                )}

                {trackedJob && (
                  <div className="p-5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-2xl space-y-3 text-xs animate-in fade-in">
                    <div className="flex items-center justify-between border-b border-[#167D8D]/20 dark:border-[#167D8D]/30 pb-2">
                      <span className="font-mono font-black text-[#167D8D] dark:text-[#B9E4E8] text-base">{trackedJob.ticket_id}</span>
                      <span className="px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/30">
                        {trackedJob.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[#071B2B]/80 dark:text-[#EEEEEE]/85">
                      <div>Customer: <strong className="text-[#071B2B] dark:text-white">{trackedJob.customer_name}</strong></div>
                      <div>Device: <strong className="text-[#071B2B] dark:text-white">{trackedJob.device_brand} {trackedJob.device_model}</strong></div>
                      <div>Issue: <span className="text-[#071B2B]/70 dark:text-[#B9E4E8]/75">{trackedJob.problem_description}</span></div>
                      <div>Final Bill: <strong className="text-[#071B2B] dark:text-white">₹{trackedJob.final_amount || 0}</strong></div>
                    </div>

                    {trackedJob.seller_commission_amount > 0 && (
                      <div className="p-2.5 bg-[#B9E4E8]/35 dark:bg-[#0d2a42]/80 border border-[#167D8D]/25 dark:border-[#167D8D]/40 rounded-xl text-[#071B2B] dark:text-[#B9E4E8] flex items-center justify-between">
                        <span>Your 2% Commission:</span>
                        <strong className="text-sm font-black">₹{trackedJob.seller_commission_amount}</strong>
                      </div>
                    )}

                    {/* Attached Intake Photos */}
                    {getRepairJobImages(trackedJob).length > 0 && (
                      <div className="pt-2 border-t border-[#167D8D]/20 dark:border-[#167D8D]/30">
                        <div className="text-[10px] uppercase font-bold text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mb-2 flex items-center gap-1.5">
                          <Smartphone className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                          <span>Intake Condition Photos ({getRepairJobImages(trackedJob).length}):</span>
                        </div>
                        <div className="flex items-center gap-2 overflow-x-auto">
                          {getRepairJobImages(trackedJob).map((img, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setLightboxImages(getRepairJobImages(trackedJob));
                                setLightboxTitle(`${trackedJob.ticket_id} • ${trackedJob.device_brand} ${trackedJob.device_model} Photos`);
                              }}
                              className="w-14 h-14 rounded-xl overflow-hidden border border-[#167D8D]/20 dark:border-[#167D8D]/35 hover:border-[#167D8D] shrink-0 transition"
                            >
                              <img src={img} alt="intake" className="w-full h-full object-cover" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 6: STORE PROFILE & PASSWORD MANAGEMENT                    */}
          {/* ============================================================== */}
          {activeTab === 'PROFILE' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Card: Store Details */}
                <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-6 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between border-b border-[#167D8D]/20 dark:border-[#167D8D]/30 pb-3">
                    <h3 className="text-sm font-black text-[#071B2B] dark:text-white uppercase tracking-wider flex items-center gap-2">
                      <Store className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                      <span>Store Profile</span>
                    </h3>
                    <Link
                      href="/seller/profile"
                      className="text-[11px] font-bold text-[#167D8D] dark:text-[#B9E4E8] hover:underline flex items-center gap-1"
                    >
                      <span>Full Profile Page</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="text-[10px] font-bold text-[#071B2B]/60 uppercase tracking-wider">Store / Partner Name</div>
                      <div className="font-bold text-[#071B2B] dark:text-white text-sm mt-0.5">{user?.shopName || user?.name || 'Partner Store'}</div>
                    </div>

                    <div>
                      <div className="text-[10px] font-bold text-[#071B2B]/60 uppercase tracking-wider">Login Email</div>
                      <div className="font-mono text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mt-0.5 truncate">{user?.email}</div>
                    </div>

                    {user?.phone && (
                      <div>
                        <div className="text-[10px] font-bold text-[#071B2B]/60 uppercase tracking-wider">Registered Phone</div>
                        <div className="font-mono text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mt-0.5">{user?.phone}</div>
                      </div>
                    )}

                    <div>
                      <div className="text-[10px] font-bold text-[#071B2B]/60 uppercase tracking-wider">Assigned Repair Hub</div>
                      <div className="text-[#167D8D] dark:text-[#B9E4E8] font-bold mt-0.5">{user?.shopName || 'Registered Workshop Admin'}</div>
                    </div>

                    <div>
                      <div className="text-[10px] font-bold text-[#071B2B]/60 uppercase tracking-wider">Commission Terms</div>
                      <div className="text-[#167D8D] dark:text-[#B9E4E8] font-bold mt-0.5">Strictly 2% referral fee on completed jobs</div>
                    </div>
                  </div>
                </div>

                {/* Right Card: Security & Password Management */}
                <div className="lg:col-span-2 bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-6 sm:p-7 space-y-5 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#167D8D]/20 dark:border-[#167D8D]/30 pb-3">
                    <div>
                      <h3 className="text-base font-black text-[#071B2B] dark:text-white flex items-center gap-2">
                        <KeyRound className="w-5 h-5 text-[#167D8D] dark:text-[#B9E4E8]" />
                        <span>Security &amp; Password Management</span>
                      </h3>
                      <p className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-0.5">
                        Reset your default password so the login popup warning is permanently cleared.
                      </p>
                    </div>

                    {(isDefaultPassword || supabaseService.getSellerPasswordInfo(user?.email)?.isDefault) ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/50 self-start sm:self-auto animate-pulse">
                        <AlertTriangle className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                        Default Password Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/40 self-start sm:self-auto">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                        Custom Password Active
                      </span>
                    )}
                  </div>

                  {/* Warning banner */}
                  {(isDefaultPassword || supabaseService.getSellerPasswordInfo(user?.email)?.isDefault) && (
                    <div className="p-3 bg-[#B9E4E8]/30 dark:bg-[#167D8D]/20 border border-[#167D8D]/35 dark:border-[#B9E4E8]/30 text-[#071B2B] dark:text-[#B9E4E8] rounded-2xl text-xs flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-[#167D8D] dark:text-[#B9E4E8]" />
                      <span>Your account is using default password <strong className="text-[#071B2B] dark:text-white font-mono">Seller@123</strong>. Please update it below.</span>
                    </div>
                  )}

                  {/* Error & Success alerts */}
                  {profileError && (
                    <div className="p-3 bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 rounded-2xl text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-500 dark:text-rose-400" />
                      <span>{profileError}</span>
                    </div>
                  )}

                  {profileSuccess && (
                    <div className="p-3 bg-[#B9E4E8]/35 dark:bg-[#071B2B]/90 border border-[#167D8D]/25 dark:border-[#167D8D]/45 text-[#071B2B] dark:text-[#B9E4E8] rounded-2xl text-xs flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#167D8D] dark:text-[#B9E4E8]" />
                      <span>{profileSuccess}</span>
                    </div>
                  )}

                  {/* Form */}
                  <form onSubmit={handleInTabPasswordUpdate} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1 flex items-center justify-between">
                        <span>Current Password</span>
                        <span className="text-[10px] text-[#167D8D] dark:text-[#B9E4E8] font-mono">Default: Seller@123</span>
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 absolute left-3.5 top-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
                        <input
                          type={profileShowCurrent ? 'text' : 'password'}
                          required
                          value={profileCurrentPwd}
                          onChange={(e) => setProfileCurrentPwd(e.target.value)}
                          placeholder="Current password (default: Seller@123)"
                          className="w-full pl-10 pr-10 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white focus:outline-none focus:border-[#167D8D] font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => setProfileShowCurrent(!profileShowCurrent)}
                          className="absolute right-3 top-2.5 text-[#071B2B]/45 hover:text-[#071B2B] dark:text-[#B9E4E8]/60 dark:hover:text-[#B9E4E8]"
                        >
                          {profileShowCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1">
                          New Secure Password
                        </label>
                        <div className="relative">
                          <KeyRound className="w-4 h-4 absolute left-3.5 top-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
                          <input
                            type={profileShowNew ? 'text' : 'password'}
                            required
                            value={profileNewPwd}
                            onChange={(e) => setProfileNewPwd(e.target.value)}
                            placeholder="Min 6 characters"
                            className="w-full pl-10 pr-10 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white focus:outline-none focus:border-[#167D8D]"
                          />
                          <button
                            type="button"
                            onClick={() => setProfileShowNew(!profileShowNew)}
                            className="absolute right-3 top-2.5 text-[#071B2B]/45 hover:text-[#071B2B] dark:text-[#B9E4E8]/60 dark:hover:text-[#B9E4E8]"
                          >
                            {profileShowNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1">
                          Confirm New Password
                        </label>
                        <div className="relative">
                          <ShieldCheck className="w-4 h-4 absolute left-3.5 top-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
                          <input
                            type={profileShowConfirm ? 'text' : 'password'}
                            required
                            value={profileConfirmPwd}
                            onChange={(e) => setProfileConfirmPwd(e.target.value)}
                            placeholder="Repeat new password"
                            className="w-full pl-10 pr-10 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white focus:outline-none focus:border-[#167D8D]"
                          />
                          <button
                            type="button"
                            onClick={() => setProfileShowConfirm(!profileShowConfirm)}
                            className="absolute right-3 top-2.5 text-[#071B2B]/45 hover:text-[#071B2B] dark:text-[#B9E4E8]/60 dark:hover:text-[#B9E4E8]"
                          >
                            {profileShowConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={profileSubmitting}
                        className="py-2.5 px-5 bg-gradient-to-r from-[#167D8D] to-[#126876] hover:from-[#071B2B] hover:to-[#167D8D] text-white font-black rounded-xl text-xs shadow-lg shadow-[#167D8D]/30 transition flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>{profileSubmitting ? 'Updating Password...' : 'Save New Password & Secure Account'}</span>
                      </button>
                    </div>
                  </form>
                </div>

              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MODAL 1: CREATE REPAIR REFERRAL                                 */}
          {/* ============================================================== */}
          <SellerReferralModal
            isOpen={isReferralOpen}
            onClose={() => setIsReferralOpen(false)}
            onCreated={handleCreateReferral}
            onSubmit={handleCreateReferral}
            currentSeller={user}
            sellerUser={user}
            adminPhone={assignedAdmin?.phone || user?.adminPhone || ''}
          />


          {/* ============================================================== */}
          {/* MODAL 3: RESET DEFAULT PASSWORD POPUP (TRIGGERED ON LOGIN)     */}
          {/* ============================================================== */}
          <ResetDefaultPasswordModal
            isOpen={isResetPasswordOpen}
            onClose={() => setIsResetPasswordOpen(false)}
            onSuccess={() => {
              loadData();
            }}
          />

          {/* ============================================================== */}
          {/* MODAL 4: REQUEST UPI / BANK REFERRAL PAYOUT                     */}
          {/* ============================================================== */}
          <SellerPayoutRequestModal
            isOpen={isPayoutModalOpen}
            onClose={() => setIsPayoutModalOpen(false)}
            pendingBalance={pendingCommission}
            sellerUser={user}
            onSuccess={() => {
              loadData();
            }}
          />

          {/* Fullscreen Image Lightbox Modal */}
          <ImageLightboxModal
            isOpen={lightboxImages.length > 0}
            onClose={() => setLightboxImages([])}
            images={lightboxImages}
            title={lightboxTitle}
          />

        </main>
      </RoleGuard>
    </div>
  );
}
