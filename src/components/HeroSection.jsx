'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  MapPin,
  ShieldCheck,
  Clock,
  Zap,
  ShoppingBag,
  MessageSquare,
  Star,
  CheckCircle2,
  Sparkles,
  Wrench,
  Cpu,
  Headphones,
  BatteryCharging,
  Gauge,
  Flame,
  Activity,
  Layers,
  ArrowRight,
  ChevronLeft,
  Wifi,
  Battery
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

// Graphic items dataset: Mobile Accessories & Repairing Tools
const GRAPHIC_ITEMS = [
  // --- REPAIRING TOOLS ---
  {
    id: 'precision-kit',
    category: 'tools',
    name: 'Precision Driver Kit',
    subtitle: '24-in-1 S2 Steel Alloy & Magnetic Bits',
    tag: '0.01mm Lab Precision',
    tagColor: 'amber',
    stats: 'P2, T3, PH000 Bits',
    warranty: 'Lifetime Lab Grade',
    renderGraphic: () => (
      <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Background glow circle */}
        <circle cx="80" cy="80" r="60" fill="url(#amberGlow)" opacity="0.3" />
        {/* Magnetic field arcs */}
        <path d="M45 40 A45 45 0 0 1 115 40" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
        <path d="M55 50 A35 35 0 0 1 105 50" stroke="#f59e0b" strokeWidth="1.5" opacity="0.4" />
        {/* Precision Screwdriver Body */}
        <g transform="rotate(-35 80 80)">
          {/* Rotary Top Cap */}
          <rect x="74" y="22" width="12" height="10" rx="3" fill="#64748b" />
          <line x1="74" y1="26" x2="86" y2="26" stroke="#94a3b8" strokeWidth="1" />
          {/* Main Knurled Handle */}
          <rect x="73" y="32" width="14" height="60" rx="3" fill="url(#driverHandle)" />
          {/* Knurled grip ridges */}
          <line x1="73" y1="42" x2="87" y2="42" stroke="#334155" strokeWidth="1.5" />
          <line x1="73" y1="50" x2="87" y2="50" stroke="#334155" strokeWidth="1.5" />
          <line x1="73" y1="58" x2="87" y2="58" stroke="#334155" strokeWidth="1.5" />
          <line x1="73" y1="66" x2="87" y2="66" stroke="#334155" strokeWidth="1.5" />
          <line x1="73" y1="74" x2="87" y2="74" stroke="#334155" strokeWidth="1.5" />
          {/* Shaft Collar */}
          <path d="M75 92 L85 92 L83 108 L77 108 Z" fill="#94a3b8" />
          {/* Precision Steel Bit (Pentalobe/Phillips) */}
          <rect x="78" y="108" width="4" height="24" fill="#cbd5e1" />
          <path d="M78 132 L80 138 L82 132 Z" fill="#f59e0b" />
        </g>
        {/* Floating Mini Bit Indicators */}
        <g transform="translate(112, 50)">
          <rect x="0" y="0" width="22" height="8" rx="2" fill="#1e293b" stroke="#f59e0b" strokeWidth="0.75" />
          <text x="11" y="6" fontSize="5" fill="#f59e0b" textAnchor="middle" fontWeight="bold">P2 0.8</text>
        </g>
        <g transform="translate(24, 102)">
          <rect x="0" y="0" width="22" height="8" rx="2" fill="#1e293b" stroke="#38bdf8" strokeWidth="0.75" />
          <text x="11" y="6" fontSize="5" fill="#38bdf8" textAnchor="middle" fontWeight="bold">T3 TORX</text>
        </g>
        {/* Gradients */}
        <defs>
          <radialGradient id="amberGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="driverHandle" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'thermal-separator',
    category: 'tools',
    name: 'Thermal Screen Separator',
    subtitle: 'Micro-suction Vacuum & 85°C Heated Bed',
    tag: 'Safe Frame Extraction',
    tagColor: 'orange',
    stats: '85°C Thermo-Control',
    warranty: 'Zero Ribbon Damage',
    renderGraphic: () => (
      <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Glow */}
        <circle cx="80" cy="80" r="55" fill="#ea580c" opacity="0.15" />
        {/* Heated Bed Base */}
        <rect x="35" y="65" width="90" height="48" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
        {/* Silicone Thermal Heating Pad */}
        <rect x="42" y="70" width="76" height="24" rx="4" fill="#7c2d12" stroke="#ea580c" strokeWidth="1" />
        {/* Thermal Wave Heat Lines */}
        <path d="M48 78 Q52 74 56 78 T64 78" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M68 78 Q72 74 76 78 T84 78" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M88 78 Q92 74 96 78 T104 78" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" />
        {/* Digital LED Temperature Display */}
        <rect x="44" y="97" width="34" height="12" rx="2" fill="#090d16" stroke="#334155" strokeWidth="0.8" />
        <text x="61" y="106" fontSize="7" fill="#22c55e" fontFamily="monospace" fontWeight="bold" textAnchor="middle">85°C SET</text>
        {/* Vacuum Pump LED Indicator */}
        <circle cx="92" cy="103" r="2.5" fill="#38bdf8" />
        <circle cx="102" cy="103" r="2.5" fill="#22c55e" />
        <circle cx="112" cy="103" r="2.5" fill="#f59e0b" />
        {/* Floating Suction Cup Graphic */}
        <path d="M72 40 C72 32 88 32 88 40 L94 48 C94 50 66 50 66 48 Z" fill="#38bdf8" opacity="0.9" />
        <line x1="80" y1="28" x2="80" y2="36" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
        <circle cx="80" cy="26" r="3" fill="#cbd5e1" />
      </svg>
    )
  },
  {
    id: 'diagnostics-meter',
    category: 'tools',
    name: 'Digital IC Multimeter',
    subtitle: 'Live Battery & IC Short-Circuit Testing',
    tag: '3.85V Signal Test',
    tagColor: 'emerald',
    stats: 'Waveform Analysis',
    warranty: '100% Motherboard Safe',
    renderGraphic: () => (
      <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="80" cy="80" r="55" fill="#10b981" opacity="0.12" />
        {/* Multimeter Body */}
        <rect x="46" y="30" width="68" height="96" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
        {/* LCD Screen */}
        <rect x="54" y="40" width="52" height="30" rx="4" fill="#064e3b" stroke="#047857" strokeWidth="1" />
        {/* Digital Volts Text */}
        <text x="80" y="55" fontSize="11" fill="#34d399" fontFamily="monospace" fontWeight="bold" textAnchor="middle">3.85 V</text>
        <text x="80" y="65" fontSize="6" fill="#6ee7b7" fontFamily="monospace" textAnchor="middle">IC SHORT: PASS</text>
        {/* Rotary Dial */}
        <circle cx="80" cy="88" r="12" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
        <circle cx="80" cy="88" r="4" fill="#10b981" />
        <line x1="80" y1="88" x2="80" y2="79" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
        {/* Probe Test Wire Jacks */}
        <circle cx="62" cy="114" r="3.5" fill="#ef4444" />
        <circle cx="80" cy="114" r="3.5" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
        <circle cx="98" cy="114" r="3.5" fill="#3b82f6" />
        {/* Probe Leads Floating */}
        <path d="M30 70 L46 62" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="26,72 30,70 32,74" fill="#facc15" />
        <path d="M130 70 L114 62" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="134,72 130,70 128,74" fill="#facc15" />
      </svg>
    )
  },
  {
    id: 'esd-tweezers',
    category: 'tools',
    name: 'Titanium ESD Tweezers',
    subtitle: 'Anti-Static Curved Tip for Micro-Jumpering',
    tag: 'ESD-15 Certified',
    tagColor: 'cyan',
    stats: 'Ultra-Fine 0.15mm',
    warranty: 'Non-Magnetic S2',
    renderGraphic: () => (
      <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="80" cy="80" r="55" fill="#06b6d4" opacity="0.12" />
        {/* Tweezers Shaft */}
        <path d="M40 35 Q65 65 78 120" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" />
        <path d="M120 35 Q95 65 82 120" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        {/* Top Connecting Bridge */}
        <path d="M40 35 Q80 20 120 35" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        {/* Anti-slip Grip Texture */}
        <line x1="56" y1="58" x2="63" y2="60" stroke="#0369a1" strokeWidth="1.5" />
        <line x1="58" y1="64" x2="65" y2="66" stroke="#0369a1" strokeWidth="1.5" />
        <line x1="104" y1="58" x2="97" y2="60" stroke="#0369a1" strokeWidth="1.5" />
        <line x1="102" y1="64" x2="95" y2="66" stroke="#0369a1" strokeWidth="1.5" />
        {/* Micro IC Chip being held between tips */}
        <g transform="translate(73, 114)">
          <rect x="0" y="0" width="14" height="14" rx="2" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
          <circle cx="7" cy="7" r="2" fill="#f59e0b" />
          <line x1="-3" y1="4" x2="0" y2="4" stroke="#94a3b8" strokeWidth="1" />
          <line x1="-3" y1="10" x2="0" y2="10" stroke="#94a3b8" strokeWidth="1" />
          <line x1="14" y1="4" x2="17" y2="4" stroke="#94a3b8" strokeWidth="1" />
          <line x1="14" y1="10" x2="17" y2="10" stroke="#94a3b8" strokeWidth="1" />
        </g>
      </svg>
    )
  },

  // --- MOBILE ACCESSORIES ---
  {
    id: 'gan-charger',
    category: 'accessories',
    name: '65W GaN Fast Charger',
    subtitle: 'Dual Port Type-C & USB-A Fast Adapter',
    tag: '0 to 80% in 22 Mins',
    tagColor: 'amber',
    stats: 'PD 3.0 / SuperVOOC',
    warranty: '1-Year Lab Warranty',
    renderGraphic: () => (
      <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="80" cy="80" r="55" fill="#f59e0b" opacity="0.15" />
        {/* Charger Brick Body */}
        <rect x="48" y="42" width="64" height="74" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
        {/* Front Gloss Face */}
        <rect x="54" y="48" width="52" height="62" rx="6" fill="#0f172a" />
        {/* Dual Type-C Ports with glowing accents */}
        <rect x="66" y="56" width="28" height="7" rx="3.5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1" />
        <rect x="70" y="58" width="20" height="3" rx="1.5" fill="#38bdf8" />
        <rect x="66" y="70" width="28" height="7" rx="3.5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1" />
        <rect x="70" y="72" width="20" height="3" rx="1.5" fill="#38bdf8" />
        {/* USB-A Fast Port */}
        <rect x="68" y="84" width="24" height="9" rx="2" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
        <rect x="71" y="86" width="18" height="3" fill="#f59e0b" />
        {/* 65W GaN Text */}
        <text x="80" y="103" fontSize="6.5" fill="#94a3b8" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">65W GaN III</text>
        {/* AC Plug Pins Folded at Top */}
        <rect x="62" y="28" width="8" height="14" rx="2" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.5" />
        <rect x="90" y="28" width="8" height="14" rx="2" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.5" />
        {/* Lightning Energy Spark */}
        <path d="M124 55 L116 67 L122 67 L114 80 L128 66 L121 66 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="0.5" />
      </svg>
    )
  },
  {
    id: 'tws-earbuds',
    category: 'accessories',
    name: 'ANC Wireless Pods',
    subtitle: 'Spatial Audio & 48dB Active Noise Reduction',
    tag: '32-Hour Battery',
    tagColor: 'indigo',
    stats: 'OEM Calibrated Sound',
    warranty: 'Original Replacement',
    renderGraphic: () => (
      <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="80" cy="80" r="55" fill="#6366f1" opacity="0.15" />
        {/* Pebble Charging Case Open */}
        <rect x="46" y="58" width="68" height="58" rx="22" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
        {/* Case Interior Chamber */}
        <rect x="52" y="64" width="56" height="26" rx="12" fill="#0f172a" />
        {/* Left Earbud Resting inside */}
        <circle cx="68" cy="74" r="8" fill="#334155" stroke="#818cf8" strokeWidth="1" />
        <rect x="66" y="76" width="4" height="22" rx="2" fill="#e2e8f0" />
        {/* Right Earbud Floating outside */}
        <g transform="translate(90, 30) rotate(15)">
          <circle cx="12" cy="12" r="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <circle cx="12" cy="12" r="5" fill="#0f172a" />
          {/* Stem */}
          <rect x="10" y="20" width="4.5" height="26" rx="2.2" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.5" />
          {/* Charging Contactor Rings */}
          <rect x="10.5" y="42" width="3.5" height="1.5" fill="#f59e0b" />
          <rect x="10.5" y="44.5" width="3.5" height="1.5" fill="#f59e0b" />
        </g>
        {/* Sound Wave Resonance Arcs */}
        <path d="M120 40 A18 18 0 0 1 126 56" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" />
        <path d="M126 34 A26 26 0 0 1 134 58" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        {/* Case Battery Status LED */}
        <circle cx="80" cy="102" r="2.5" fill="#10b981" />
      </svg>
    )
  },
  {
    id: 'magsafe-powerbank',
    category: 'accessories',
    name: 'MagSafe Wireless Pack',
    subtitle: '15W Magnetic Fast Inductive Power Bank',
    tag: '10,000 mAh Capacity',
    tagColor: 'emerald',
    stats: 'Strong Neodymium Lock',
    warranty: 'Certified Safe Cell',
    renderGraphic: () => (
      <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="80" cy="80" r="55" fill="#10b981" opacity="0.14" />
        {/* Power Bank Slim Aluminum Body */}
        <rect x="48" y="34" width="64" height="92" rx="14" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
        {/* MagSafe Magnetic Ring Graphic */}
        <circle cx="80" cy="74" r="22" stroke="#10b981" strokeWidth="2" strokeDasharray="5 3" />
        <circle cx="80" cy="74" r="16" stroke="#34d399" strokeWidth="1" opacity="0.5" />
        {/* Central Alignment Dot */}
        <circle cx="80" cy="74" r="4" fill="#10b981" />
        {/* Magnetic Alignment Notch at Bottom */}
        <line x1="80" y1="100" x2="80" y2="108" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
        {/* 4-Stage Battery Level Indicator Dots */}
        <circle cx="68" cy="116" r="2" fill="#10b981" />
        <circle cx="76" cy="116" r="2" fill="#10b981" />
        <circle cx="84" cy="116" r="2" fill="#10b981" />
        <circle cx="92" cy="116" r="2" fill="#64748b" />
        {/* Wireless Waves Symbol */}
        <path d="M72 48 Q80 43 88 48" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M75 52 Q80 48 85 52" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'armor-shield',
    category: 'accessories',
    name: '9H Armor Screen Guard',
    subtitle: 'Military Drop-Tested Oleophobic Glass',
    tag: 'Edge-to-Edge 9H Core',
    tagColor: 'cyan',
    stats: 'Anti-Fingerprint / 0.3mm',
    warranty: 'Bubble-Free Fit',
    renderGraphic: () => (
      <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="80" cy="80" r="55" fill="#06b6d4" opacity="0.12" />
        {/* Smartphone Silhouette in Background */}
        <rect x="52" y="28" width="56" height="104" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1" />
        {/* Elevated 3D Tempered Glass Guard Floating Above */}
        <g transform="translate(-4, -6)">
          <rect x="54" y="32" width="56" height="104" rx="12" fill="#0284c7" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.5" />
          {/* Glass Specular Reflection Highlight */}
          <path d="M58 40 L98 40 L70 120 L58 120 Z" fill="white" opacity="0.15" />
          {/* Speaker Cutout Notch */}
          <rect x="74" y="36" width="16" height="3" rx="1.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="0.8" />
          {/* Shield Badge */}
          <circle cx="96" cy="118" r="10" fill="#0369a1" stroke="#38bdf8" strokeWidth="1" />
          <path d="M96 112 L101 114 V119 C101 122 96 124 96 124 C96 124 91 122 91 119 V114 Z" fill="#38bdf8" />
        </g>
      </svg>
    )
  }
];

