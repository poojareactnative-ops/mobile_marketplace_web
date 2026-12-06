'use client';

import React, { useEffect, useState, useId } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  MessageSquare,
  Megaphone,
  ArrowRight,
  RotateCw,
  ArrowUpRight,
} from 'lucide-react';
import { supabaseService } from '../services/supabaseService';
import { formatWhatsAppPhone } from '../utils/productImages';
import { ScrollReveal } from './ScrollReveal';

const SHOWCASE_PARTNERS = [
  {
    id: 'showcase-01',
    isShowcase: true,
    shopName: 'Apex Micro Lab',
    ownerName: 'Arjun Nair',
    promoTitle: 'Board-Level IC & OLED Restoration',
    promoDescription:
      'Specialized micro-soldering bay for Apple & flagship Android logic boards, Face ID flex calibration, and laser back-glass replacement.',
    phone: '+91 98450 22110',
    ownerEmail: 'apex@smartfixhub.com',
    address: 'Indiranagar 100ft Rd, Bengaluru',
    socialLinks: { website: 'https://smartfixhub.com' },
  },
  {
    id: 'showcase-02',
    isShowcase: true,
    shopName: 'VoltFix Studio',
    ownerName: 'Rohan Kulkarni',
    promoTitle: '45-Min Express Display & Battery Lab',
    promoDescription:
      'OEM grade OLED panels, calibrated TrueTone display programming, and certified 60-day battery warranty diagnostics.',
    phone: '+91 98450 33418',
    ownerEmail: 'voltfix@smartfixhub.com',
    address: 'Koramangala 4th Block, Bengaluru',
    socialLinks: { instagram: 'https://instagram.com' },
  },
  {
    id: 'showcase-03',
    isShowcase: true,
    shopName: 'CircuitCraft Care',
    ownerName: 'Vikram Menon',
    promoTitle: 'Water Damage & Data Recovery Hub',
    promoDescription:
      'Ultrasonic PCB cleaning, NAND/UFS storage chip diagnostics, and dead-device recovery with cleanroom thermal rework.',
    phone: '+91 98450 44890',
    ownerEmail: 'circuitcraft@smartfixhub.com',
    address: 'Jayanagar 3rd Block, Bengaluru',
    socialLinks: { website: 'https://smartfixhub.com' },
  },
  {
    id: 'showcase-04',
    isShowcase: true,
    shopName: 'NovaTech Repairs',
    ownerName: 'Kabir Sharma',
    promoTitle: 'Certified Hinge & Foldable Specialist',
    promoDescription:
      'Precision repair bay for foldables, charging port flex assemblies, camera OIS module calibration, and tempered UV protection.',
    phone: '+91 98450 55621',
    ownerEmail: 'novatech@smartfixhub.com',
    address: 'HSR Layout Sector 2, Bengaluru',
    socialLinks: { instagram: 'https://instagram.com' },
  },
];

const AVATAR_THEMES = [
  {
    stageBg: 'from-[#B9E4E8] via-[#EEEEEE] to-[#167D8D]/30 dark:from-[#167D8D]/50 dark:via-[#0b2438] dark:to-[#071B2B]',
    hair: '#071B2B',
    hairAccent: '#167D8D',
    skin: '#f2b895',
    skinShadow: '#d99672',
    outfit: '#167D8D',
    outfitAccent: '#B9E4E8',
    style: 'ponytail',
  },
  {
    stageBg: 'from-[#EEEEEE] via-[#B9E4E8]/70 to-[#167D8D]/25 dark:from-[#0b2438] dark:via-[#167D8D]/35 dark:to-[#071B2B]',
    hair: '#071B2B',
    hairAccent: '#167D8D',
    skin: '#f3b793',
    skinShadow: '#d79570',
    outfit: '#071B2B',
    outfitAccent: '#B9E4E8',
    style: 'quiff',
  },
  {
    stageBg: 'from-[#B9E4E8]/85 via-[#B9E4E8]/45 to-[#EEEEEE] dark:from-[#167D8D]/45 dark:via-[#0b2438] dark:to-[#071B2B]',
    hair: '#071B2B',
    hairAccent: '#167D8D',
    skin: '#e5a47e',
    skinShadow: '#c7835c',
    outfit: '#167D8D',
    outfitAccent: '#EEEEEE',
    style: 'glasses',
  },
  {
    stageBg: 'from-[#B9E4E8]/60 via-[#EEEEEE] to-[#B9E4E8]/90 dark:from-[#071B2B] dark:via-[#0b2438] dark:to-[#167D8D]/40',
    hair: '#071B2B',
    hairAccent: '#167D8D',
    skin: '#d99166',
    skinShadow: '#b87148',
    outfit: '#0b2438',
    outfitAccent: '#167D8D',
    style: 'bob',
  },
];

