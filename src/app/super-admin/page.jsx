'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import CommissionCalculator from '../../components/CommissionCalculator';
import SuperAdminOnboardSellerModal from '../../components/SuperAdminOnboardSellerModal';
import NotificationBell from '../../components/NotificationBell';
import RoleGuard from '../../components/RoleGuard';
import ThemeToggle from '../../components/ThemeToggle';
import { supabaseService } from '../../services/supabaseService';
import { useAuth } from '../../context/AuthContext';
import { formatWhatsAppPhone } from '../../utils/productImages';
import {
  ShieldCheck, Store, Users, Banknote, Clock, TrendingUp, Layers,
  Wrench, Plus, Search, RefreshCw, AlertCircle,
  IndianRupee, ChevronRight, Sparkles, Phone, Mail, CheckCircle2,
  Menu, X, LogOut, Home, ExternalLink, ArrowUpRight, BarChart3, Shield,
  Building2, UserCheck, UserX, ArrowRight, MessageSquare
} from 'lucide-react';

export default function SuperAdminPage() {
  const router = useRouter();
  const { user, logout } = useAuth();

  // Sidebar Mobile Drawer State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Active Navigation Tab
  // 'OVERVIEW' | 'COMMISSIONS' | 'SHOPS' | 'SELLERS' | 'REPAIRS' | 'CALCULATOR'
  const [activeTab, setActiveTab] = useState('OVERVIEW');

  // Real Supabase Data States
  const [commissions, setCommissions] = useState({ data: [], summary: {} });
  const [overview, setOverview] = useState({});
  const [shops, setShops] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [adminStatusFilter, setAdminStatusFilter] = useState('ALL');
  const [adminActionLoading, setAdminActionLoading] = useState(null);

  // Modals
  const [isOnboardSellerOpen, setIsOnboardSellerOpen] = useState(false);

  // Load platform-wide data
  const loadPlatformData = useCallback(async () => {
    try {
      setLoading(true);
      const [c, o, sh, se, j, adm] = await Promise.all([
        supabaseService.getCommissions(),
        supabaseService.getPlatformOverview(),
        supabaseService.getShops(),
        supabaseService.getAllSellers(),
        supabaseService.getRepairJobs(),
        supabaseService.getAllAdmins(),
      ]);

      setCommissions(c || { data: [], summary: {} });
      setOverview(o?.stats || {});
      setShops(sh || []);
      setSellers(se || []);
      setJobs(j || []);
      setAdmins(adm || []);
    } catch (err) {
      console.error('Failed to load Super Admin governance data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPlatformData();
  }, [loadPlatformData]);

  const handleSignOut = () => {
    logout('/');
  };

  // Super Admin Accept Admin
  const handleAcceptAdmin = async (adminId) => {
    try {
      setAdminActionLoading(adminId);
      await supabaseService.updateAdminStatus(adminId, 'ACTIVE');
      await loadPlatformData();
    } catch (err) {
      alert('Error accepting admin: ' + err.message);
    } finally {
      setAdminActionLoading(null);
    }
  };

  // Super Admin Reject Admin
  const handleRejectAdmin = async (adminId) => {
    if (!confirm('Are you sure you want to reject this Repair Shop Admin? They will be blocked from accessing workshop controls.')) return;
    try {
      setAdminActionLoading(adminId);
      await supabaseService.updateAdminStatus(adminId, 'REJECTED');
      await loadPlatformData();
    } catch (err) {
      alert('Error rejecting admin: ' + err.message);
    } finally {
      setAdminActionLoading(null);
    }
  };

  const handleSellerCreated = async (sellerData) => {
    const created = await supabaseService.onboardSeller(sellerData, user);
    await loadPlatformData();
    return created;
  };

  // Filtered commissions
  const filteredCommissions = (commissions.data || []).filter((c) => {
    const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      (c.ticket_id && c.ticket_id.toLowerCase().includes(q)) ||
      (c.shop_name && c.shop_name.toLowerCase().includes(q)) ||
      (c.seller_name && c.seller_name.toLowerCase().includes(q));
    return matchesStatus && matchesSearch;
  });

  // Filtered admins
  const pendingAdminsCount = admins.filter(a => a.status === 'PENDING').length;
  const filteredAdmins = admins.filter((a) => {
    const matchesStatus =
      adminStatusFilter === 'ALL' ||
      a.status === adminStatusFilter ||
      (adminStatusFilter === 'REJECTED' && a.status === 'SUSPENDED');
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      (a.name && a.name.toLowerCase().includes(q)) ||
      (a.email && a.email.toLowerCase().includes(q)) ||
      (a.phone && a.phone.includes(q)) ||
      (a.shopName && a.shopName.toLowerCase().includes(q));
    return matchesStatus && matchesSearch;
  });

  // Filtered shops
  const filteredShops = shops.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      !searchQuery ||
      (s.name && s.name.toLowerCase().includes(q)) ||
      (s.address && s.address.toLowerCase().includes(q)) ||
      (s.phone && s.phone.includes(q))
    );
  });

  // Filtered sellers
  const filteredSellers = sellers.filter((se) => {
    const q = searchQuery.toLowerCase();
    return (
      !searchQuery ||
      (se.name && se.name.toLowerCase().includes(q)) ||
      (se.email && se.email.toLowerCase().includes(q)) ||
      (se.phone && se.phone.includes(q))
    );
  });

  // Filtered jobs
  const filteredJobs = jobs.filter((j) => {
    const matchesStatus = statusFilter === 'ALL' || j.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      (j.ticket_id && j.ticket_id.toLowerCase().includes(q)) ||
      (j.customer_name && j.customer_name.toLowerCase().includes(q)) ||
      (j.device_model && j.device_model.toLowerCase().includes(q)) ||
      (j.seller_name && j.seller_name.toLowerCase().includes(q));
    return matchesStatus && matchesSearch;
  });

  // Navigation Items with counters
  const navItems = [
    {
      id: 'OVERVIEW',
      label: 'Executive Overview',
      icon: BarChart3,
      count: 'Macro KPIs',
      countClass: 'bg-[#071B2B]/15 dark:bg-[#B9E4E8]/20 text-[#071B2B] dark:text-[#B9E4E8]',
    },
    {
      id: 'COMMISSIONS',
      label: '2% Commission Ledger',
      icon: IndianRupee,
      count: commissions.data?.length || 0,
      countClass: 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8]',
    },
    {
      id: 'ADMINS',
      label: 'Workshop Admins',
      icon: Building2,
      count: pendingAdminsCount > 0 ? `${pendingAdminsCount} Pending` : admins.length,
      countClass: pendingAdminsCount > 0 ? 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] animate-pulse font-bold' : 'bg-[#071B2B]/15 dark:bg-[#B9E4E8]/20 text-[#071B2B] dark:text-[#B9E4E8]',
    },
    {
      id: 'SHOPS',
      label: 'Repair Shop Centers',
      icon: Store,
      count: shops.length || overview.totalShops || 0,
      countClass: 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8]',
    },
    {
      id: 'SELLERS',
      label: 'Accessory Sellers',
      icon: Users,
      count: sellers.length || overview.totalSellers || 0,
      countClass: 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8]',
    },
    {
      id: 'REPAIRS',
      label: 'Cross-Shop Repair Queue',
      icon: Wrench,
      count: jobs.length || 0,
      countClass: 'bg-[#B9E4E8]/45 dark:bg-[#0d2a42] text-[#071B2B]/70 dark:text-[#B9E4E8]/75',
    },
    {
      id: 'CALCULATOR',
      label: '2% Rate Simulator',
      icon: Layers,
      count: 'Tool',
      countClass: 'bg-[#B9E4E8]/45 dark:bg-[#0d2a42] text-[#071B2B]/70 dark:text-[#B9E4E8]/75',
    },
  ];

  return (
    <RoleGuard allowedRoles={['SUPER_ADMIN']}>
      <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B] dark:text-[#EEEEEE] flex font-sans selection:bg-[#167D8D] selection:text-white transition-colors duration-200">

        {/* MOBILE SIDEBAR BACKDROP */}
        {isSidebarOpen && (
          <div
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-[#071B2B]/60 dark:bg-black/75 backdrop-blur-sm lg:hidden transition-opacity"
          />
        )}

        {/* ============================================================== */}
        {/* SIDEBAR NAVIGATION (MATCHES ADMIN & SELLER WORKSPACE SHELL)   */}
        {/* ============================================================== */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-[#0b2438] border-r border-[#167D8D]/20 dark:border-[#167D8D]/30 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
            }`}
        >
          <div className="flex flex-col flex-1 overflow-y-auto">

            {/* Sidebar Brand Header */}
            <div className="p-5 border-b border-[#167D8D]/20 dark:border-[#167D8D]/25 flex items-center justify-between">
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#071B2B] via-[#167D8D] to-[#167D8D] flex items-center justify-center shadow-lg shadow-[#167D8D]/25 group-hover:scale-105 transition">
                  <ShieldCheck className="w-5 h-5 text-white font-black" />
                </div>
                <div>
                  <div className="font-black text-sm tracking-tight text-[#071B2B] dark:text-white group-hover:text-[#167D8D] dark:group-hover:text-[#B9E4E8] transition">
                    SmartFix Hub
                  </div>
                  <div className="text-[10px] text-[#167D8D] dark:text-[#B9E4E8] font-bold uppercase tracking-wider">
                    Super Admin Console
                  </div>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden text-[#071B2B]/60 hover:text-[#071B2B] dark:text-[#B9E4E8]/75 dark:hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Summary Card */}
            <div className="p-4 mx-3 my-4 rounded-2xl bg-[#B9E4E8]/30 dark:bg-[#0d2a42]/60 border border-[#167D8D]/25 dark:border-[#B9E4E8]/30 flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#071B2B] to-[#167D8D] flex items-center justify-center text-white font-black text-sm shadow-inner shrink-0">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'S'}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-[#071B2B] dark:text-white truncate">{user?.name || 'Master Super Admin'}</div>
                <div className="text-[10px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 truncate">{user?.email || 'superadmin@smartfix.com'}</div>
                <div className="mt-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#071B2B] dark:bg-[#B9E4E8] animate-pulse" />
                  <span className="text-[9px] font-black uppercase text-[#071B2B] dark:text-[#B9E4E8] tracking-wider">
                    Level 4 Root Authority
                  </span>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="px-3 space-y-1">
              <div className="px-3 py-1.5 text-[10px] font-bold text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">
                Governance Modules
              </div>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${isActive
                      ? 'bg-[#071B2B] text-white shadow-lg shadow-[#167D8D]/25'
                      : 'text-[#071B2B]/80 dark:text-[#EEEEEE]/85 hover:text-[#071B2B] dark:hover:text-white hover:bg-[#EEEEEE] dark:hover:bg-[#0d2a42]/70'
                      }`}
                  >
                    <div className="flex items-center space-x-3 truncate">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#071B2B]/60 dark:text-[#B9E4E8]/75'}`} />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.count !== undefined && (
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold shrink-0 ${isActive ? 'bg-white/20 text-white' : item.countClass
                        }`}>
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

          </div>

          {/* Sidebar Footer with Logout */}
          <div className="p-4 border-t border-[#167D8D]/20 dark:border-[#167D8D]/25 space-y-2">
            <Link
              href="/"
              className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-white hover:bg-[#EEEEEE] dark:hover:bg-[#0d2a42] transition"
            >
              <Home className="w-4 h-4" />
              <span>Public Marketplace</span>
              <ExternalLink className="w-3 h-3 ml-auto text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-700 dark:hover:text-rose-300 transition"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out of Vault</span>
            </button>
          </div>
        </aside>

        {/* ============================================================== */}
        {/* MAIN APPLICATION WORKSPACE CONTENT AREA                        */}
        {/* ============================================================== */}
        <div className="lg:pl-72 flex-1 flex flex-col min-w-0">

          {/* Top Header Bar */}
          <header className="sticky top-0 z-30 bg-white/85 dark:bg-[#071B2B]/85 backdrop-blur-xl border-b border-[#167D8D]/20 dark:border-[#167D8D]/25 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-sm dark:shadow-md">
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-[#EEEEEE] dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 text-[#071B2B]/70 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-white transition"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <div className="flex items-center space-x-2 text-[11px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75">
                  <span>Platform Governance</span>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-[#167D8D] dark:text-[#B9E4E8] font-bold uppercase tracking-wider">
                    {navItems.find((n) => n.id === activeTab)?.label}
                  </span>
                </div>
                <h1 className="text-base sm:text-lg font-black text-[#071B2B] dark:text-white leading-tight">
                  Master Platform Administration
                </h1>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <ThemeToggle />

              <NotificationBell />

              <button
                type="button"
                onClick={loadPlatformData}
                disabled={loading}
                className="p-2 sm:px-3 sm:py-2 rounded-xl bg-white hover:bg-[#EEEEEE] dark:bg-[#0b2438] dark:hover:bg-[#0d2a42] border border-[#167D8D]/20 dark:border-[#167D8D]/30 text-xs font-semibold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 hover:text-[#071B2B] dark:hover:text-white transition flex items-center space-x-2"
                title="Refresh Supabase Ledger"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#167D8D] dark:text-[#B9E4E8]' : ''}`} />
                <span className="hidden sm:inline">Refresh Data</span>
              </button>
              <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-[#B9E4E8]/30 dark:bg-[#0d2a42]/75 border border-[#167D8D]/25 dark:border-[#B9E4E8]/30 text-xs text-[#071B2B] dark:text-[#B9E4E8]">
                <Shield className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                <span className="font-mono text-[11px]">Audit Active</span>
              </div>
            </div>
          </header>

          {/* Workspace Body */}
          <main className="p-4 sm:p-8 space-y-6 flex-1 max-w-7xl w-full mx-auto">

            {/* Live Registration Alert Banner for Super Admin */}
            {pendingAdminsCount > 0 && (
              <div className="bg-gradient-to-r from-[#167D8D]/15 via-[#167D8D]/15 to-[#B9E4E8]/25 border border-[#167D8D]/50 dark:border-[#B9E4E8]/40 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl animate-in fade-in">
                <div className="flex items-center gap-3">
                  <span className="p-2.5 rounded-2xl bg-[#167D8D]/20 text-[#167D8D] dark:text-[#B9E4E8] border border-[#167D8D]/30 shrink-0">
                    <AlertCircle className="w-5 h-5 animate-pulse" />
                  </span>
                  <div>
                    <h4 className="font-extrabold text-[#071B2B] dark:text-white text-sm sm:text-base flex items-center gap-2 flex-wrap">
                      <span>{pendingAdminsCount} New Workshop Registration{pendingAdminsCount > 1 ? 's' : ''} Awaiting Review</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#167D8D]/20 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/30 uppercase tracking-wider">
                        Action Required
                      </span>
                    </h4>
                    <p className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-0.5">
                      New repair shop admin accounts have registered and require your verification before workshop access is activated.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('ADMINS')}
                  className="px-4 py-2.5 bg-gradient-to-r from-[#167D8D] via-[#167D8D] to-[#071B2B] hover:from-[#071B2B] hover:to-[#167D8D] text-[#EEEEEE] font-black rounded-xl text-xs shadow-lg transition flex items-center gap-1.5 shrink-0"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Review &amp; Approve ({pendingAdminsCount})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Macro KPI Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">

              {/* Card 1: Registered Shops */}
              <div className="bg-white dark:bg-[#0b2438]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 p-4 sm:p-5 rounded-3xl space-y-2 relative overflow-hidden shadow-sm dark:shadow-none">
                <div className="flex items-center justify-between text-[#071B2B]/70 dark:text-[#B9E4E8]/75 text-xs font-semibold">
                  <span>Partner Repair Hubs</span>
                  <Store className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#071B2B] dark:text-white">
                  {overview.totalShops || shops.length || 0}
                </div>
                <div className="text-[11px] text-[#071B2B]/60 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8]" />
                  <span>Verified repair centers</span>
                </div>
              </div>

              {/* Card 2: Registered Sellers */}
              <div className="bg-white dark:bg-[#0b2438]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 p-4 sm:p-5 rounded-3xl space-y-2 relative overflow-hidden shadow-sm dark:shadow-none">
                <div className="flex items-center justify-between text-[#071B2B]/70 dark:text-[#B9E4E8]/75 text-xs font-semibold">
                  <span>Accessory Partners</span>
                  <Users className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#167D8D] dark:text-[#B9E4E8]">
                  {overview.totalSellers || sellers.length || 0}
                </div>
                <div className="text-[11px] text-[#071B2B]/60 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#071B2B] dark:bg-[#B9E4E8]" />
                  <span>Affiliated accessory stores</span>
                </div>
              </div>

              {/* Card 3: Total Repair Volume */}
              <div className="bg-white dark:bg-[#0b2438]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 p-4 sm:p-5 rounded-3xl space-y-2 relative overflow-hidden shadow-sm dark:shadow-none">
                <div className="flex items-center justify-between text-[#071B2B]/70 dark:text-[#B9E4E8]/75 text-xs font-semibold">
                  <span>Gross Repair Volume</span>
                  <Banknote className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#167D8D] dark:text-[#B9E4E8]">
                  ₹{Number(overview.totalRepairVolume || 0).toLocaleString('en-IN')}
                </div>
                <div className="text-[11px] text-[#071B2B]/60">
                  {overview.completedRepairs || 0} completed repair jobs
                </div>
              </div>

              {/* Card 4: 2% Referral Commission Settled */}
              <div className="bg-white dark:bg-[#0b2438]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 p-4 sm:p-5 rounded-3xl space-y-2 relative overflow-hidden shadow-sm dark:shadow-none">
                <div className="flex items-center justify-between text-[#071B2B]/70 dark:text-[#B9E4E8]/75 text-xs font-semibold">
                  <span>2% Referral Settled</span>
                  <TrendingUp className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#167D8D] dark:text-[#B9E4E8]">
                  ₹{Number(overview.totalCommissionPaid || 0).toLocaleString('en-IN')}
                </div>
                <div className="text-[11px] text-[#071B2B]/60 flex items-center justify-between">
                  <span>Paid to sellers</span>
                  {Number(overview.totalCommissionPending || 0) > 0 && (
                    <span className="text-rose-600 dark:text-rose-400 font-bold">
                      ₹{Number(overview.totalCommissionPending || 0).toLocaleString('en-IN')} pending
                    </span>
                  )}
                </div>
              </div>

              {/* Card 5: SmartFix Platform Revenue (1% Tech Fee Vault) */}
              <div className="col-span-2 sm:col-span-1 bg-gradient-to-br from-[#B9E4E8]/30 to-[#B9E4E8]/35 dark:from-[#0b2438] dark:to-[#071B2B] border border-[#167D8D]/25 dark:border-[#B9E4E8]/40 p-4 sm:p-5 rounded-3xl space-y-2 relative overflow-hidden shadow-lg shadow-[#167D8D]/15">
                <div className="flex items-center justify-between text-[#071B2B] dark:text-[#B9E4E8] text-xs font-semibold">
                  <span>SmartFix 1% Vault</span>
                  <ShieldCheck className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#071B2B] dark:text-white">
                  ₹{Number(overview.totalPlatformRevenue || Math.round((overview.totalRepairVolume || 0) * 0.01)).toLocaleString('en-IN')}
                </div>
                <div className="text-[11px] text-[#071B2B]/80 dark:text-[#B9E4E8]/80 flex items-center gap-1 font-bold">
                  <Sparkles className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8]" />
                  <span>Platform Tech Revenue</span>
                </div>
              </div>

            </div>

            {/* Search & Filter Toolbar for Tabs */}
            {activeTab !== 'OVERVIEW' && activeTab !== 'CALCULATOR' && (
              <div className="bg-white dark:bg-[#0b2438]/85 border border-[#167D8D]/20 dark:border-[#167D8D]/25 p-3 sm:p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 absolute left-3.5 top-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by ticket, store, seller name, or phone..."
                    className="w-full pl-10 pr-4 py-2 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white placeholder-[#071B2B]/45 dark:placeholder-[#B9E4E8]/50 focus:outline-none focus:border-[#167D8D] transition font-medium"
                  />
                </div>

                {(activeTab === 'COMMISSIONS' || activeTab === 'REPAIRS') && (
                  <div className="flex items-center space-x-1 bg-[#EEEEEE] dark:bg-[#071B2B] p-1 rounded-xl border border-[#167D8D]/20 dark:border-[#167D8D]/30 text-xs w-full sm:w-auto">
                    {['ALL', 'PAID', 'PENDING'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`px-3 py-1.5 rounded-lg font-bold transition text-xs flex-1 sm:flex-none ${statusFilter === st
                          ? 'bg-[#071B2B] text-white shadow-md'
                          : 'text-[#071B2B]/70 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-white'
                          }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 1: EXECUTIVE OVERVIEW                                      */}
            {/* ============================================================== */}
            {activeTab === 'OVERVIEW' && (
              <div className="space-y-6">

                {/* Banner */}
                <div className="bg-gradient-to-r from-[#B9E4E8]/30 via-[#EEEEEE] to-white dark:from-[#0b2438] dark:via-[#0d2a42]/75 dark:to-[#0b2438] border border-[#167D8D]/25 dark:border-[#B9E4E8]/30 rounded-3xl p-6 sm:p-8 shadow-xl dark:shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#071B2B]/10 rounded-bl-full pointer-events-none" />
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071B2B]/15 dark:bg-[#B9E4E8]/20 text-[#071B2B] dark:text-[#B9E4E8] text-xs font-bold mb-3 border border-[#167D8D]/35 dark:border-[#B9E4E8]/30">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Platform Governance Active</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#071B2B] dark:text-white">
                    Master Platform Overview &amp; Ecosystem Ledger
                  </h2>
                  <p className="text-xs sm:text-sm text-[#071B2B]/70 dark:text-[#EEEEEE]/85 mt-1 max-w-2xl leading-relaxed">
                    Cross-entity audit trail supervising verified repair shop centers, affiliated accessory sellers, device diagnostic queues, and automated 2% referral commission payouts.
                  </p>
                </div>

                {/* Quick Shortcuts Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveTab('COMMISSIONS')}
                    className="p-5 rounded-2xl bg-white dark:bg-[#0b2438]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 hover:border-[#167D8D] dark:hover:border-[#B9E4E8]/55 transition text-left group shadow-sm dark:shadow-none"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <IndianRupee className="w-5 h-5 text-[#167D8D] dark:text-[#B9E4E8]" />
                      <ArrowUpRight className="w-4 h-4 text-[#071B2B]/45 dark:text-[#B9E4E8]/60 group-hover:text-[#167D8D] dark:group-hover:text-[#B9E4E8] transition" />
                    </div>
                    <div className="text-sm font-bold text-[#071B2B] dark:text-white">2% Commission Audit</div>
                    <div className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-1">Review referral records and pending payouts across all shops</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('SHOPS')}
                    className="p-5 rounded-2xl bg-white dark:bg-[#0b2438]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 hover:border-[#167D8D] dark:hover:border-[#B9E4E8]/55 transition text-left group shadow-sm dark:shadow-none"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Store className="w-5 h-5 text-[#167D8D] dark:text-[#B9E4E8]" />
                      <ArrowUpRight className="w-4 h-4 text-[#071B2B]/45 dark:text-[#B9E4E8]/60 group-hover:text-[#167D8D] dark:group-hover:text-[#B9E4E8] transition" />
                    </div>
                    <div className="text-sm font-bold text-[#071B2B] dark:text-white">Repair Shop Hubs</div>
                    <div className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-1">Audit verified repair centers, locations, and owner accounts</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('SELLERS')}
                    className="p-5 rounded-2xl bg-white dark:bg-[#0b2438]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 hover:border-[#167D8D] dark:hover:border-[#B9E4E8]/55 transition text-left group shadow-sm dark:shadow-none"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Users className="w-5 h-5 text-[#167D8D] dark:text-[#B9E4E8]" />
                      <ArrowUpRight className="w-4 h-4 text-[#071B2B]/45 dark:text-[#B9E4E8]/60 group-hover:text-[#167D8D] dark:group-hover:text-[#B9E4E8] transition" />
                    </div>
                    <div className="text-sm font-bold text-[#071B2B] dark:text-white">Accessory Sellers</div>
                    <div className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-1">Manage affiliated accessory store partners and referral status</div>
                  </button>
                </div>

                {/* Recent Commission Entries Preview */}
                <div className="bg-white dark:bg-[#0b2438]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm dark:shadow-none">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-[#071B2B] dark:text-white">Recent 2% Referral Commission Entries</h3>
                      <p className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75">Live feed of referred walk-ins converted to repair revenue</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('COMMISSIONS')}
                      className="text-xs text-[#167D8D] dark:text-[#B9E4E8] hover:text-[#167D8D] dark:hover:text-[#EEEEEE] font-bold inline-flex items-center gap-1"
                    >
                      <span>View Full Ledger</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {loading ? (
                    <div className="py-12 text-center text-xs text-[#071B2B]/60">Loading ledger records...</div>
                  ) : commissions.data?.length === 0 ? (
                    <div className="py-8 text-center text-xs text-[#071B2B]/60">No commission records yet.</div>
                  ) : (
                    <div className="divide-y divide-[#167D8D]/15 dark:divide-[#167D8D]/25">
                      {commissions.data.slice(0, 5).map((c) => (
                        <div key={c.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div>
                            <span className="font-mono font-bold text-[#167D8D] dark:text-[#B9E4E8] mr-2">{c.ticket_id}</span>
                            <span className="text-[#071B2B] dark:text-[#EEEEEE]/85 font-medium">{c.shop_name || 'Repair Partner'}</span>
                            <span className="text-[#071B2B]/45 dark:text-[#B9E4E8]/60 mx-1.5">&bull;</span>
                            <span className="text-[#071B2B]/70 dark:text-[#B9E4E8]/75">{c.seller_name || 'Seller Partner'}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-bold text-[#071B2B] dark:text-white">Bill: ₹{c.final_repair_amount}</span>
                            <span className="font-black text-[#167D8D] dark:text-[#B9E4E8]">2%: ₹{c.commission_amount}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${c.status === 'PAID' ? 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/30' : 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/30'
                              }`}>
                              {c.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 2: 2% COMMISSION LEDGER (MASTER AUDIT)                     */}
            {/* ============================================================== */}
            {activeTab === 'COMMISSIONS' && (
              <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl overflow-hidden shadow-xl dark:shadow-2xl">
                <div className="px-6 py-4 border-b border-[#167D8D]/20 dark:border-[#167D8D]/30 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-extrabold text-[#071B2B] dark:text-white">Platform-wide 2% Referral Commission Audit Trail</h2>
                    <p className="text-[11px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-0.5">Immutable audit ledger tracking referral earnings and settlements across all shops</p>
                  </div>
                  <span className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 font-semibold">{filteredCommissions.length} records</span>
                </div>

                {loading ? (
                  <div className="p-16 text-center text-[#071B2B]/60 dark:text-[#B9E4E8]/75 text-xs flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-[3px] border-[#167D8D] border-t-transparent rounded-full animate-spin" />
                    <span>Loading audit ledger from Supabase...</span>
                  </div>
                ) : filteredCommissions.length === 0 ? (
                  <div className="p-16 text-center text-[#071B2B]/60 dark:text-[#B9E4E8]/75 text-xs space-y-3">
                    <Clock className="w-10 h-10 mx-auto text-[#071B2B]/45 dark:text-[#B9E4E8]/45" />
                    <p className="font-extrabold text-base text-[#071B2B]/80 dark:text-[#EEEEEE]/85">No commission records match filter</p>
                    <p className="text-xs text-[#071B2B]/60 max-w-md mx-auto">
                      Referral commission logs will appear here as repair centers complete jobs referred by accessory partners.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 uppercase font-semibold border-b border-[#167D8D]/20 dark:border-[#167D8D]/30">
                        <tr>
                          <th className="py-3 px-4">Ticket</th>
                          <th className="py-3 px-4">Repair Shop Hub</th>
                          <th className="py-3 px-4">Accessory Seller Partner</th>
                          <th className="py-3 px-4">Bill Amount</th>
                          <th className="py-3 px-4 text-[#167D8D] dark:text-[#B9E4E8] font-bold">Seller 2%</th>
                          <th className="py-3 px-4 text-[#167D8D] dark:text-[#B9E4E8] font-bold">Super Admin 1%</th>
                          <th className="py-3 px-4 text-[#167D8D] dark:text-[#B9E4E8] font-bold">Admin Net</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4">Payment Ref</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#167D8D]/15 dark:divide-[#167D8D]/25 font-medium">
                        {filteredCommissions.map((c) => {
                          const bill = Number(c.final_repair_amount || 0);
                          const sellerFee = Number(c.commission_amount || 0);
                          const superAdminFee = Math.round(bill * 0.01);
                          const adminNet = bill - sellerFee - superAdminFee;
                          return (
                            <tr key={c.id} className="hover:bg-[#EEEEEE]/80 dark:hover:bg-[#0d2a42]/50 transition">
                              <td className="py-3.5 px-4 font-mono font-bold text-[#167D8D] dark:text-[#B9E4E8]">{c.ticket_id}</td>
                              <td className="py-3.5 px-4 text-[#071B2B] dark:text-[#EEEEEE]">{c.shop_name || 'Repair Partner'}</td>
                              <td className="py-3.5 px-4 text-[#071B2B] dark:text-[#EEEEEE]">{c.seller_name || 'Seller Partner'}</td>
                              <td className="py-3.5 px-4 font-bold text-[#071B2B] dark:text-white">₹{bill.toLocaleString('en-IN')}</td>
                              <td className="py-3.5 px-4 font-black text-[#167D8D] dark:text-[#B9E4E8]">₹{sellerFee.toLocaleString('en-IN')}</td>
                              <td className="py-3.5 px-4 font-black text-[#167D8D] dark:text-[#B9E4E8]">₹{superAdminFee.toLocaleString('en-IN')}</td>
                              <td className="py-3.5 px-4 font-black text-[#167D8D] dark:text-[#B9E4E8]">₹{adminNet.toLocaleString('en-IN')}</td>
                              <td className="py-3.5 px-4">
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${c.status === 'PAID' ? 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/30' : 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/30'
                                  }`}>
                                  {c.status}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-[#071B2B]/70 dark:text-[#B9E4E8]/75 font-mono text-[11px]">
                                {c.payment_reference || '—'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB: WORKSHOP ADMINS GOVERNANCE (ACCEPT / REJECT)              */}
            {/* ============================================================== */}
            {activeTab === 'ADMINS' && (
              <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl overflow-hidden shadow-xl dark:shadow-2xl space-y-0">
                <div className="px-6 py-5 border-b border-[#167D8D]/20 dark:border-[#167D8D]/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h2 className="text-sm sm:text-base font-extrabold text-[#071B2B] dark:text-white">Repair Shop Admin Applications &amp; Governance</h2>
                      {pendingAdminsCount > 0 && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/30 animate-pulse">
                          {pendingAdminsCount} Awaiting Review
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-1">
                      Review, accept, or reject workshop owner registrations. Accepted admins gain workshop control; rejected admins are blocked.
                    </p>
                  </div>

                  {/* Status Filter Buttons */}
                  <div className="flex items-center gap-1.5 bg-[#EEEEEE] dark:bg-[#071B2B] p-1.5 rounded-2xl border border-[#167D8D]/20 dark:border-[#167D8D]/30 self-start md:self-auto">
                    {['ALL', 'PENDING', 'ACTIVE', 'REJECTED'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setAdminStatusFilter(st)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${adminStatusFilter === st
                          ? 'bg-[#071B2B] text-white shadow-md'
                          : 'text-[#071B2B]/70 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-white'
                          }`}
                      >
                        <span>{st === 'ALL' ? 'All Admins' : st}</span>
                        {st === 'PENDING' && pendingAdminsCount > 0 && (
                          <span className="w-2 h-2 rounded-full bg-[#167D8D] animate-pulse" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {loading ? (
                  <div className="p-16 text-center text-[#071B2B]/60 dark:text-[#B9E4E8]/75 text-xs flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-[3px] border-[#167D8D] border-t-transparent rounded-full animate-spin" />
                    <span>Loading registered admins...</span>
                  </div>
                ) : filteredAdmins.length === 0 ? (
                  <div className="p-16 text-center text-[#071B2B]/60 dark:text-[#B9E4E8]/75 text-xs space-y-3">
                    <Building2 className="w-10 h-10 mx-auto text-[#071B2B]/45 dark:text-[#B9E4E8]/45" />
                    <p className="font-extrabold text-base text-[#071B2B]/80 dark:text-[#EEEEEE]/85">No admins match this filter</p>
                    <p className="text-xs text-[#071B2B]/60 max-w-md mx-auto">
                      {adminStatusFilter === 'PENDING'
                        ? 'There are currently no pending repair shop admin applications awaiting approval.'
                        : 'Registered workshop owners will appear here for governance review.'}
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 uppercase font-semibold border-b border-[#167D8D]/20 dark:border-[#167D8D]/30">
                        <tr>
                          <th className="py-3 px-4">Admin Name &amp; Phone</th>
                          <th className="py-3 px-4">Login Email</th>
                          <th className="py-3 px-4">Repair Workshop / Hub</th>
                          <th className="py-3 px-4">Admin Volume &amp; Net Income</th>
                          <th className="py-3 px-4 text-[#167D8D] dark:text-[#B9E4E8] font-bold">Super Admin 1% Cut</th>
                          <th className="py-3 px-4">Approval Status</th>
                          <th className="py-3 px-4 text-right">Governance Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#167D8D]/15 dark:divide-[#167D8D]/25 font-medium">
                        {filteredAdmins.map((adm) => {
                          const isActioning = adminActionLoading === adm.id;
                          return (
                            <tr key={adm.id} className="hover:bg-[#EEEEEE]/80 dark:hover:bg-[#0d2a42]/50 transition">
                              <td className="py-3.5 px-4">
                                <div className="font-bold text-[#071B2B] dark:text-white text-sm">{adm.name}</div>
                                <div className="text-[11px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 font-mono flex items-center gap-1 mt-0.5">
                                  <Phone className="w-3 h-3 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
                                  <span>{adm.phone || 'No phone'}</span>
                                </div>
                              </td>

                              <td className="py-3.5 px-4 font-mono text-[#071B2B]/80 dark:text-[#EEEEEE]/85">
                                <div className="flex items-center gap-1.5">
                                  <Mail className="w-3.5 h-3.5 text-[#071B2B]/45 dark:text-[#B9E4E8]/60" />
                                  <span>{adm.email}</span>
                                </div>
                              </td>

                              <td className="py-3.5 px-4">
                                <div className="font-semibold text-[#071B2B] dark:text-white flex items-center gap-1.5">
                                  <Store className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8] shrink-0" />
                                  <span>{adm.shopName || 'Workshop'}</span>
                                </div>
                                <div className="text-[10px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75 mt-0.5">
                                  {adm.shopAddress || 'Local Address'}
                                </div>
                              </td>

                              <td className="py-3.5 px-4">
                                <div className="font-bold text-[#071B2B] dark:text-white text-xs">
                                  ₹{Number(adm.totalVolume || 0).toLocaleString('en-IN')} Gross
                                </div>
                                <div className="text-[10px] text-[#167D8D] dark:text-[#B9E4E8] font-semibold mt-0.5">
                                  ₹{Number(adm.adminNetIncome || 0).toLocaleString('en-IN')} Net ({adm.completedJobs || 0} repairs)
                                </div>
                              </td>

                              <td className="py-3.5 px-4 font-mono">
                                <div className="font-black text-[#071B2B] dark:text-[#B9E4E8] text-xs">
                                  ₹{Number(adm.superAdminCommission || 0).toLocaleString('en-IN')}
                                </div>
                                <div className="text-[10px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75">1% of volume</div>
                              </td>

                              <td className="py-3.5 px-4">
                                {adm.status === 'ACTIVE' && (
                                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/30 inline-flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8]" />
                                    <span>APPROVED / ACTIVE</span>
                                  </span>
                                )}
                                {adm.status === 'PENDING' && (
                                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/40 inline-flex items-center gap-1 animate-pulse">
                                    <Clock className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8]" />
                                    <span>PENDING APPROVAL</span>
                                  </span>
                                )}
                                {(adm.status === 'REJECTED' || adm.status === 'SUSPENDED') && (
                                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-500/15 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/30 inline-flex items-center gap-1">
                                    <AlertCircle className="w-3 h-3 text-rose-600 dark:text-rose-400" />
                                    <span>REJECTED</span>
                                  </span>
                                )}
                              </td>

                              <td className="py-3.5 px-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  {adm.phone && (
                                    <a
                                      href={`https://wa.me/${formatWhatsAppPhone(adm.phone)}?text=${encodeURIComponent(
                                        `Hello ${adm.name}! SmartFix Platform Governance: We received your workshop registration for "${adm.shopName}". Let us know if you have any questions during verification.`
                                      )}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-2.5 py-1.5 rounded-xl bg-[#EEEEEE] hover:bg-[#B9E4E8]/50 dark:bg-[#0d2a42] dark:hover:bg-[#167D8D]/30 text-[#071B2B] dark:text-[#B9E4E8] font-bold text-xs border border-[#167D8D]/20 dark:border-[#167D8D]/30 transition flex items-center gap-1 shadow-sm"
                                      title="Chat with Workshop Owner on WhatsApp"
                                    >
                                      <MessageSquare className="w-3.5 h-3.5" />
                                      <span className="hidden sm:inline">WhatsApp</span>
                                    </a>
                                  )}

                                  {adm.status !== 'ACTIVE' && (
                                    <button
                                      type="button"
                                      disabled={isActioning}
                                      onClick={() => handleAcceptAdmin(adm.id)}
                                      className="px-3 py-1.5 rounded-xl bg-[#167D8D] hover:bg-[#126876] text-white font-bold text-xs shadow-md shadow-[#071B2B]/25 dark:shadow-[#167D8D]/25 transition flex items-center gap-1.5 disabled:opacity-50"
                                      title="Accept and grant workshop admin privileges"
                                    >
                                      <UserCheck className="w-3.5 h-3.5" />
                                      <span>{isActioning ? 'Updating...' : 'Accept Admin'}</span>
                                    </button>
                                  )}

                                  {adm.status !== 'REJECTED' && adm.status !== 'SUSPENDED' && (
                                    <button
                                      type="button"
                                      disabled={isActioning}
                                      onClick={() => handleRejectAdmin(adm.id)}
                                      className="px-3 py-1.5 rounded-xl bg-rose-600/90 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-900/20 dark:shadow-rose-900/30 transition flex items-center gap-1.5 disabled:opacity-50"
                                      title="Reject and block access to workshop controls"
                                    >
                                      <UserX className="w-3.5 h-3.5" />
                                      <span>{isActioning ? 'Updating...' : 'Reject Admin'}</span>
                                    </button>
                                  )}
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
            )}

            {/* ============================================================== */}
            {/* TAB 3: REPAIR SHOP CENTERS                                     */}
            {/* ============================================================== */}
            {activeTab === 'SHOPS' && (
              <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl overflow-hidden shadow-xl dark:shadow-2xl">
                <div className="px-6 py-4 border-b border-[#167D8D]/20 dark:border-[#167D8D]/30 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-extrabold text-[#071B2B] dark:text-white">Registered Repair Shop Hubs</h2>
                    <p className="text-[11px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-0.5">Directory of all verified repair center hubs on SmartFix</p>
                  </div>
                  <span className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 font-semibold">{filteredShops.length} stores</span>
                </div>

                {loading ? (
                  <div className="p-16 text-center text-[#071B2B]/60 dark:text-[#B9E4E8]/75 text-xs flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-[3px] border-[#167D8D] border-t-transparent rounded-full animate-spin" />
                    <span>Loading repair shops from Supabase...</span>
                  </div>
                ) : filteredShops.length === 0 ? (
                  <div className="p-16 text-center text-[#071B2B]/60 dark:text-[#B9E4E8]/75 text-xs space-y-3">
                    <Store className="w-10 h-10 mx-auto text-[#071B2B]/45 dark:text-[#B9E4E8]/45" />
                    <p className="font-extrabold text-base text-[#071B2B]/80 dark:text-[#EEEEEE]/85">No repair shop records found</p>
                    <p className="text-xs text-[#071B2B]/60">Registered shops will display here automatically.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 uppercase font-semibold border-b border-[#167D8D]/20 dark:border-[#167D8D]/30">
                        <tr>
                          <th className="py-3 px-4">Shop Name</th>
                          <th className="py-3 px-4">Address / Area</th>
                          <th className="py-3 px-4">Contact Phone</th>
                          <th className="py-3 px-4">Verification</th>
                          <th className="py-3 px-4">Owner ID</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#167D8D]/15 dark:divide-[#167D8D]/25 font-medium">
                        {filteredShops.map((s) => (
                          <tr key={s.id} className="hover:bg-[#EEEEEE]/80 dark:hover:bg-[#0d2a42]/50 transition">
                            <td className="py-3.5 px-4 font-bold text-[#071B2B] dark:text-white flex items-center gap-2">
                              <Store className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8] shrink-0" />
                              <span>{s.name}</span>
                            </td>
                            <td className="py-3.5 px-4 text-[#071B2B]/80 dark:text-[#EEEEEE]/85">{s.address || 'Local Hub'}</td>
                            <td className="py-3.5 px-4 text-[#071B2B]/80 dark:text-[#EEEEEE]/85 font-mono">{s.phone || '—'}</td>
                            <td className="py-3.5 px-4">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/30">
                                {s.is_verified ? 'VERIFIED' : 'ACTIVE'}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-[#071B2B]/60 font-mono text-[10px]">
                              {s.owner_id ? s.owner_id.slice(0, 10) + '...' : 'System'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 4: ACCESSORY SELLERS                                       */}
            {/* ============================================================== */}
            {activeTab === 'SELLERS' && (
              <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl overflow-hidden shadow-xl dark:shadow-2xl">
                <div className="px-6 py-4 border-b border-[#167D8D]/20 dark:border-[#167D8D]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-extrabold text-[#071B2B] dark:text-white">Affiliated Accessory Seller Partners</h2>
                    <p className="text-[11px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-0.5">Directory of registered accessory merchants partnering with repair shops for 2% referral revenue</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 font-semibold hidden md:inline">{filteredSellers.length} sellers</span>
                    <button
                      type="button"
                      onClick={() => setIsOnboardSellerOpen(true)}
                      className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#071B2B] to-[#167D8D] hover:from-[#167D8D] hover:to-[#167D8D] text-white font-black text-xs shadow-lg shadow-[#167D8D]/25 transition flex items-center gap-1.5 shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Onboard Seller Under Admin</span>
                    </button>
                  </div>
                </div>

                {loading ? (
                  <div className="p-16 text-center text-[#071B2B]/60 dark:text-[#B9E4E8]/75 text-xs flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-[3px] border-[#167D8D] border-t-transparent rounded-full animate-spin" />
                    <span>Loading sellers from Supabase...</span>
                  </div>
                ) : filteredSellers.length === 0 ? (
                  <div className="p-16 text-center text-[#071B2B]/60 dark:text-[#B9E4E8]/75 text-xs space-y-4">
                    <Users className="w-10 h-10 mx-auto text-[#071B2B]/45 dark:text-[#B9E4E8]/45" />
                    <div>
                      <p className="font-extrabold text-base text-[#071B2B]/80 dark:text-[#EEEEEE]/85">No accessory sellers registered yet</p>
                      <p className="text-xs text-[#071B2B]/60 mt-1 max-w-md mx-auto">
                        You can onboard an accessory merchant and assign them directly to any registered Repair Shop Admin.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsOnboardSellerOpen(true)}
                      className="px-4 py-2 rounded-xl bg-[#071B2B] hover:bg-[#167D8D] text-white text-xs font-bold transition inline-flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Onboard First Seller</span>
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 uppercase font-semibold border-b border-[#167D8D]/20 dark:border-[#167D8D]/30">
                        <tr>
                          <th className="py-3 px-4">Seller &amp; Store Name</th>
                          <th className="py-3 px-4">Email</th>
                          <th className="py-3 px-4">Contact Phone</th>
                          <th className="py-3 px-4">Assigned Repair Hub &amp; Admin</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Verification</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#167D8D]/15 dark:divide-[#167D8D]/25 font-medium">
                        {filteredSellers.map((se) => (
                          <tr key={se.id} className="hover:bg-[#EEEEEE]/80 dark:hover:bg-[#0d2a42]/50 transition">
                            <td className="py-3.5 px-4 font-bold text-[#071B2B] dark:text-white">
                              <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8] shrink-0" />
                                <span>{se.name}</span>
                              </div>
                              {se.shopName && (
                                <div className="text-[10px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75 font-normal pl-6">{se.shopName}</div>
                              )}
                            </td>
                            <td className="py-3.5 px-4 text-[#071B2B]/80 dark:text-[#EEEEEE]/85 font-mono text-[11px]">{se.email}</td>
                            <td className="py-3.5 px-4 text-[#071B2B]/80 dark:text-[#EEEEEE]/85 font-mono">{se.phone || '—'}</td>
                            <td className="py-3.5 px-4">
                              <div className="text-[#071B2B] dark:text-white font-semibold text-xs">{se.shop_name || 'Repair Partner Hub'}</div>
                              {se.assignedAdminName && (
                                <div className="text-[10px] text-[#167D8D] dark:text-[#B9E4E8] font-mono">Admin: {se.assignedAdminName}</div>
                              )}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/30">
                                ACTIVE
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#167D8D]/10 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/20 inline-flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#167D8D] dark:bg-[#B9E4E8]"></span>
                                <span>Active Partner</span>
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 5: CROSS-SHOP REPAIR QUEUE                                */}
            {/* ============================================================== */}
            {activeTab === 'REPAIRS' && (
              <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl overflow-hidden shadow-xl dark:shadow-2xl">
                <div className="px-6 py-4 border-b border-[#167D8D]/20 dark:border-[#167D8D]/30 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-extrabold text-[#071B2B] dark:text-white">Cross-Shop Diagnostic &amp; Repair Queue</h2>
                    <p className="text-[11px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-0.5">Real-time status of device repair tickets across all partner shops</p>
                  </div>
                  <span className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 font-semibold">{filteredJobs.length} tickets</span>
                </div>

                {loading ? (
                  <div className="p-16 text-center text-[#071B2B]/60 dark:text-[#B9E4E8]/75 text-xs flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-[3px] border-[#167D8D] border-t-transparent rounded-full animate-spin" />
                    <span>Loading repair tickets from Supabase...</span>
                  </div>
                ) : filteredJobs.length === 0 ? (
                  <div className="p-16 text-center text-[#071B2B]/60 dark:text-[#B9E4E8]/75 text-xs space-y-3">
                    <Wrench className="w-10 h-10 mx-auto text-[#071B2B]/45 dark:text-[#B9E4E8]/45" />
                    <p className="font-extrabold text-base text-[#071B2B]/80 dark:text-[#EEEEEE]/85">No repair tickets found</p>
                    <p className="text-xs text-[#071B2B]/60">All repair tickets created across the platform will display here.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 uppercase font-semibold border-b border-[#167D8D]/20 dark:border-[#167D8D]/30">
                        <tr>
                          <th className="py-3 px-4">Ticket</th>
                          <th className="py-3 px-4">Device</th>
                          <th className="py-3 px-4">Customer</th>
                          <th className="py-3 px-4">Referred By</th>
                          <th className="py-3 px-4">Estimated</th>
                          <th className="py-3 px-4">Final Bill</th>
                          <th className="py-3 px-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#167D8D]/15 dark:divide-[#167D8D]/25 font-medium">
                        {filteredJobs.map((j) => (
                          <tr key={j.id} className="hover:bg-[#EEEEEE]/80 dark:hover:bg-[#0d2a42]/50 transition">
                            <td className="py-3.5 px-4 font-mono font-bold text-[#167D8D] dark:text-[#B9E4E8]">{j.ticket_id}</td>
                            <td className="py-3.5 px-4 text-[#071B2B] dark:text-white font-bold">
                              <div>{j.device_brand} {j.device_model}</div>
                              <div className="text-[10px] text-[#071B2B]/60 dark:text-[#B9E4E8]/75 font-normal truncate max-w-xs">{j.problem_description}</div>
                            </td>
                            <td className="py-3.5 px-4 text-[#071B2B]/80 dark:text-[#EEEEEE]/85">
                              <div>{j.customer_name}</div>
                              <div className="text-[10px] text-[#071B2B]/60 font-mono">{j.customer_phone}</div>
                            </td>
                            <td className="py-3.5 px-4 text-[#071B2B]/80 dark:text-[#EEEEEE]/85">
                              {j.seller_name || 'Direct Hub Walk-In'}
                            </td>
                            <td className="py-3.5 px-4 text-[#071B2B]/80 dark:text-[#EEEEEE]/85">₹{j.estimated_cost || 0}</td>
                            <td className="py-3.5 px-4 font-bold text-[#167D8D] dark:text-[#B9E4E8]">
                              {j.final_amount ? `₹${j.final_amount}` : '—'}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${j.status === 'COMPLETED'
                                ? 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/30'
                                : j.status === 'IN_PROGRESS'
                                  ? 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/30'
                                  : 'bg-[#167D8D]/15 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/30'
                                }`}>
                                {j.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 6: 2% COMMISSION RATE SIMULATOR TOOL                       */}
            {/* ============================================================== */}
            {activeTab === 'CALCULATOR' && (
              <div className="space-y-4">
                <CommissionCalculator initialAmount={3500} />
              </div>
            )}

          </main>
        </div>

        {/* Modal: Super Admin Onboard Seller Under Admin */}
        <SuperAdminOnboardSellerModal
          isOpen={isOnboardSellerOpen}
          onClose={() => setIsOnboardSellerOpen(false)}
          onSellerCreated={handleSellerCreated}
          superAdminUser={user}
        />

      </div>
    </RoleGuard>
  );
}