export default function HeroSection() {
  const router = useRouter();
  const sectionRef = useRef(null);
  const [ticketQuery, setTicketQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('tools'); // 'all' | 'tools' | 'accessories'
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const filteredItems = selectedCategory === 'all'
    ? GRAPHIC_ITEMS
    : GRAPHIC_ITEMS.filter(item => item.category === selectedCategory);

  const activeItem = filteredItems[activeItemIndex % filteredItems.length] || filteredItems[0];

  // Smooth scroll-linked parallax progress (0 at top -> 1 as hero scrolls away)
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = null;
    const updateScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const raw = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height * 0.65)));
      setScrollProgress(raw);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    const clean = ticketQuery.trim().toUpperCase();
    if (clean) {
      router.push(`/track?ticket=${clean}`);
    } else {
      router.push('/track');
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-x-clip bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B] dark:text-[#EEEEEE] pt-20 sm:pt-24 lg:pt-32 pb-20 sm:pb-28 lg:pb-32 px-4 sm:px-6 lg:px-8 border-b border-[#071B2B]/10 dark:border-[#167D8D]/25 transition-colors duration-200"
    >
      {/* Subtle Studio Dot Grid */}
      <div className="absolute inset-0 bg-studio-grid opacity-45 dark:opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl w-full mx-auto flex-1 flex flex-col justify-between">
        {/* ================= TOP CENTERED EDITORIAL HEADER ================= */}
        <div
          style={{
            transform: `translate3d(0, ${scrollProgress * -18}px, 0)`,
            opacity: Math.max(0.18, 1 - scrollProgress * 0.8),
          }}
          className="text-center max-w-4xl mx-auto px-2 space-y-6 sm:space-y-8 transition-transform duration-75 ease-out will-change-transform"
        >
          {/* Social Proof Pill Bar matching reference top pill */}
          <div className="inline-flex items-center gap-2.5 p-1 pr-1.5 rounded-full bg-white dark:bg-[#0b2438] border border-[#071B2B]/10 dark:border-[#167D8D]/40 shadow-sm max-w-full animate-font-reveal">
            <div className="flex -space-x-1.5 pl-1 shrink-0">
              <span className="w-6 h-6 rounded-full bg-[#071B2B] text-[#EEEEEE] text-[9px] font-black flex items-center justify-center border-2 border-white dark:border-[#0b2438]">
                A
              </span>
              <span className="w-6 h-6 rounded-full bg-[#167D8D] text-[#EEEEEE] text-[9px] font-black flex items-center justify-center border-2 border-white dark:border-[#0b2438]">
                R
              </span>
              <span className="w-6 h-6 rounded-full bg-[#B9E4E8] text-[#071B2B] text-[9px] font-black flex items-center justify-center border-2 border-white dark:border-[#0b2438]">
                V
              </span>
            </div>
            <span className="text-[11px] font-semibold text-[#071B2B]/80 dark:text-[#EEEEEE]/90 truncate">
              Join 1,400+ Repairs
            </span>
            <Link
              href="/register"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#167D8D] hover:bg-[#126876] dark:bg-[#B9E4E8] dark:hover:bg-[#EEEEEE] text-[#EEEEEE] dark:text-[#071B2B] text-[10px] font-bold transition shrink-0"
            >
              <span>Get Access</span>
              <ArrowRight className="w-2.5 h-2.5" />
            </Link>
          </div>

          {/* Monumental Centered Headline with Simple Clean Text Decoration */}
          <h1 className="text-[2rem] sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#071B2B] dark:text-[#EEEEEE] tracking-tight leading-[1.16] break-words">
            <span className="block animate-font-reveal">
              The Future of Mobile
            </span>
            <span className="block animate-font-reveal-delay-1 mt-2 sm:mt-3">
              <span className="bg-gradient-to-r from-[#071B2B] via-[#167D8D] to-[#071B2B] dark:from-[#EEEEEE] dark:via-[#B9E4E8] dark:to-[#EEEEEE] bg-clip-text text-transparent animate-text-shimmer">
                Intelligence &amp;{' '}
              </span>
              <span className="text-[#071B2B] dark:text-[#EEEEEE] underline decoration-[#167D8D] dark:decoration-[#B9E4E8] decoration-[3px] underline-offset-[8px]">
                Repair Care
              </span>
            </span>
          </h1>

          {/* Concise Centered Subtitle with Clean Underline Decoration */}
          <p className="text-xs sm:text-sm text-[#071B2B]/70 dark:text-[#B9E4E8]/80 max-w-lg mx-auto leading-relaxed pt-2 animate-font-reveal-delay-2">
            Don&apos;t just drop off your phone&mdash;
            <span className="font-semibold text-[#071B2B] dark:text-[#EEEEEE] underline decoration-[#167D8D]/70 dark:decoration-[#B9E4E8]/70 decoration-2 underline-offset-4">
              track every milestone
            </span>
            . SmartFix synchronizes local diagnostic labs with real-time transparency and a{' '}
            <span className="font-semibold text-[#071B2B] dark:text-[#EEEEEE] underline decoration-[#167D8D]/70 dark:decoration-[#B9E4E8]/70 decoration-2 underline-offset-4">
              60-day warranty
            </span>
            .
          </p>

          {/* Dual Centered Pill Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2 animate-font-reveal-delay-2">
            <Link
              href="/track"
              className="px-6 py-2.5 rounded-full bg-[#071B2B] hover:bg-[#0c2b44] dark:bg-[#B9E4E8] dark:hover:bg-[#EEEEEE] text-[#EEEEEE] dark:text-[#071B2B] text-xs font-bold shadow-md transition inline-flex items-center gap-2 active:scale-95"
            >
              <span>Track Repair Live</span>
            </Link>

            <a
              href="https://wa.me/917224009337"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-[#B9E4E8]/30 dark:bg-[#0b2438] dark:hover:bg-[#167D8D]/30 border border-[#167D8D]/30 dark:border-[#167D8D]/50 text-[#071B2B] dark:text-[#EEEEEE] text-xs font-bold shadow-sm transition inline-flex items-center gap-2 active:scale-95"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8] fill-current" />
              <span>Book on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* ================= TRIPLE IPHONE SCROLL-PARALLAX STAGE ================= */}
        <div className="relative mt-24 sm:mt-32 lg:mt-40 pt-14 sm:pt-20 lg:pt-24 pb-14 sm:pb-20 lg:pb-24 flex items-end justify-center min-h-[460px] sm:min-h-[540px]">
          {/* Signature Soft Radial Dome Glow Behind Phones */}
          <div
            aria-hidden="true"
            style={{
              transform: `translate(-50%, ${scrollProgress * -10}px) scale(${1 + scrollProgress * 0.08})`,
            }}
            className="pointer-events-none absolute top-0 left-1/2 w-[340px] sm:w-[700px] lg:w-[860px] h-[340px] sm:h-[580px] rounded-full bg-gradient-to-b from-[#B9E4E8] via-[#B9E4E8]/45 to-transparent dark:from-[#167D8D]/35 dark:via-[#167D8D]/10 dark:to-transparent transition-transform duration-75 ease-out"
          />

          {/* Three-Phone Stage Wrapper */}
          <div className="relative z-10 w-full max-w-6xl mx-auto flex items-end justify-center gap-6 md:gap-10 lg:gap-14">
            {/* LEFT IPHONE (Repair Timeline Preview, Parallax Fan Left on Scroll) */}
            <div
              style={{
                transform: `translate3d(${-scrollProgress * 26}px, ${scrollProgress * -16}px, 0) rotate(${-4 - scrollProgress * 3}deg)`,
              }}
              className="hidden md:block w-[205px] lg:w-[245px] shrink-0 mb-4 transition-transform duration-75 ease-out will-change-transform origin-bottom-right"
            >
              <div className="rounded-t-[36px] rounded-b-[24px] bg-[#071B2B] p-2 shadow-[0_24px_60px_-15px_rgba(7,27,43,0.3)] ring-1 ring-[#167D8D]/40">
                <div className="rounded-t-[28px] rounded-b-[18px] bg-gradient-to-b from-[#B9E4E8]/40 via-white to-[#EEEEEE] dark:from-[#0b2438] dark:via-[#0b2438] dark:to-[#071B2B] border border-[#167D8D]/25 overflow-hidden h-[310px] lg:h-[340px] flex flex-col">
                  {/* Status Bar + Dynamic Island */}
                  <div className="px-4 pt-2.5 pb-1.5 flex items-center justify-between text-[9px] font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/80">
                    <span>9:54</span>
                    <div className="w-16 h-3.5 rounded-full bg-[#071B2B]" />
                    <div className="flex items-center gap-1">
                      <Wifi className="w-2.5 h-2.5" />
                      <Battery className="w-3 h-3" />
                    </div>
                  </div>

                  {/* Screen Header */}
                  <div className="px-3.5 py-2 flex items-center justify-between">
                    <span className="w-6 h-6 rounded-full bg-white dark:bg-[#0d2a42] border border-[#167D8D]/25 flex items-center justify-center text-[#071B2B] dark:text-[#B9E4E8]">
                      <ChevronLeft className="w-3 h-3" />
                    </span>
                    <span className="text-[11px] font-extrabold text-[#071B2B] dark:text-[#EEEEEE]">
                      Repair Journey
                    </span>
                    <span className="w-6" />
                  </div>

                  {/* Mode Pills */}
                  <div className="px-3 grid grid-cols-2 gap-1.5 pb-3">
                    <div className="p-2 rounded-xl bg-white dark:bg-[#0d2a42] border border-[#167D8D]/25 text-center shadow-sm">
                      <Clock className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8] mx-auto mb-1" />
                      <div className="text-[9px] font-extrabold text-[#071B2B] dark:text-[#EEEEEE]">Timeline</div>
                    </div>
                    <div className="p-2 rounded-xl bg-white/75 dark:bg-[#0d2a42]/70 border border-[#167D8D]/20 text-center">
                      <Wrench className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8] mx-auto mb-1" />
                      <div className="text-[9px] font-bold text-[#071B2B]/75 dark:text-[#B9E4E8]/80">Lab Notes</div>
                    </div>
                  </div>

                  {/* Milestone List */}
                  <div className="px-3 space-y-2 flex-1">
                    <div className="p-2.5 rounded-2xl bg-gradient-to-br from-[#B9E4E8]/60 to-[#EEEEEE] dark:from-[#167D8D]/25 dark:to-[#071B2B]/80 border border-[#167D8D]/30 space-y-2">
                      <div className="flex items-center justify-between text-[9px] font-bold text-[#167D8D] dark:text-[#B9E4E8]">
                        <span>● 45m Express Bay</span>
                        <span>Ready</span>
                      </div>
                      <div className="space-y-1.5 text-[9px] text-[#071B2B] dark:text-[#EEEEEE] font-semibold">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8] shrink-0" />
                          <span>Board &amp; IC Verified</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8] shrink-0" />
                          <span>OEM Display Calibrated</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8] shrink-0" />
                          <span>60-Day Warranty Issued</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CENTER MAIN IPHONE (Elevated Showcase + Live Ticket Search + Hardware Tools, Rises on Scroll) */}
            <div
              style={{
                transform: `translate3d(0, ${scrollProgress * -26}px, 0) scale(${1 + scrollProgress * 0.025})`,
              }}
              className="relative z-20 w-full max-w-[300px] sm:max-w-[325px] shrink-0 transition-transform duration-75 ease-out will-change-transform"
            >
              <div className="rounded-t-[42px] rounded-b-[28px] bg-[#071B2B] p-2.5 shadow-[0_30px_80px_-15px_rgba(7,27,43,0.35)] dark:shadow-[0_30px_85px_-15px_rgba(0,0,0,0.9)] ring-1 ring-[#167D8D]/50">
                <div className="rounded-t-[34px] rounded-b-[20px] bg-gradient-to-b from-[#B9E4E8]/50 via-white to-[#EEEEEE] dark:from-[#0b2438] dark:via-[#0b2438] dark:to-[#071B2B] border border-[#167D8D]/25 overflow-hidden flex flex-col">
                  {/* Status Bar + Dynamic Island */}
                  <div className="px-5 pt-3 pb-2 flex items-center justify-between text-[10px] font-bold text-[#071B2B] dark:text-[#EEEEEE]">
                    <span>9:54</span>
                    <div className="w-20 h-4 rounded-full bg-[#071B2B] flex items-center justify-end px-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B9E4E8]" />
                    </div>
                    <div className="flex items-center gap-1">
                      <Wifi className="w-3 h-3" />
                      <Battery className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Screen Welcome Headline (Matching Center Phone in Reference) */}
                  <div className="px-4 pt-2 pb-3 text-center space-y-2.5">
                    <div>
                      <div className="text-[11px] font-medium text-[#167D8D] dark:text-[#B9E4E8]/80">
                        Ready to Track
                      </div>
                      <h2 className="text-lg sm:text-xl font-black text-[#071B2B] dark:text-[#EEEEEE] tracking-tight leading-tight">
                        SmartFix Hub!
                      </h2>
                    </div>

                    {/* Interactive Ticket Search Bar inside Phone Screen */}
                    <form
                      onSubmit={handleTrackSubmit}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#071B2B] border border-[#167D8D]/30 shadow-sm focus-within:border-[#167D8D] transition"
                    >
                      <Search className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8] shrink-0" />
                      <input
                        type="text"
                        value={ticketQuery}
                        onChange={(e) => setTicketQuery(e.target.value)}
                        placeholder="Ticket ID: REP-7477..."
                        aria-label="Track repair ticket ID"
                        className="w-full bg-transparent border-0 text-[11px] font-mono uppercase text-[#071B2B] dark:text-[#EEEEEE] placeholder:text-[#071B2B]/40 dark:placeholder:text-[#B9E4E8]/45 focus:outline-none py-0.5"
                      />
                      <button
                        type="submit"
                        aria-label="Track ticket"
                        className="w-6 h-6 rounded-full bg-[#167D8D] dark:bg-[#B9E4E8] text-[#EEEEEE] dark:text-[#071B2B] flex items-center justify-center shrink-0 hover:opacity-90 transition"
                      >
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </form>
                  </div>

                  {/* Interactive Hardware Insights Today Stage */}
                  <div className="px-3.5 pb-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-black text-[#071B2B] dark:text-[#EEEEEE]">
                        Lab Gear Today
                      </span>
                      <div className="flex items-center gap-1 p-0.5 bg-[#EEEEEE] dark:bg-[#071B2B] rounded-full">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCategory('tools');
                            setActiveItemIndex(0);
                          }}
                          className={`px-2 py-0.5 rounded-full text-[9px] font-bold transition ${selectedCategory === 'tools'
                            ? 'bg-white dark:bg-[#167D8D] text-[#071B2B] dark:text-[#EEEEEE] shadow-sm'
                            : 'text-[#071B2B]/60 dark:text-[#B9E4E8]/70'
                            }`}
                        >
                          Tools
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCategory('accessories');
                            setActiveItemIndex(0);
                          }}
                          className={`px-2 py-0.5 rounded-full text-[9px] font-bold transition ${selectedCategory === 'accessories'
                            ? 'bg-white dark:bg-[#167D8D] text-[#071B2B] dark:text-[#EEEEEE] shadow-sm'
                            : 'text-[#071B2B]/60 dark:text-[#B9E4E8]/70'
                            }`}
                        >
                          Gear
                        </button>
                      </div>
                    </div>

                    {/* Featured Vector Graphic Card */}
                    <div className="rounded-2xl bg-[#EEEEEE]/90 dark:bg-[#071B2B]/80 border border-[#167D8D]/20 p-2.5 text-center space-y-1">
                      <div className="w-24 h-24 mx-auto flex items-center justify-center transition-transform duration-300 hover:scale-105">
                        {activeItem.renderGraphic()}
                      </div>
                      <div className="text-xs font-black text-[#071B2B] dark:text-[#EEEEEE] truncate">
                        {activeItem.name}
                      </div>
                      <div className="text-[9px] text-[#071B2B]/65 dark:text-[#B9E4E8]/75 truncate">
                        {activeItem.stats} &bull; {activeItem.warranty}
                      </div>
                    </div>

                    {/* 4-Tile Quick Switcher Row */}
                    <div className="grid grid-cols-4 gap-1.5">
                      {filteredItems.map((item, idx) => {
                        const isSelected = activeItem.id === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveItemIndex(idx)}
                            className={`p-1.5 rounded-xl text-center transition flex flex-col items-center justify-center gap-0.5 ${isSelected
                              ? 'bg-[#167D8D]/15 dark:bg-[#167D8D]/30 border border-[#167D8D]/50 text-[#167D8D] dark:text-[#B9E4E8] font-bold shadow-sm'
                              : 'bg-white dark:bg-[#0d2a42]/70 border border-[#167D8D]/20 text-[#071B2B]/70 dark:text-[#B9E4E8]/70 hover:bg-[#B9E4E8]/25 dark:hover:bg-[#167D8D]/20'
                              }`}
                          >
                            <div className="w-5 h-5 shrink-0">{item.renderGraphic()}</div>
                            <span className="text-[8px] font-bold truncate max-w-full">
                              {item.name.split(' ')[0]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT IPHONE (Partner Network Preview, Parallax Fan Right on Scroll) */}
            <div
              style={{
                transform: `translate3d(${scrollProgress * 26}px, ${scrollProgress * -16}px, 0) rotate(${4 + scrollProgress * 3}deg)`,
              }}
              className="hidden md:block w-[205px] lg:w-[245px] shrink-0 mb-4 transition-transform duration-75 ease-out will-change-transform origin-bottom-left"
            >
              <div className="rounded-t-[36px] rounded-b-[24px] bg-[#071B2B] p-2 shadow-[0_24px_60px_-15px_rgba(7,27,43,0.3)] ring-1 ring-[#167D8D]/40">
                <div className="rounded-t-[28px] rounded-b-[18px] bg-gradient-to-b from-[#B9E4E8]/40 via-white to-[#EEEEEE] dark:from-[#0b2438] dark:via-[#0b2438] dark:to-[#071B2B] border border-[#167D8D]/25 overflow-hidden h-[310px] lg:h-[340px] flex flex-col">
                  {/* Status Bar + Dynamic Island */}
                  <div className="px-4 pt-2.5 pb-1.5 flex items-center justify-between text-[9px] font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/80">
                    <span>9:54</span>
                    <div className="w-16 h-3.5 rounded-full bg-[#071B2B]" />
                    <div className="flex items-center gap-1">
                      <Wifi className="w-2.5 h-2.5" />
                      <Battery className="w-3 h-3" />
                    </div>
                  </div>

                  {/* Mini Search & Filter Chips */}
                  <div className="px-3 pt-2 space-y-2">
                    <div className="px-2.5 py-1.5 rounded-full bg-white dark:bg-[#071B2B] border border-[#167D8D]/25 flex items-center gap-1.5 text-[9px] text-[#071B2B]/55 dark:text-[#B9E4E8]/70">
                      <Search className="w-3 h-3" />
                      <span className="truncate">Find repair labs...</span>
                    </div>

                    <div className="flex items-center gap-1 overflow-hidden">
                      <span className="px-2 py-0.5 rounded-full bg-[#167D8D] text-[#EEEEEE] text-[8px] font-black shrink-0">
                        Verified
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white dark:bg-[#0d2a42] border border-[#167D8D]/25 text-[#071B2B]/75 dark:text-[#B9E4E8] text-[8px] font-bold shrink-0">
                        OEM Parts
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white dark:bg-[#0d2a42] border border-[#167D8D]/25 text-[#071B2B]/75 dark:text-[#B9E4E8] text-[8px] font-bold shrink-0">
                        60D Plan
                      </span>
                    </div>
                  </div>

                  {/* Nearby Lab Preview Card */}
                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <div className="rounded-2xl bg-gradient-to-br from-[#B9E4E8]/70 via-[#EEEEEE] to-white dark:from-[#0d2a42] dark:via-[#167D8D]/25 dark:to-[#071B2B] border border-[#167D8D]/30 p-3 flex-1 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 dark:bg-[#071B2B] text-[8px] font-bold text-[#071B2B] dark:text-[#EEEEEE] shadow-sm">
                          <MapPin className="w-2.5 h-2.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                          <span>0.8 km</span>
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-[9px] font-black text-[#167D8D] dark:text-[#B9E4E8]">
                          <Star className="w-2.5 h-2.5 fill-current" />
                          <span>5.0</span>
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="text-[11px] font-black text-[#071B2B] dark:text-[#EEEEEE]">
                          Apex Micro Lab
                        </div>
                        <div className="text-[9px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 leading-snug">
                          OLED &amp; Board IC Specialists &bull; Direct WhatsApp Booking
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Soft Bottom Atmospheric Vignette Fade (Blending Lower Phone Edges into Features) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-[#EEEEEE] via-[#EEEEEE]/85 to-transparent dark:from-[#071B2B] dark:via-[#071B2B]/85 dark:to-transparent z-30"
          />
        </div>

        {/* Bottom Bridge Label + Feature Trio leading into How SmartFix Works */}
        <ScrollReveal delay={100}>
          <div className="relative z-30 mt-20 sm:mt-28 lg:mt-32 text-center space-y-6 sm:space-y-8">
            <p className="text-xs font-bold text-[#167D8D] dark:text-[#B9E4E8]/80 tracking-wide">
              Our Top Notch Features
            </p>

            <div className="rounded-3xl bg-white/85 dark:bg-[#0b2438]/90 border border-[#071B2B]/10 dark:border-[#167D8D]/30 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 text-left shadow-sm">
              <div className="p-4 rounded-2xl bg-[#EEEEEE]/70 dark:bg-[#071B2B]/80 border border-[#071B2B]/10 dark:border-[#167D8D]/25 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#B9E4E8]/70 dark:bg-[#167D8D]/25 text-[#071B2B] dark:text-[#B9E4E8] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#071B2B] dark:text-[#EEEEEE]">
                    45-Min Express Diagnostics
                  </h4>
                  <p className="text-[11px] text-[#071B2B]/65 dark:text-[#B9E4E8]/70">
                    Rapid screen &amp; battery care.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#EEEEEE]/70 dark:bg-[#071B2B]/80 border border-[#071B2B]/10 dark:border-[#167D8D]/25 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#167D8D]/15 dark:bg-[#167D8D]/30 text-[#167D8D] dark:text-[#B9E4E8] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#071B2B] dark:text-[#EEEEEE]">
                    60-Day Warranty Protection
                  </h4>
                  <p className="text-[11px] text-[#071B2B]/65 dark:text-[#B9E4E8]/70">
                    100% Genuine OEM parts.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#EEEEEE]/70 dark:bg-[#071B2B]/80 border border-[#071B2B]/10 dark:border-[#167D8D]/25 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#071B2B]/10 dark:bg-[#B9E4E8]/15 text-[#071B2B] dark:text-[#B9E4E8] flex items-center justify-center shrink-0">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#071B2B] dark:text-[#EEEEEE]">
                    Direct Lab Connection
                  </h4>
                  <p className="text-[11px] text-[#071B2B]/65 dark:text-[#B9E4E8]/70">
                    Zero middleman markup.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}