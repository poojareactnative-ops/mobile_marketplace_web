'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  Wrench, ShieldCheck, Store, User, Database, LogOut,
  LogIn, UserPlus, ChevronDown, ShoppingBag, LayoutDashboard,
  Search, Sparkles, MapPin, Compass, KeyRound, Menu, X,
  Sun, Moon, Monitor, MessageSquareQuote, AlertTriangle, Megaphone,
  Clock, ArrowRight, Bell
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import ComingSoonModal, { COMING_SOON_FEATURES } from './ComingSoonModal';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, role, logout, isAuthenticated } = useAuth();
  const { resolvedTheme } = useTheme();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showComingSoonMenu, setShowComingSoonMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Coming Soon & Remind Me Feature State
  const [comingSoonFeature, setComingSoonFeature] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowUserMenu(false);
        setShowComingSoonMenu(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSignOut = () => {
    setShowUserMenu(false);
    setMobileMenuOpen(false);
    logout('/');
  };

  const getRoleBadge = (r) => {
    switch (r) {
      case 'ADMIN':
        return { label: 'Repair Admin', class: 'bg-[#167D8D]/15 text-[#167D8D] dark:text-[#B9E4E8] border-[#167D8D]/30' };
      case 'SELLER':
        return { label: 'Accessory Partner', class: 'bg-[#B9E4E8]/45 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/30' };
      case 'SUPER_ADMIN':
        return { label: 'Super Admin', class: 'bg-[#071B2B]/10 dark:bg-[#B9E4E8]/15 text-[#071B2B] dark:text-[#EEEEEE] border-[#071B2B]/25 dark:border-[#B9E4E8]/30' };
      default:
        return { label: 'Customer', class: 'bg-[#167D8D]/10 text-[#167D8D] dark:text-[#B9E4E8] border-[#167D8D]/25' };
    }
  };

  const roleInfo = getRoleBadge(role);
  const dashboardUrl = role === 'ADMIN' ? '/admin' : (role === 'SELLER' ? '/seller' : (role === 'SUPER_ADMIN' ? '/super-admin' : '/dashboard'));
  const dashboardLabel = role === 'ADMIN' ? 'Admin Hub' : (role === 'SELLER' ? 'Seller Workbench' : (role === 'SUPER_ADMIN' ? 'Super Admin Audit' : 'My Workbench'));

  const isComingSoonActive = pathname === '/common-faults' || pathname === '/experience-share';

  const navLinks = [
    { href: '/', label: 'Home', icon: null },
    { href: '/track', label: 'Track Repair', icon: Search },
    { href: '/aboutme', label: 'About', icon: User },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#EEEEEE]/90 dark:bg-[#071B2B]/90 backdrop-blur-xl border-b border-[#071B2B]/10 dark:border-[#167D8D]/25 text-[#071B2B] dark:text-[#EEEEEE] shadow-sm dark:shadow-2xl transition-colors duration-200">

      {/* Main Nav Header */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo & Brand */}
          <Link href="/" className="flex items-center space-x-2.5 sm:space-x-3 group shrink-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-[#071B2B] via-[#167D8D] to-[#167D8D] flex items-center justify-center text-[#EEEEEE] font-black shadow-lg shadow-[#167D8D]/25 group-hover:scale-105 transition">
              <Wrench className="w-4 h-4 text-[#EEEEEE] font-black" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-black text-base sm:text-lg tracking-tight text-[#071B2B] dark:text-[#EEEEEE] group-hover:text-[#167D8D] dark:group-hover:text-[#B9E4E8] transition">
                SmartFix<span className="text-[#167D8D] dark:text-[#B9E4E8]">Hub</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 text-xs font-semibold text-[#071B2B]/75 dark:text-[#B9E4E8]/80">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href === '/aboutme' && pathname === '/about');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-xl transition flex items-center gap-1.5 ${isActive
                    ? 'bg-white dark:bg-[#0b2438] text-[#167D8D] dark:text-[#B9E4E8] font-bold border border-[#B9E4E8] dark:border-[#167D8D]/40 shadow-sm'
                    : 'hover:text-[#071B2B] dark:hover:text-[#EEEEEE] hover:bg-white/70 dark:hover:bg-[#0b2438]/70'
                    }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {/* Coming Soon Tab with Quick Module Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowUserMenu(false);
                  setShowComingSoonMenu((prev) => !prev);
                }}
                aria-expanded={showComingSoonMenu}
                className={`px-3 py-2 rounded-xl transition flex items-center gap-1.5 ${
                  isComingSoonActive || showComingSoonMenu
                    ? 'bg-white dark:bg-[#0b2438] text-[#167D8D] dark:text-[#B9E4E8] font-bold border border-[#B9E4E8] dark:border-[#167D8D]/40 shadow-sm'
                    : 'hover:text-[#071B2B] dark:hover:text-[#EEEEEE] hover:bg-white/70 dark:hover:bg-[#0b2438]/70'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                <span>Coming Soon</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#167D8D] dark:bg-[#B9E4E8] animate-pulse" />
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#071B2B]/50 dark:text-[#B9E4E8]/70 transition-transform duration-150 ${
                    showComingSoonMenu ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showComingSoonMenu && (
                <>
                  <div
                    onClick={() => setShowComingSoonMenu(false)}
                    className="fixed inset-0 z-40"
                  />
                  <div className="absolute left-0 mt-2 w-72 bg-white dark:bg-[#0b2438]/95 backdrop-blur-xl border border-[#167D8D]/25 dark:border-[#167D8D]/35 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 space-y-1">
                    <div className="px-3 py-1.5 flex items-center justify-between border-b border-[#071B2B]/10 dark:border-[#B9E4E8]/10">
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#071B2B]/60 dark:text-[#B9E4E8]/75 flex items-center gap-1.5">
                        <Clock className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8]" />
                        <span>Upcoming Modules</span>
                      </span>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#167D8D]/10 text-[#167D8D] dark:text-[#B9E4E8] border border-[#167D8D]/25">
                        Preview Ready
                      </span>
                    </div>

                    <Link
                      href="/common-faults"
                      onClick={() => setShowComingSoonMenu(false)}
                      className="flex items-start justify-between gap-2.5 p-2.5 rounded-xl hover:bg-[#EEEEEE] dark:hover:bg-[#071B2B]/80 transition group"
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-[#167D8D]/15 text-[#167D8D] dark:text-[#B9E4E8] border border-[#167D8D]/25 flex items-center justify-center shrink-0 mt-0.5">
                          <Wrench className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#071B2B] dark:text-[#EEEEEE] group-hover:text-[#167D8D] dark:group-hover:text-[#B9E4E8] transition">
                            Common Fault Solutions
                          </div>
                          <div className="text-[10px] text-[#071B2B]/60 dark:text-[#B9E4E8]/70 leading-snug mt-0.5">
                            Diagnostic guides &amp; cost benchmarks
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#071B2B]/40 dark:text-[#B9E4E8]/50 group-hover:text-[#167D8D] dark:group-hover:text-[#B9E4E8] group-hover:translate-x-0.5 transition shrink-0 mt-1" />
                    </Link>

                    <Link
                      href="/experience-share"
                      onClick={() => setShowComingSoonMenu(false)}
                      className="flex items-start justify-between gap-2.5 p-2.5 rounded-xl hover:bg-[#EEEEEE] dark:hover:bg-[#071B2B]/80 transition group"
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-[#B9E4E8]/45 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/25 flex items-center justify-center shrink-0 mt-0.5">
                          <MessageSquareQuote className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-[#071B2B] dark:text-[#EEEEEE] group-hover:text-[#167D8D] dark:group-hover:text-[#B9E4E8] transition">
                            Experience Sharing
                          </div>
                          <div className="text-[10px] text-[#071B2B]/60 dark:text-[#B9E4E8]/70 leading-snug mt-0.5">
                            Verified repair stories &amp; tech tips
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#071B2B]/40 dark:text-[#B9E4E8]/50 group-hover:text-[#167D8D] dark:group-hover:text-[#B9E4E8] group-hover:translate-x-0.5 transition shrink-0 mt-1" />
                    </Link>

                    <div className="pt-1 border-t border-[#071B2B]/10 dark:border-[#B9E4E8]/10 flex items-center justify-between gap-1 px-1">
                      <Link
                        href="/#coming-soon"
                        onClick={() => setShowComingSoonMenu(false)}
                        className="text-[11px] font-bold text-[#071B2B]/70 dark:text-[#B9E4E8]/80 hover:text-[#071B2B] dark:hover:text-[#EEEEEE] px-2 py-1.5 rounded-lg hover:bg-[#EEEEEE] dark:hover:bg-[#071B2B] transition"
                      >
                        View Section
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setShowComingSoonMenu(false);
                          setComingSoonFeature(COMING_SOON_FEATURES.FAULT);
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#167D8D] dark:text-[#B9E4E8] px-2 py-1.5 rounded-lg hover:bg-[#167D8D]/10 transition"
                      >
                        <Bell className="w-3 h-3" />
                        <span>Get Launch Alert</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Dashboard ONLY visible when authenticated as shop staff */}
            {isAuthenticated && (
              <Link
                href={dashboardUrl}
                className={`px-3 py-2 rounded-xl transition flex items-center gap-1.5 ${pathname === dashboardUrl || pathname === '/dashboard'
                  ? 'bg-white dark:bg-[#0b2438] text-[#167D8D] dark:text-[#B9E4E8] font-bold border border-[#B9E4E8] dark:border-[#167D8D]/40 shadow-sm'
                  : 'hover:text-[#071B2B] dark:hover:text-[#EEEEEE] hover:bg-white/70 dark:hover:bg-[#0b2438]/70'
                  }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>{dashboardLabel}</span>
              </Link>
            )}
          </nav>

          {/* Right Controls & User Profile */}
          <div className="flex items-center space-x-1.5 sm:space-x-2.5">
            {/* Theme Toggle */}
            <ThemeToggle />

            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowComingSoonMenu(false);
                    setShowUserMenu(!showUserMenu);
                  }}
                  className="bg-white dark:bg-[#0b2438] hover:bg-[#B9E4E8]/30 dark:hover:bg-[#0d2a42] px-2 sm:px-3 py-1.5 rounded-2xl border border-[#167D8D]/25 dark:border-[#167D8D]/35 flex items-center space-x-2 transition shadow-sm text-[#071B2B] dark:text-[#EEEEEE]"
                >
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-[#071B2B] to-[#167D8D] dark:from-[#167D8D] dark:to-[#B9E4E8] flex items-center justify-center text-[#EEEEEE] dark:text-[#071B2B] text-xs font-black shadow-inner shrink-0">
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <div className="text-left hidden sm:block">
                    <div className="text-xs font-bold leading-tight">{user.name}</div>
                    <div className="text-[10px] text-[#167D8D] dark:text-[#B9E4E8] font-medium leading-tight">{roleInfo.label}</div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-[#071B2B]/50 dark:text-[#B9E4E8]/70" />
                </button>

                {showUserMenu && (
                  <>
                    <div
                      onClick={() => setShowUserMenu(false)}
                      className="fixed inset-0 z-40"
                    />
                    <div className="absolute right-0 mt-2 w-60 bg-white dark:bg-[#0b2438]/95 backdrop-blur-xl border border-[#167D8D]/25 dark:border-[#167D8D]/35 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 text-[#071B2B] dark:text-[#EEEEEE]">
                    <div className="px-3 py-2.5 border-b border-[#071B2B]/10 dark:border-[#B9E4E8]/10">
                      <div className="text-xs font-extrabold">{user.name}</div>
                      <div className="text-[11px] text-[#071B2B]/60 dark:text-[#B9E4E8]/70 truncate">{user.email}</div>
                      <div className={`mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full border inline-block ${roleInfo.class}`}>
                        {roleInfo.label}
                      </div>
                      {user.shopName && (
                        <div className="text-[10px] text-[#071B2B]/60 dark:text-[#B9E4E8]/70 mt-1 truncate">
                          🏪 {user.shopName}
                        </div>
                      )}
                    </div>

                    <div className="py-1">
                      <Link
                        href={dashboardUrl}
                        onClick={() => setShowUserMenu(false)}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs text-[#071B2B]/80 dark:text-[#EEEEEE]/85 hover:text-[#071B2B] dark:hover:text-[#EEEEEE] hover:bg-[#EEEEEE] dark:hover:bg-[#071B2B]/80 transition flex items-center gap-2 font-medium"
                      >
                        <LayoutDashboard className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                        <span>{dashboardLabel}</span>
                      </Link>
                      {user?.role === 'ADMIN' && (
                        <Link
                          href="/admin/profile"
                          onClick={() => setShowUserMenu(false)}
                          className="w-full text-left px-3 py-2 rounded-xl text-xs text-[#071B2B]/80 dark:text-[#EEEEEE]/85 hover:text-[#071B2B] dark:hover:text-[#EEEEEE] hover:bg-[#EEEEEE] dark:hover:bg-[#071B2B]/80 transition flex items-center gap-2 font-medium"
                        >
                          <Megaphone className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                          <span>Workshop Profile &amp; Promo</span>
                        </Link>
                      )}
                      {user?.role === 'SELLER' && (
                        <Link
                          href="/seller/profile"
                          onClick={() => setShowUserMenu(false)}
                          className="w-full text-left px-3 py-2 rounded-xl text-xs text-[#071B2B]/80 dark:text-[#EEEEEE]/85 hover:text-[#071B2B] dark:hover:text-[#EEEEEE] hover:bg-[#EEEEEE] dark:hover:bg-[#071B2B]/80 transition flex items-center justify-between font-medium"
                        >
                          <div className="flex items-center gap-2">
                            <KeyRound className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                            <span>Store Profile &amp; Password</span>
                          </div>
                          {user?.isDefaultPassword && (
                            <span className="w-2 h-2 rounded-full bg-[#167D8D] dark:bg-[#B9E4E8] animate-pulse" />
                          )}
                        </Link>
                      )}

                      {/* Common Fault Solutions (Coming Soon) */}
                      <button
                        type="button"
                        onClick={() => {
                          setShowUserMenu(false);
                          setComingSoonFeature(COMING_SOON_FEATURES.FAULT);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs text-[#071B2B]/80 dark:text-[#EEEEEE]/85 hover:text-[#071B2B] dark:hover:text-[#EEEEEE] hover:bg-[#EEEEEE] dark:hover:bg-[#071B2B]/80 transition flex items-center justify-between font-medium group"
                      >
                        <div className="flex items-center gap-2">
                          <Wrench className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                          <span>Common Fault Solutions</span>
                        </div>
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-[#167D8D]/10 text-[#167D8D] dark:text-[#B9E4E8] border border-[#167D8D]/25 group-hover:bg-[#167D8D]/20 transition">
                          Coming Soon
                        </span>
                      </button>

                      {/* Experience Sharing (Coming Soon) */}
                      <button
                        type="button"
                        onClick={() => {
                          setShowUserMenu(false);
                          setComingSoonFeature(COMING_SOON_FEATURES.EXPERIENCE);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs text-[#071B2B]/80 dark:text-[#EEEEEE]/85 hover:text-[#071B2B] dark:hover:text-[#EEEEEE] hover:bg-[#EEEEEE] dark:hover:bg-[#071B2B]/80 transition flex items-center justify-between font-medium group"
                      >
                        <div className="flex items-center gap-2">
                          <MessageSquareQuote className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                          <span>Experience Sharing</span>
                        </div>
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-[#B9E4E8]/35 dark:bg-[#167D8D]/20 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/25 group-hover:bg-[#167D8D]/25 transition">
                          Coming Soon
                        </span>
                      </button>
                    </div>

                    <div className="pt-1 border-t border-[#071B2B]/10 dark:border-[#B9E4E8]/10">
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition flex items-center space-x-2 font-medium"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                  </>
                )}
              </div>
            ) : (
              /* Consumer View & Staff Sign-In (Desktop & Tablet) */
              <div className="hidden sm:flex items-center space-x-2">
                <Link
                  href="/login"
                  className="px-3 py-1.5 text-xs text-[#071B2B]/80 dark:text-[#EEEEEE]/85 hover:text-[#071B2B] dark:hover:text-white transition font-semibold rounded-xl hover:bg-white/80 dark:hover:bg-[#0b2438] border border-transparent hover:border-[#B9E4E8] dark:hover:border-[#167D8D]/40"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-3.5 py-1.5 bg-[#167D8D] hover:bg-[#126876] text-[#EEEEEE] font-black rounded-xl text-xs shadow-md shadow-[#167D8D]/25 transition flex items-center space-x-1"
                >
                  <Sparkles className="w-3 h-3 text-[#B9E4E8]" />
                  <span>Register Workshop</span>
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-[#071B2B] dark:text-[#EEEEEE] hover:bg-white dark:hover:bg-[#0b2438] border border-[#167D8D]/25 dark:border-[#167D8D]/35 transition"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#167D8D] dark:text-[#B9E4E8]" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE EXPANDED NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#167D8D]/20 dark:border-[#167D8D]/30 bg-[#EEEEEE]/95 dark:bg-[#071B2B]/95 backdrop-blur-2xl px-4 py-4 space-y-3 animate-in fade-in slide-in-from-top-3">
          <nav className="space-y-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href === '/aboutme' && pathname === '/about');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition ${isActive
                    ? 'bg-[#167D8D]/15 text-[#167D8D] dark:text-[#B9E4E8] border border-[#167D8D]/30'
                    : 'text-[#071B2B]/80 dark:text-[#EEEEEE]/80 hover:bg-white dark:hover:bg-[#0b2438]'
                    }`}
                >
                  {Icon ? <Icon className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" /> : <div className="w-4 h-4 rounded-full bg-[#167D8D]/25 dark:bg-[#B9E4E8]/25" />}
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {/* Mobile Staff Dashboard Link */}
            {isAuthenticated && (
              <Link
                href={dashboardUrl}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition ${pathname === dashboardUrl || pathname === '/dashboard'
                  ? 'bg-[#167D8D]/15 text-[#167D8D] dark:text-[#B9E4E8] border border-[#167D8D]/30'
                  : 'text-[#071B2B]/80 dark:text-[#EEEEEE]/80 hover:bg-white dark:hover:bg-[#0b2438]'
                  }`}
              >
                <LayoutDashboard className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                <span>{dashboardLabel}</span>
              </Link>
            )}

            {/* Mobile Coming Soon Section */}
            <div className="pt-2 mt-1 border-t border-[#071B2B]/10 dark:border-[#B9E4E8]/10 space-y-1">
              <div className="px-3.5 py-1 text-[10px] font-black uppercase tracking-wider text-[#167D8D] dark:text-[#B9E4E8] flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" />
                <span>Coming Soon</span>
              </div>

              {/* Mobile Common Faults Preview */}
              <Link
                href="/common-faults"
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition ${
                  pathname === '/common-faults'
                    ? 'bg-[#167D8D]/15 text-[#167D8D] dark:text-[#B9E4E8] border border-[#167D8D]/30'
                    : 'text-[#071B2B]/80 dark:text-[#EEEEEE]/80 hover:bg-white dark:hover:bg-[#0b2438]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Wrench className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                  <span>Common Fault Solutions</span>
                </div>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-[#167D8D]/10 text-[#167D8D] dark:text-[#B9E4E8] border border-[#167D8D]/25">
                  Coming Soon
                </span>
              </Link>

              {/* Mobile Experience Sharing Preview */}
              <Link
                href="/experience-share"
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition ${
                  pathname === '/experience-share'
                    ? 'bg-[#167D8D]/15 text-[#167D8D] dark:text-[#B9E4E8] border border-[#167D8D]/30'
                    : 'text-[#071B2B]/80 dark:text-[#EEEEEE]/80 hover:bg-white dark:hover:bg-[#0b2438]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <MessageSquareQuote className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                  <span>Experience Sharing</span>
                </div>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-[#B9E4E8]/40 dark:bg-[#167D8D]/20 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/25">
                  Coming Soon
                </span>
              </Link>
            </div>

            {isAuthenticated && user?.role === 'ADMIN' && (
              <Link
                href="/admin/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/80 hover:bg-white dark:hover:bg-[#0b2438] transition"
              >
                <Megaphone className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                <span>Workshop Profile &amp; Promo</span>
              </Link>
            )}

            {isAuthenticated && user?.role === 'SELLER' && (
              <Link
                href="/seller/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/80 hover:bg-white dark:hover:bg-[#0b2438] transition"
              >
                <div className="flex items-center gap-3">
                  <KeyRound className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                  <span>Store Profile &amp; Password</span>
                </div>
                {user?.isDefaultPassword && (
                  <span className="w-2 h-2 rounded-full bg-[#167D8D] dark:bg-[#B9E4E8] animate-pulse" />
                )}
              </Link>
            )}
          </nav>

          {/* Mobile Theme Appearance Switcher */}
          <div className="pt-2 pb-1 border-t border-[#071B2B]/10 dark:border-[#B9E4E8]/10 flex items-center justify-between px-1">
            <div>
              <div className="text-xs font-bold text-[#071B2B] dark:text-[#EEEEEE]">
                {resolvedTheme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </div>
              <div className="text-[10px] text-[#071B2B]/60 dark:text-[#B9E4E8]/70">
                Toggle dark and light theme
              </div>
            </div>
            <ThemeToggle />
          </div>

          {/* Mobile Bottom Actions */}
          <div className="pt-3 border-t border-[#071B2B]/10 dark:border-[#B9E4E8]/10 space-y-2">
            {!isAuthenticated ? (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 px-3 bg-white hover:bg-[#B9E4E8]/30 dark:bg-[#0b2438] dark:hover:bg-[#0d2a42] text-[#071B2B] dark:text-[#EEEEEE] font-bold rounded-xl text-xs text-center transition border border-[#167D8D]/25 dark:border-[#167D8D]/35"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 px-3 bg-[#167D8D] hover:bg-[#071B2B] dark:hover:bg-[#B9E4E8] text-[#EEEEEE] dark:hover:text-[#071B2B] font-black rounded-xl text-xs text-center shadow-md transition flex items-center justify-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Register Shop</span>
                </Link>
              </div>
            ) : (
              <div className="flex items-center justify-between pt-1">
                <div className="text-xs">
                  <span className="font-bold text-[#071B2B] dark:text-[#EEEEEE]">{user.name}</span>
                  <span className="block text-[10px] text-[#167D8D] dark:text-[#B9E4E8]">{roleInfo.label}</span>
                </div>
                <button
                  onClick={handleSignOut}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* COMING SOON & REMIND ME MODAL */}
      <ComingSoonModal
        feature={comingSoonFeature}
        onClose={() => setComingSoonFeature(null)}
      />

    </header>
  );
}