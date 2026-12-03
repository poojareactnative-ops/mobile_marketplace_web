'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Store,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  MessageSquare,
  Megaphone,
  ArrowRight,
  User,
} from 'lucide-react';
import { supabaseService } from '../services/supabaseService';
import { formatWhatsAppPhone } from '../utils/productImages';

export default function PromotedWorkshopsSection() {
  const [workshops, setWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <section
      id="featured-workshops"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 relative overflow-hidden transition-colors duration-200"
    >
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-1 rounded-full text-xs font-semibold text-amber-600 dark:text-amber-400">
              <Megaphone className="w-3.5 h-3.5" />
              <span>Featured Repair Workshops</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Certified Partner Labs &amp; Specialists
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Connect directly with verified repair workshop admins, explore their specialties, follow their social channels, or message them on WhatsApp.
            </p>
          </div>

          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs shadow-sm transition self-start md:self-auto shrink-0"
          >
            <span>Promote Your Workshop</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
          </Link>
        </div>

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bento-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800 animate-pulse space-y-4"
              >
                <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
                <div className="h-20 bg-slate-200/70 dark:bg-slate-800/50 rounded-2xl" />
              </div>
            ))}
          </div>
        ) : workshops.length === 0 ? (
          <div className="rounded-3xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-8 sm:p-10 text-center space-y-3 max-w-2xl mx-auto">
            <Store className="w-10 h-10 text-amber-500 mx-auto" />
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Feature Your Repair Workshop Here
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Registered Repair Shop Admins can promote their workshop title, description, social media links, and direct WhatsApp contact from their Admin Profile Console.
            </p>
            <div className="pt-2">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-xs shadow-md"
              >
                <span>Register Workshop Admin</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workshops.map((w) => {
              const socials = [
                { key: 'instagram', label: 'Instagram', url: w.socialLinks?.instagram, badge: 'bg-pink-500/10 text-pink-600 dark:text-pink-300 border-pink-500/25 hover:bg-pink-500/20' },
                { key: 'facebook', label: 'Facebook', url: w.socialLinks?.facebook, badge: 'bg-blue-500/10 text-blue-600 dark:text-blue-300 border-blue-500/25 hover:bg-blue-500/20' },
                { key: 'youtube', label: 'YouTube', url: w.socialLinks?.youtube, badge: 'bg-rose-500/10 text-rose-600 dark:text-rose-300 border-rose-500/25 hover:bg-rose-500/20' },
                { key: 'website', label: 'Website', url: w.socialLinks?.website, badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-300 border-amber-500/25 hover:bg-amber-500/20' },
              ].filter((item) => Boolean(item.url));

              const waPhone = formatWhatsAppPhone(w.phone);

              return (
                <div
                  key={w.id}
                  className="bento-card rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 hover:border-amber-500/40 shadow-xs dark:shadow-xl transition flex flex-col justify-between space-y-5 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-28 h-28 bg-amber-500/10 rounded-bl-full pointer-events-none" />

                  <div className="space-y-4">
                    {/* Top Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-slate-950 flex items-center justify-center shrink-0 shadow-md">
                          <Store className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base font-black text-slate-900 dark:text-white truncate">
                            {w.shopName}
                          </h3>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 truncate">
                            <User className="w-3 h-3 shrink-0" />
                            <span>{w.ownerName}</span>
                          </div>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30 shrink-0">
                        <ShieldCheck className="w-3 h-3" />
                        <span>Verified</span>
                      </span>
                    </div>

                    {/* Promo Title & Description */}
                    <div className="space-y-1.5">
                      <div className="text-xs font-extrabold text-amber-600 dark:text-amber-400">
                        {w.promoTitle || 'Certified Mobile Repair & Diagnostic Center'}
                      </div>
                      {w.promoDescription && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                          {w.promoDescription}
                        </p>
                      )}
                    </div>

                    {/* Contact Details */}
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/80 space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                      {w.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span className="font-mono font-semibold">{w.phone}</span>
                        </div>
                      )}
                      {w.ownerEmail && (
                        <div className="flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          <span className="truncate">{w.ownerEmail}</span>
                        </div>
                      )}
                      {w.address && (
                        <div className="flex items-start gap-2">
                          <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{w.address}</span>
                        </div>
                      )}
                    </div>

                    {/* Social Media Pills */}
                    {socials.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {socials.map((s) => (
                          <a
                            key={s.key}
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold border transition ${s.badge}`}
                          >
                            <span>{s.label}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* WhatsApp Contact Action */}
                  {waPhone && (
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80">
                      <a
                        href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                          `Hello ${w.shopName}! I found your workshop on SmartFix Hub and would like to inquire about a phone repair.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-4 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366] text-emerald-700 dark:text-[#25D366] hover:text-slate-950 font-black text-xs border border-[#25D366]/40 transition flex items-center justify-center gap-2"
                      >
                        <MessageSquare className="w-3.5 h-3.5 fill-current" />
                        <span>Contact Workshop on WhatsApp</span>
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