function PartnerAvatarArt({ variant = 0 }) {
  const palette = AVATAR_THEMES[variant % AVATAR_THEMES.length];
  const uid = useId().replace(/:/g, '');
  const skinId = `skin-${variant}-${uid}`;
  const hairId = `hair-${variant}-${uid}`;

  return (
    <div
      className={`relative w-full aspect-square rounded-2xl bg-gradient-to-br ${palette.stageBg} overflow-hidden border border-[#167D8D]/20 dark:border-[#B9E4E8]/15 shadow-inner flex items-end justify-center`}
    >
      {/* Soft Studio Rim Light */}
      <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full bg-white/45 dark:bg-white/10 blur-2xl pointer-events-none" />

      <svg
        viewBox="0 0 220 220"
        className="w-[88%] h-[88%] drop-shadow-[0_12px_20px_rgba(15,23,42,0.18)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={skinId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette.skin} />
            <stop offset="100%" stopColor={palette.skinShadow} />
          </linearGradient>
          <linearGradient id={hairId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.hair} />
            <stop offset="100%" stopColor={palette.hairAccent} />
          </linearGradient>
        </defs>

        {/* Back hair / aura */}
        {palette.style === 'bob' && (
          <path
            d="M58 106 C56 64, 164 64, 162 106 L168 158 C144 166, 76 166, 52 158 Z"
            fill={`url(#${hairId})`}
          />
        )}
        {palette.style === 'ponytail' && (
          <path
            d="M72 86 C48 92, 46 138, 60 156 L82 146 L138 146 L160 156 C174 138, 172 92, 148 86 Z"
            fill={`url(#${hairId})`}
          />
        )}

        {/* Shoulders / Uniform */}
        <path
          d="M36 220 C36 172, 64 156, 110 156 C156 156, 184 172, 184 220 Z"
          fill={palette.outfit}
        />
        {/* Collar / Lanyard Accent */}
        <path
          d="M84 157 L110 198 L136 157"
          fill="none"
          stroke={palette.outfitAccent}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Neck */}
        <rect
          x="93"
          y="124"
          width="34"
          height="42"
          rx="16"
          fill={`url(#${skinId})`}
        />

        {/* Ears */}
        <circle cx="77" cy="108" r="8.5" fill={palette.skinShadow} />
        <circle cx="143" cy="108" r="8.5" fill={palette.skin} />

        {/* Stylized 3D Pill Head */}
        <rect
          x="78"
          y="64"
          width="64"
          height="78"
          rx="32"
          fill={`url(#${skinId})`}
        />

        {/* Hair Front */}
        {palette.style === 'ponytail' && (
          <>
            <ellipse cx="110" cy="48" rx="22" ry="18" fill={palette.hair} />
            <path
              d="M74 96 C72 60, 148 60, 146 96 C134 78, 116 74, 110 86 C104 74, 86 78, 74 96 Z"
              fill={`url(#${hairId})`}
            />
          </>
        )}
        {palette.style === 'quiff' && (
          <path
            d="M75 94 C72 56, 126 42, 146 66 C154 76, 146 96, 142 94 C132 80, 96 76, 75 94 Z"
            fill={palette.hair}
          />
        )}
        {palette.style === 'glasses' && (
          <path
            d="M76 88 C76 58, 144 58, 144 88 C132 76, 88 76, 76 88 Z"
            fill={palette.hair}
          />
        )}
        {palette.style === 'bob' && (
          <path
            d="M76 92 C78 60, 142 60, 144 92 L124 88 L116 78 L112 88 L76 92 Z"
            fill={palette.hair}
          />
        )}

        {/* Facial Features */}
        <ellipse cx="98" cy="103" rx="3" ry="4" fill="#1e293b" />
        <ellipse cx="122" cy="103" rx="3" ry="4" fill="#1e293b" />
        <path
          d="M110 103 L110 113 Q110 117 106 116"
          fill="none"
          stroke={palette.skinShadow}
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Subtle Cheek Highlight */}
        <circle cx="91" cy="113" r="4.5" fill="#fb7185" opacity="0.25" />
        <circle cx="129" cy="113" r="4.5" fill="#fb7185" opacity="0.25" />

        {/* Tech Glasses / Loupe on variant 2 */}
        {palette.style === 'glasses' && (
          <g stroke="#0f172a" strokeWidth="2.5" fill="rgba(255,255,255,0.22)">
            <rect x="88" y="96" width="19" height="14" rx="4" />
            <rect x="113" y="96" width="19" height="14" rx="4" />
            <line x1="107" y1="102" x2="113" y2="102" />
          </g>
        )}
      </svg>
    </div>
  );
}

