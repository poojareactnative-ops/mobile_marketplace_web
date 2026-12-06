'use client';

import React, { useState, useEffect } from 'react';
import {
  Store,
  User,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  Globe,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Share2,
  Eye,
  MessageSquare,
  Save,
  Megaphone,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { supabaseService } from '../services/supabaseService';
import { useAuth } from '../context/AuthContext';
import { formatWhatsAppPhone } from '../utils/productImages';

function ensureHttpUrl(url) {
  const trimmed = String(url || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export default function AdminProfileEditor({ onSaved }) {
  const { user, updateUserSession } = useAuth();

  const [form, setForm] = useState({
    shopId: null,
    shopName: '',
    name: '',
    phone: '',
    email: '',
    shopAddress: '',
    promoTitle: '',
    promoDescription: '',
    isPromoted: true,
    socialLinks: {
      instagram: '',
      facebook: '',
      youtube: '',
      website: '',
    },
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      if (!user?.id) return;
      try {
        setLoading(true);
        setError('');
        const data = await supabaseService.getAdminProfile(user.id);
        if (!active) return;

        if (data) {
          setForm({
            shopId: data.shopId || user.shopId || null,
            shopName: data.shopName || user.shopName || '',
            name: data.name || user.name || '',
            phone: data.phone || user.phone || '',
            email: data.email || user.email || '',
            shopAddress: data.shopAddress || '',
            promoTitle: data.promoTitle || '',
            promoDescription: data.promoDescription || '',
            isPromoted: data.isPromoted !== false,
            socialLinks: {
              instagram: data.socialLinks?.instagram || '',
              facebook: data.socialLinks?.facebook || '',
              youtube: data.socialLinks?.youtube || '',
              website: data.socialLinks?.website || '',
            },
          });
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Failed to load workshop profile.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();
    return () => {
      active = false;
    };
  }, [user]);

  const handleSocialChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [key]: value,
      },
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.shopName.trim() || !form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      setError('Workshop Name, Owner Name, Contact Phone, and Email are required.');
      return;
    }

    try {
      setSaving(true);
      const updated = await supabaseService.updateAdminProfile(user?.id, {
        ...form,
        socialLinks: {
          instagram: ensureHttpUrl(form.socialLinks.instagram),
          facebook: ensureHttpUrl(form.socialLinks.facebook),
          youtube: ensureHttpUrl(form.socialLinks.youtube),
          website: ensureHttpUrl(form.socialLinks.website),
        },
      });

      setForm((prev) => ({
        ...prev,
        ...updated,
      }));

      updateUserSession({
        name: updated.name,
        email: updated.email,
        phone: updated.phone,
        shopName: updated.shopName,
        shopId: updated.shopId,
      });

      setSuccess('Workshop promotion & contact details saved! Customers can now see your updated card.');
      if (onSaved) onSaved(updated);
    } catch (err) {
      setError(err.message || 'Failed to save workshop profile.');
    } finally {
      setSaving(false);
    }
  };

  const activeSocials = [
    { key: 'instagram', label: 'Instagram', url: ensureHttpUrl(form.socialLinks.instagram), accent: 'border-pink-300 dark:border-pink-500/30 bg-pink-50 dark:bg-pink-500/10 text-pink-700 dark:text-pink-300 hover:bg-pink-100 dark:hover:bg-pink-500/20' },
    { key: 'facebook', label: 'Facebook', url: ensureHttpUrl(form.socialLinks.facebook), accent: 'border-[#167D8D]/35 dark:border-[#B9E4E8]/30 bg-[#B9E4E8]/30 dark:bg-[#167D8D]/20 text-[#071B2B] dark:text-[#B9E4E8] hover:bg-[#B9E4E8]/55 dark:hover:bg-[#167D8D]/30' },
    { key: 'youtube', label: 'YouTube', url: ensureHttpUrl(form.socialLinks.youtube), accent: 'border-rose-300 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-500/20' },
    { key: 'website', label: 'Website', url: ensureHttpUrl(form.socialLinks.website), accent: 'border-[#167D8D]/35 dark:border-[#B9E4E8]/30 bg-[#B9E4E8]/30 dark:bg-[#167D8D]/20 text-[#071B2B] dark:text-[#B9E4E8] hover:bg-[#B9E4E8]/60 dark:hover:bg-[#167D8D]/30' },
  ].filter((item) => Boolean(item.url));

  const waDigits = formatWhatsAppPhone(form.phone);
  const waHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(`Hi ${form.shopName || 'SmartFix Lab'}, I found your workshop profile on SmartFix Hub and need help with my mobile repair.`)}`
    : null;

  if (loading) {
    return (
      <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-12 flex flex-col items-center justify-center gap-3 text-[#071B2B]/70 dark:text-[#B9E4E8]/75">
        <Loader2 className="w-7 h-7 text-[#167D8D] dark:text-[#B9E4E8] animate-spin" />
        <span className="text-xs font-semibold">Loading workshop promotion profile...</span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* LEFT: PROFILE, PROMOTION, SOCIALS & CONTACT FORM */}
      <form
        onSubmit={handleSave}
        className="xl:col-span-7 bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-5 sm:p-7 shadow-xl space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#167D8D]/20 dark:border-[#167D8D]/30">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#167D8D] dark:text-[#B9E4E8] mb-1">
              <Megaphone className="w-3.5 h-3.5" />
              <span>Promote Your Repair Workshop</span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-[#071B2B] dark:text-white">
              Workshop Profile, Social Links &amp; Contact Info
            </h2>
            <p className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-0.5">
              Customize how your repair lab is promoted to customers across SmartFix Hub.
            </p>
          </div>

          <label className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={form.isPromoted}
              onChange={(e) => setForm({ ...form, isPromoted: e.target.checked })}
              className="w-4 h-4 accent-[#167D8D] rounded"
            />
            <span className="text-xs font-bold text-[#071B2B] dark:text-[#EEEEEE]">Show on Landing</span>
          </label>
        </div>

        {error && (
          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/70 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-500 dark:text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-3.5 rounded-2xl bg-[#B9E4E8]/35 dark:bg-[#0b2438] border border-[#167D8D]/25 dark:border-[#167D8D]/60 text-[#071B2B] dark:text-[#B9E4E8] text-xs flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8] shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {/* Section 1: Promotional Headline & Description */}
        <div className="space-y-4">
          <div className="text-xs font-black uppercase tracking-wider text-[#071B2B]/60 dark:text-[#B9E4E8]/75 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
            <span>1. Promotional Pitch</span>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5">
              Promotional Title / Tagline
            </label>
            <input
              type="text"
              maxLength={100}
              value={form.promoTitle}
              onChange={(e) => setForm({ ...form, promoTitle: e.target.value })}
              placeholder="e.g. Same-Day iPhone & Android Micro-Soldering Lab"
              className="w-full px-3.5 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white placeholder-[#071B2B]/45 dark:placeholder-[#B9E4E8]/50 focus:outline-none focus:border-[#167D8D]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5">
              Workshop Description &amp; Specialties
            </label>
            <textarea
              rows={3}
              maxLength={450}
              value={form.promoDescription}
              onChange={(e) => setForm({ ...form, promoDescription: e.target.value })}
              placeholder="Describe your chip-level expertise, OEM display/battery replacements, 60-day warranty, or express pickup services..."
              className="w-full px-3.5 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white placeholder-[#071B2B]/45 dark:placeholder-[#B9E4E8]/50 focus:outline-none focus:border-[#167D8D] leading-relaxed"
            />
            <div className="text-right text-[10px] text-[#071B2B]/60 mt-1">
              {form.promoDescription.length}/450 characters
            </div>
          </div>
        </div>

        {/* Section 2: Contact Details */}
        <div className="space-y-4 pt-4 border-t border-[#167D8D]/20 dark:border-[#167D8D]/30">
          <div className="text-xs font-black uppercase tracking-wider text-[#071B2B]/60 dark:text-[#B9E4E8]/75 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
            <span>2. Contact &amp; Workshop Details</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5">
                Workshop / Shop Name <span className="text-[#167D8D] dark:text-[#B9E4E8]">*</span>
              </label>
              <div className="relative">
                <Store className="w-4 h-4 text-[#071B2B]/45 dark:text-[#B9E4E8]/60 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  value={form.shopName}
                  onChange={(e) => setForm({ ...form, shopName: e.target.value })}
                  placeholder="e.g. Apex Mobile Care Hub"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white focus:outline-none focus:border-[#167D8D]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5">
                Owner / Admin Full Name <span className="text-[#167D8D] dark:text-[#B9E4E8]">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#071B2B]/45 dark:text-[#B9E4E8]/60 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Rahul Verma"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white focus:outline-none focus:border-[#167D8D]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5">
                Contact Phone / WhatsApp <span className="text-[#167D8D] dark:text-[#B9E4E8]">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#071B2B]/45 dark:text-[#B9E4E8]/60 absolute left-3 top-2.5" />
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white font-mono focus:outline-none focus:border-[#167D8D]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5">
                Contact Email <span className="text-[#167D8D] dark:text-[#B9E4E8]">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#071B2B]/45 dark:text-[#B9E4E8]/60 absolute left-3 top-2.5" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="workshop@email.com"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white focus:outline-none focus:border-[#167D8D]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5">
              Workshop Street / Full Address
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#071B2B]/45 dark:text-[#B9E4E8]/60 absolute left-3 top-2.5" />
              <input
                type="text"
                value={form.shopAddress}
                onChange={(e) => setForm({ ...form, shopAddress: e.target.value })}
                placeholder="Shop #12, Tech Plaza, Main Market Road"
                className="w-full pl-9 pr-3 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white focus:outline-none focus:border-[#167D8D]"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Social Media Links */}
        <div className="space-y-4 pt-4 border-t border-[#167D8D]/20 dark:border-[#167D8D]/30">
          <div className="text-xs font-black uppercase tracking-wider text-[#071B2B]/60 dark:text-[#B9E4E8]/75 flex items-center gap-1.5">
            <Share2 className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
            <span>3. Social Media &amp; Web Links</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5">Instagram Profile</label>
              <input
                type="text"
                value={form.socialLinks.instagram}
                onChange={(e) => handleSocialChange('instagram', e.target.value)}
                placeholder="https://instagram.com/yourlab"
                className="w-full px-3.5 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white placeholder-[#071B2B]/45 dark:placeholder-[#B9E4E8]/50 focus:outline-none focus:border-pink-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5">Facebook Page</label>
              <input
                type="text"
                value={form.socialLinks.facebook}
                onChange={(e) => handleSocialChange('facebook', e.target.value)}
                placeholder="https://facebook.com/yourlab"
                className="w-full px-3.5 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white placeholder-[#071B2B]/45 dark:placeholder-[#B9E4E8]/50 focus:outline-none focus:border-[#167D8D]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5">YouTube Channel</label>
              <input
                type="text"
                value={form.socialLinks.youtube}
                onChange={(e) => handleSocialChange('youtube', e.target.value)}
                placeholder="https://youtube.com/@yourlab"
                className="w-full px-3.5 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white placeholder-[#071B2B]/45 dark:placeholder-[#B9E4E8]/50 focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1.5">Website / Portfolio Link</label>
              <div className="relative">
                <Globe className="w-4 h-4 text-[#071B2B]/45 dark:text-[#B9E4E8]/60 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={form.socialLinks.website}
                  onChange={(e) => handleSocialChange('website', e.target.value)}
                  placeholder="https://yourworkshop.com"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-xl text-xs text-[#071B2B] dark:text-white placeholder-[#071B2B]/45 dark:placeholder-[#B9E4E8]/50 focus:outline-none focus:border-[#167D8D]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#167D8D] via-[#167D8D] to-[#071B2B] hover:from-[#071B2B] hover:to-[#167D8D] text-[#EEEEEE] font-black text-xs shadow-xl shadow-[#167D8D]/20 transition flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>{saving ? 'Saving Changes...' : 'Save & Publish Workshop Profile'}</span>
          </button>
        </div>
      </form>

      {/* RIGHT: LIVE PUBLIC CARD PREVIEW */}
      <div className="xl:col-span-5 space-y-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2 text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85">
            <Eye className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
            <span>Live Public Promotion Preview</span>
          </div>
          <span
            className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${
              form.isPromoted
                ? 'bg-[#167D8D]/15 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/30'
                : 'bg-[#B9E4E8]/45 dark:bg-[#0d2a42] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 border-[#167D8D]/30 dark:border-[#167D8D]/35'
            }`}
          >
            {form.isPromoted ? 'Visible on Landing Page' : 'Hidden from Landing'}
          </span>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-white via-[#B9E4E8]/35 to-[#EEEEEE] dark:from-[#0b2438] dark:via-[#0b2438] dark:to-[#071B2B] border border-[#167D8D]/35 dark:border-[#B9E4E8]/30 p-6 shadow-2xl space-y-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#167D8D]/10 rounded-bl-full pointer-events-none" />

          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#167D8D] to-[#071B2B] text-[#EEEEEE] flex items-center justify-center font-black shadow-lg shrink-0">
                <Store className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-[#071B2B] dark:text-white leading-tight">
                  {form.shopName || 'Your Workshop Name'}
                </h3>
                <div className="text-[11px] text-[#071B2B]/70 dark:text-[#B9E4E8]/75 mt-0.5">
                  Managed by <strong className="text-[#071B2B] dark:text-[#EEEEEE]">{form.name || 'Owner Name'}</strong>
                </div>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black bg-[#167D8D]/15 text-[#071B2B] dark:text-[#B9E4E8] border border-[#167D8D]/30 shrink-0">
              <ShieldCheck className="w-3 h-3" />
              <span>Verified</span>
            </span>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-extrabold text-[#167D8D] dark:text-[#B9E4E8]">
              {form.promoTitle || 'Certified Smartphone Repair & Diagnostic Specialist'}
            </div>
            <p className="text-xs text-[#071B2B]/80 dark:text-[#EEEEEE]/85 leading-relaxed">
              {form.promoDescription ||
                'Add a workshop description above to highlight your chip-level capabilities, OEM parts, turnaround speed, and warranty coverage.'}
            </p>
          </div>

          {/* Contact details preview */}
          <div className="p-3.5 rounded-2xl bg-white/90 dark:bg-[#071B2B]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 space-y-2 text-xs text-[#071B2B]/80 dark:text-[#EEEEEE]/85">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8] shrink-0" />
              <span className="font-mono">{form.phone || 'No phone provided'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8] shrink-0" />
              <span className="truncate">{form.email || 'No email provided'}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8] shrink-0 mt-0.5" />
              <span>{form.shopAddress || 'Workshop address not added yet'}</span>
            </div>
          </div>

          {/* Social links preview */}
          {activeSocials.length > 0 && (
            <div className="space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#071B2B]/60">
                Social &amp; Official Links
              </div>
              <div className="flex flex-wrap gap-2">
                {activeSocials.map((s) => (
                  <a
                    key={s.key}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold border transition ${s.accent}`}
                  >
                    <span>{s.label}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {waHref && (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-[#071B2B] font-black text-xs flex items-center justify-center gap-2 shadow-lg transition"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Chat with Workshop on WhatsApp</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