function MatrixQrBadge() {
  const cells = [
    1,1,1,0,1,0,1,1,1,
    1,0,1,1,0,1,1,0,1,
    1,1,1,0,1,0,1,1,1,
    0,1,0,1,1,0,0,1,0,
    1,0,1,1,0,1,1,0,1,
    0,1,1,0,1,1,0,1,0,
    1,1,1,0,1,0,1,0,1,
    1,0,1,1,0,1,0,1,1,
    1,1,1,0,1,1,1,0,1,
  ];
  return (
    <div className="p-1.5 rounded-lg bg-white/95 dark:bg-[#071B2B] border border-[#167D8D]/30 shadow-sm shrink-0">
      <div className="grid grid-cols-9 gap-[1.5px] w-11 h-11">
        {cells.map((filled, idx) => (
          <span
            key={idx}
            className={`rounded-[1px] ${
              filled ? 'bg-[#071B2B] dark:bg-[#EEEEEE]' : 'bg-transparent'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function PromotedWorkshopsSection() {
  const [workshops, setWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [flippedIds, setFlippedIds] = useState({});

  useEffect(() => {
    let active = true;

    async function loadWorkshops() {
      try {
        setLoading(true);
        const list = await supabaseService.getPromotedWorkshops();
        if (active) {
          setWorkshops(Array.isArray(list) ? list : []);
        }
      } catch (err) {
        console.warn('Promoted workshops load notice:', err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadWorkshops();
    return () => {
      active = false;
    };
  }, []);

  const toggleFlip = (id) => {
    setFlippedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const displayList = workshops.length > 0 ? workshops : SHOWCASE_PARTNERS;
  const isShowingShowcase = !loading && workshops.length === 0;

  // Alternating tilt & staggered vertical string drops matching the hanging gallery aesthetic
  const hangPresets = [
    { tilt: 'lg:-rotate-2', offset: 'lg:mt-0', cordHeight: 'h-6 sm:h-7' },
    { tilt: 'lg:rotate-1', offset: 'lg:mt-7', cordHeight: 'h-8 sm:h-11' },
    { tilt: 'lg:-rotate-1', offset: 'lg:mt-2', cordHeight: 'h-6 sm:h-8' },
    { tilt: 'lg:rotate-2', offset: 'lg:mt-5', cordHeight: 'h-7 sm:h-10' },
  ];

  const gridColsClass =
    displayList.length === 1
      ? 'max-w-xs mx-auto grid-cols-1'
      : displayList.length === 2
      ? 'max-w-2xl mx-auto grid-cols-1 sm:grid-cols-2'
      : displayList.length === 3
      ? 'max-w-5xl mx-auto grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section
      id="featured-workshops"
      className="scroll-mt-20 py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-[#EEEEEE]/75 dark:bg-[#071B2B] border-b border-[#071B2B]/10 dark:border-[#167D8D]/25 relative overflow-x-clip transition-colors duration-200"
    >
      {/* Soft Studio Horizon Lighting */}
      <div className="absolute inset-0 bg-studio-grid opacity-30 pointer-events-none" />
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[640px] h-72 bg-[#B9E4E8]/35 dark:bg-[#167D8D]/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10 relative z-10">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center space-x-2 bg-white dark:bg-[#0b2438] border border-[#071B2B]/10 dark:border-[#167D8D]/35 px-3.5 py-1 rounded-full text-xs font-semibold text-[#167D8D] dark:text-[#B9E4E8] shadow-sm">
                <Megaphone className="w-3.5 h-3.5" />
                <span>Featured Repair Workshops</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#071B2B] dark:text-[#EEEEEE] tracking-tight">
                Certified Partner Labs &amp; Specialists
              </h2>
              <p className="text-xs sm:text-sm text-[#071B2B]/70 dark:text-[#B9E4E8]/75 leading-relaxed">
                Verified partner technicians suspended on our certified bench roster. Click any pass to flip and inspect specialties, contact details, or message on WhatsApp.
              </p>
            </div>

            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#071B2B] dark:bg-[#167D8D] hover:bg-[#0c2b44] dark:hover:bg-[#126876] text-[#EEEEEE] font-bold text-xs shadow-sm transition self-start md:self-auto shrink-0"
            >
              <span>Promote Your Workshop</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B9E4E8]" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="rounded-3xl bg-white dark:bg-[#0b2438] p-5 border border-[#167D8D]/20 animate-pulse space-y-4 h-[380px]"
              >
                <div className="h-3 bg-[#B9E4E8]/50 dark:bg-[#167D8D]/25 rounded w-1/3" />
                <div className="aspect-square bg-[#EEEEEE] dark:bg-[#071B2B] rounded-2xl" />
                <div className="h-5 bg-[#B9E4E8]/50 dark:bg-[#167D8D]/25 rounded w-2/3" />
                <div className="h-3 bg-[#B9E4E8]/40 dark:bg-[#167D8D]/20 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="relative pt-2">
            {/* Desktop Overhead Curved Hanging Wire */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute -top-2 inset-x-4 h-14 pointer-events-none z-0"
            >
              <svg
                viewBox="0 0 1200 64"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                <path
                  d="M20,10 Q600,48 1180,10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="text-[#167D8D]/35 dark:text-[#B9E4E8]/25"
                />
              </svg>
            </div>

            {/* Hanging Badge Cards Grid */}
            <div className={`grid gap-6 sm:gap-7 ${gridColsClass} relative z-10`}>
              {displayList.map((w, idx) => {
                const isFlipped = Boolean(flippedIds[w.id]);
                const preset = hangPresets[idx % hangPresets.length];
                const badgeNum = String(idx + 1).padStart(2, '0');
                const waPhone = formatWhatsAppPhone(w.phone);

                const socials = [
                  {
                    key: 'instagram',
                    label: 'Instagram',
                    url: w.socialLinks?.instagram,
                    badge:
                      'bg-[#167D8D]/10 text-[#167D8D] dark:text-[#B9E4E8] border-[#167D8D]/25 hover:bg-[#167D8D]/20',
                  },
                  {
                    key: 'facebook',
                    label: 'Facebook',
                    url: w.socialLinks?.facebook,
                    badge:
                      'bg-[#167D8D]/10 text-[#167D8D] dark:text-[#B9E4E8] border-[#167D8D]/25 hover:bg-[#167D8D]/20',
                  },
                  {
                    key: 'youtube',
                    label: 'YouTube',
                    url: w.socialLinks?.youtube,
                    badge:
                      'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25 hover:bg-rose-500/20',
                  },
                  {
                    key: 'website',
                    label: 'Website',
                    url: w.socialLinks?.website,
                    badge:
                      'bg-[#B9E4E8]/45 dark:bg-[#167D8D]/20 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/25 hover:bg-[#167D8D]/25',
                  },
                ].filter((item) => Boolean(item.url));

                return (
                  <ScrollReveal
                    key={w.id}
                    delay={idx * 90}
                    direction="scale"
                    className={`flex flex-col items-center ${preset.offset}`}
                  >
                    {/* Lanyard Clip & Drop Cord */}
                    <div className="flex flex-col items-center pointer-events-none select-none">
                      <span className="hidden lg:block w-2.5 h-2.5 rounded-full bg-[#B9E4E8] dark:bg-[#167D8D] border border-[#167D8D]/60 dark:border-[#B9E4E8]/50 shadow-sm" />
                      <span
                        className={`w-[2px] ${preset.cordHeight} bg-gradient-to-b from-[#167D8D]/40 via-[#167D8D]/60 to-[#071B2B]/50 dark:from-[#B9E4E8]/40 dark:via-[#167D8D]/60 dark:to-[#B9E4E8]/40`}
                      />
                    </div>

                    {/* 3D Flip Badge Outer Container */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => toggleFlip(w.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleFlip(w.id);
                        }
                      }}
                      aria-label={`${w.shopName} certified partner badge. Click to flip for details.`}
                      aria-pressed={isFlipped}
                      className={`group perspective-1200 w-full max-w-[300px] sm:max-w-none cursor-pointer focus:outline-none transition-transform duration-500 ease-out ${
                        isFlipped ? 'lg:rotate-0' : `${preset.tilt} hover:rotate-0`
                      } hover:-translate-y-1.5`}
                    >
                      <div
                        className={`relative w-full h-[390px] sm:h-[405px] transform-style-3d transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isFlipped ? 'rotate-y-180' : ''
                        }`}
                      >
                        {/* ================= FRONT FACE ================= */}
                        <div className="absolute inset-0 backface-hidden rounded-[26px] bg-white dark:bg-[#0b2438] border border-[#167D8D]/25 dark:border-[#167D8D]/40 shadow-[0_20px_45px_-18px_rgba(7,27,43,0.18)] dark:shadow-[0_24px_50px_-18px_rgba(0,0,0,0.75)] p-4 flex flex-col justify-between overflow-hidden">
                          {/* Hover Iridescent Foil Sweep */}
                          <div className="badge-shimmer-sweep pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 dark:via-[#B9E4E8]/15 to-transparent -translate-x-full z-20" />

                          {/* Top Grommet Punch Slot */}
                          <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase tracking-widest text-[#071B2B]/50 dark:text-[#B9E4E8]/60 relative z-10">
                            <span className="truncate">CERTIFIED &bull; LAB</span>
                            <div className="w-6 h-2.5 rounded-full bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/30 shadow-inner shrink-0" />
                            <span>#{badgeNum}</span>
                          </div>

                          {/* Center Portrait Stage */}
                          <div className="my-2.5 relative z-10">
                            <PartnerAvatarArt variant={idx} />
                            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-black bg-white/95 dark:bg-[#071B2B]/90 text-[#167D8D] dark:text-[#B9E4E8] border border-[#167D8D]/35 shadow-sm backdrop-blur-md">
                              <ShieldCheck className="w-2.5 h-2.5" />
                              <span>{w.isShowcase ? 'Sample' : 'Verified'}</span>
                            </span>
                          </div>

                          {/* Name & Specialty */}
                          <div className="space-y-0.5 px-0.5 relative z-10">
                            <h3 className="text-lg font-black text-[#071B2B] dark:text-[#EEEEEE] tracking-tight truncate">
                              {w.shopName}
                            </h3>
                            <p className="text-[11px] font-medium text-[#071B2B]/65 dark:text-[#B9E4E8]/75 truncate">
                              {w.ownerName} &bull;{' '}
                              <span className="text-[#167D8D] dark:text-[#B9E4E8] font-semibold">
                                {w.promoTitle || 'Certified Repair Hub'}
                              </span>
                            </p>
                          </div>

                          {/* Bottom Action Divider */}
                          <div className="pt-2.5 mt-2 border-t border-[#071B2B]/10 dark:border-[#B9E4E8]/10 flex items-center justify-between px-0.5 relative z-10">
                            <span className="text-[9px] font-mono font-black uppercase tracking-widest text-[#071B2B]/60 dark:text-[#B9E4E8]/75 group-hover:text-[#071B2B] dark:group-hover:text-[#EEEEEE] transition">
                              View Profile
                            </span>
                            <span className="w-6 h-6 rounded-full bg-[#071B2B] dark:bg-[#B9E4E8] text-[#EEEEEE] dark:text-[#071B2B] flex items-center justify-center shadow-sm group-hover:scale-110 transition">
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>

                        {/* ================= BACK FACE (IRIDESCENT HOLO) ================= */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[26px] badge-holo border border-[#167D8D]/30 dark:border-[#B9E4E8]/20 shadow-[0_24px_55px_-18px_rgba(7,27,43,0.28)] dark:shadow-[0_24px_55px_-15px_rgba(0,0,0,0.85)] p-4 flex flex-col justify-between overflow-hidden text-[#071B2B] dark:text-[#EEEEEE]">
                          {/* Subtle Hologram Foil Diagonal Sheen */}
                          <div className="badge-shimmer-sweep pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 dark:via-[#B9E4E8]/15 to-transparent -translate-x-full z-20" />

                          {/* Top Row */}
                          <div className="space-y-3 relative z-10">
                            <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase tracking-widest text-[#071B2B]/70 dark:text-[#B9E4E8]/85">
                              <span>PROFILE / #{badgeNum}</span>
                              <div className="w-6 h-2.5 rounded-full bg-white/80 dark:bg-[#071B2B]/80 border border-[#167D8D]/30 shadow-inner" />
                              <span className="inline-flex items-center gap-1 text-[#071B2B] dark:text-[#EEEEEE]">
                                <RotateCw className="w-3 h-3" />
                                <span>Flip</span>
                              </span>
                            </div>

                            {/* Mini Identity Header */}
                            <div className="flex items-center gap-2.5">
                              <div className="w-9 h-9 rounded-full overflow-hidden border border-white/80 dark:border-[#B9E4E8]/30 shadow-sm shrink-0">
                                <PartnerAvatarArt variant={idx} />
                              </div>
                              <div className="min-w-0">
                                <div className="text-sm font-black text-[#071B2B] dark:text-[#EEEEEE] truncate leading-tight">
                                  {w.shopName}
                                </div>
                                <div className="text-[10px] font-semibold text-[#071B2B]/70 dark:text-[#B9E4E8]/85 truncate">
                                  {w.ownerName} &bull; Partner Lab
                                </div>
                              </div>
                            </div>

                            {/* Specialty Description */}
                            <p className="text-[11px] text-[#071B2B]/80 dark:text-[#EEEEEE]/85 leading-relaxed line-clamp-3 font-medium">
                              {w.promoDescription ||
                                w.promoTitle ||
                                'Verified local smartphone repair center offering OEM spare parts & 60-day warranty.'}
                            </p>

                            {/* Contact Stack */}
                            <div className="pt-2 border-t border-[#071B2B]/15 dark:border-[#B9E4E8]/15 space-y-1.5 text-[10px]">
                              <div className="font-mono font-bold uppercase tracking-wider text-[#071B2B]/60 dark:text-[#B9E4E8]/70 text-[9px]">
                                Direct Contact &amp; Bench
                              </div>
                              {w.phone && (
                                <a
                                  href={`tel:${w.phone}`}
                                  onClick={(e) => e.stopPropagation()}
                                  className="flex items-center gap-1.5 text-[#071B2B] dark:text-[#EEEEEE] hover:text-[#167D8D] dark:hover:text-[#B9E4E8] font-semibold transition"
                                >
                                  <Phone className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8] shrink-0" />
                                  <span className="font-mono truncate">{w.phone}</span>
                                </a>
                              )}
                              {w.ownerEmail && (
                                <a
                                  href={`mailto:${w.ownerEmail}`}
                                  onClick={(e) => e.stopPropagation()}
                                  className="flex items-center gap-1.5 text-[#071B2B]/80 dark:text-[#EEEEEE]/85 hover:text-[#167D8D] dark:hover:text-[#B9E4E8] transition"
                                >
                                  <Mail className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8] shrink-0" />
                                  <span className="truncate">{w.ownerEmail}</span>
                                </a>
                              )}
                              {w.address && (
                                <div className="flex items-start gap-1.5 text-[#071B2B]/80 dark:text-[#EEEEEE]/85">
                                  <MapPin className="w-3 h-3 text-[#167D8D] dark:text-[#B9E4E8] shrink-0 mt-0.5" />
                                  <span className="line-clamp-1">{w.address}</span>
                                </div>
                              )}
                            </div>

                            {/* Social Pills */}
                            {socials.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {socials.slice(0, 3).map((s) => (
                                  <a
                                    key={s.key}
                                    href={s.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9px] font-bold border transition ${s.badge}`}
                                  >
                                    <span>{s.label}</span>
                                    <ExternalLink className="w-2.5 h-2.5" />
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Bottom Row: Action CTA + QR Matrix (matching flipped badge reference) */}
                          <div className="pt-2 border-t border-[#071B2B]/15 dark:border-[#B9E4E8]/15 flex items-end justify-between gap-2 relative z-10">
                            <div className="min-w-0 space-y-1">
                              {w.isShowcase ? (
                                <Link
                                  href="/register"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#071B2B] dark:bg-[#B9E4E8] text-[#EEEEEE] dark:text-[#071B2B] font-black text-[10px] shadow-sm hover:opacity-90 transition"
                                >
                                  <span>Claim Spot</span>
                                  <ArrowRight className="w-3 h-3" />
                                </Link>
                              ) : waPhone ? (
                                <a
                                  href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                                    `Hello ${w.shopName}! I found your workshop on SmartFix Hub and would like to inquire about a phone repair.`
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#167D8D] hover:bg-[#071B2B] text-[#EEEEEE] font-black text-[10px] shadow-sm transition"
                                >
                                  <MessageSquare className="w-3 h-3 fill-current" />
                                  <span>WhatsApp</span>
                                </a>
                              ) : (
                                <span className="text-[10px] font-bold text-[#071B2B]/75 dark:text-[#B9E4E8]">
                                  Verified Workshop
                                </span>
                              )}
                              <div className="text-[9px] font-mono text-[#071B2B]/60 dark:text-[#B9E4E8]/70 truncate">
                                SMARTFIX CERTIFIED
                              </div>
                            </div>

                            <div className="flex flex-col items-center gap-0.5 shrink-0">
                              <MatrixQrBadge />
                              <span className="text-[7px] font-mono font-bold uppercase tracking-widest text-[#071B2B]/60 dark:text-[#B9E4E8]/70">
                                Scan QR
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom Caption Bar matching reference micro-typography */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-widest text-[#071B2B]/50 dark:text-[#B9E4E8]/60">
          <span>
            {isShowingShowcase
              ? 'Showcase preview • Promoted workshops appear here automatically'
              : `${displayList.length} Certified Partner Lab${displayList.length === 1 ? '' : 's'} Active`}
          </span>
          <span>Hover to shimmer &bull; Click / Tap to flip</span>
        </div>
      </div>
    </section>
  );
}
