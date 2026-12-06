'use client';

import React, { useState } from 'react';
import { Calculator, Percent, Sparkles, TrendingUp, Store, Wrench, ShieldCheck } from 'lucide-react';

export default function CommissionCalculator({ initialAmount = 2500 }) {
  const [amount, setAmount] = useState(initialAmount);

  const billAmount = Math.max(0, Number(amount) || 0);
  const sellerCommission = Math.round(billAmount * 0.02);
  const superAdminCommission = Math.round(billAmount * 0.01);
  const adminRemaining = billAmount - sellerCommission - superAdminCommission;

  const presets = [1000, 2500, 5000, 8000, 12000];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#167D8D]/25 dark:border-[#167D8D]/35 bg-gradient-to-b from-white to-[#EEEEEE] dark:from-[#0b2438] dark:to-[#071B2B] p-5 sm:p-6 shadow-xl dark:shadow-2xl backdrop-blur-xl">
      {/* Background ambient glow */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#167D8D]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[#B9E4E8]/25 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#071B2B]/10 dark:border-[#B9E4E8]/15">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#071B2B] to-[#167D8D] flex items-center justify-center text-[#EEEEEE] font-black shadow-lg shadow-[#167D8D]/20">
              <Calculator className="w-5 h-5 text-[#EEEEEE]" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm font-black text-[#071B2B] dark:text-[#EEEEEE]">Automated 3-Way Revenue &amp; Commission Splitter</h3>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#167D8D]/15 text-[#167D8D] dark:text-[#B9E4E8] border border-[#167D8D]/30 flex items-center gap-1">
                  <Percent className="w-3 h-3" />
                  <span>1% Super Admin &bull; 2% Seller</span>
                </span>
              </div>
              <p className="text-[11px] text-[#071B2B]/65 dark:text-[#B9E4E8]/75 mt-0.5">
                Calculate automatic 1% Super Admin platform fee and 2% seller referral payout on completed repair billing.
              </p>
            </div>
          </div>

          {/* Quick presets */}
          <div className="flex items-center gap-1.5 self-start sm:self-auto">
            <span className="text-[11px] text-[#071B2B]/60 dark:text-[#B9E4E8]/70 font-medium mr-1 hidden lg:inline">Presets:</span>
            {presets.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setAmount(val)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition border ${
                  amount === val
                    ? 'bg-[#167D8D] text-[#EEEEEE] border-[#B9E4E8]/40 shadow-sm'
                    : 'bg-white dark:bg-[#071B2B] border-[#167D8D]/25 dark:border-[#167D8D]/35 text-[#071B2B]/70 dark:text-[#B9E4E8]/75 hover:text-[#071B2B] dark:hover:text-[#EEEEEE] hover:border-[#167D8D]'
                }`}
              >
                ₹{val >= 1000 ? `${val / 1000}k` : val}
              </button>
            ))}
          </div>
        </div>

        {/* Input & Live Results Display */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Bill Input Card */}
          <div className="bg-[#EEEEEE]/90 dark:bg-[#071B2B]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-2xl p-4 space-y-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#071B2B]/70 dark:text-[#B9E4E8]/80">
              Final Repair Bill (₹)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-base font-black text-[#167D8D] dark:text-[#B9E4E8]">₹</span>
              <input
                type="number"
                min="0"
                step="100"
                value={amount}
                onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
                className="w-full pl-8 pr-3 py-2 bg-white dark:bg-[#0b2438] border border-[#167D8D]/30 rounded-xl text-lg font-black text-[#071B2B] dark:text-[#EEEEEE] focus:outline-none focus:border-[#167D8D] font-mono shadow-inner"
              />
            </div>
            <input
              type="range"
              min="500"
              max="15000"
              step="100"
              value={Math.min(15000, Math.max(500, amount))}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-1.5 bg-[#B9E4E8] dark:bg-[#0b2438] rounded-lg appearance-none cursor-pointer accent-[#167D8D]"
            />
          </div>

          {/* Super Admin 1% Result Card */}
          <div className="bg-gradient-to-br from-[#B9E4E8]/35 to-white dark:from-[#0d2a42] dark:to-[#071B2B] border border-[#167D8D]/30 rounded-2xl p-4 flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#167D8D]/15 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-bold text-[#071B2B] dark:text-[#B9E4E8]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                <span>Super Admin (1%)</span>
              </div>
              <span className="text-[10px] bg-[#167D8D]/15 text-[#167D8D] dark:text-[#B9E4E8] font-black px-1.5 py-0.5 rounded border border-[#167D8D]/30">
                Platform Cut
              </span>
            </div>
            <div className="mt-2">
              <div className="text-2xl sm:text-3xl font-black text-[#071B2B] dark:text-[#EEEEEE] tracking-tight">
                ₹{superAdminCommission.toLocaleString('en-IN')}
              </div>
              <p className="text-[10px] text-[#071B2B]/65 dark:text-[#B9E4E8]/75 mt-0.5">Platform tech convenience fee</p>
            </div>
          </div>

          {/* Seller 2% Result Card */}
          <div className="bg-gradient-to-br from-[#B9E4E8]/55 to-white dark:from-[#167D8D]/25 dark:to-[#071B2B] border border-[#167D8D]/35 rounded-2xl p-4 flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#B9E4E8]/25 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-bold text-[#167D8D] dark:text-[#B9E4E8]">
                <Store className="w-3.5 h-3.5" />
                <span>Seller Referral (2%)</span>
              </div>
              <span className="text-[10px] bg-[#167D8D]/15 text-[#167D8D] dark:text-[#B9E4E8] font-black px-1.5 py-0.5 rounded border border-[#167D8D]/30">
                Automatic
              </span>
            </div>
            <div className="mt-2">
              <div className="text-2xl sm:text-3xl font-black text-[#167D8D] dark:text-[#B9E4E8] tracking-tight">
                ₹{sellerCommission.toLocaleString('en-IN')}
              </div>
              <p className="text-[10px] text-[#071B2B]/65 dark:text-[#B9E4E8]/75 mt-0.5">Credited to referring partner store</p>
            </div>
          </div>

          {/* Admin 97% Result Card */}
          <div className="bg-gradient-to-br from-[#071B2B]/10 to-white dark:from-[#0b2438] dark:to-[#071B2B] border border-[#071B2B]/20 dark:border-[#B9E4E8]/25 rounded-2xl p-4 flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#167D8D]/15 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-bold text-[#071B2B] dark:text-[#EEEEEE]">
                <Wrench className="w-3.5 h-3.5 text-[#167D8D] dark:text-[#B9E4E8]" />
                <span>Admin Workshop (97%)</span>
              </div>
              <span className="text-[10px] bg-[#071B2B] dark:bg-[#B9E4E8] text-[#EEEEEE] dark:text-[#071B2B] font-black px-1.5 py-0.5 rounded">
                Net Take-Home
              </span>
            </div>
            <div className="mt-2">
              <div className="text-2xl sm:text-3xl font-black text-[#071B2B] dark:text-[#EEEEEE] tracking-tight">
                ₹{adminRemaining.toLocaleString('en-IN')}
              </div>
              <p className="text-[10px] text-[#071B2B]/65 dark:text-[#B9E4E8]/75 mt-0.5">Net income after 1% Super Admin &amp; 2% Seller</p>
            </div>
          </div>

        </div>

        {/* Visual Split Ratio Bar */}
        <div className="space-y-1.5 pt-1">
          <div className="flex flex-wrap justify-between text-[11px] font-bold text-[#071B2B]/70 dark:text-[#B9E4E8]/80 gap-2">
            <span className="text-[#071B2B] dark:text-[#EEEEEE]">1% Super Admin Platform Cut (₹{superAdminCommission})</span>
            <span className="text-[#167D8D] dark:text-[#B9E4E8]">2% Seller Referral Payout (₹{sellerCommission})</span>
            <span className="text-[#071B2B] dark:text-[#EEEEEE]">97% Workshop Operating Income (₹{adminRemaining})</span>
          </div>
          <div className="h-2.5 w-full bg-[#B9E4E8]/40 dark:bg-[#071B2B] rounded-full overflow-hidden flex border border-[#167D8D]/30">
            <div style={{ width: '1%' }} className="h-full bg-[#071B2B] dark:bg-[#EEEEEE]" title="1% Super Admin Platform Fee" />
            <div style={{ width: '2%' }} className="h-full bg-[#B9E4E8]" title="2% Seller Referral" />
            <div style={{ width: '97%' }} className="h-full bg-gradient-to-r from-[#167D8D] to-[#071B2B] dark:to-[#B9E4E8]" title="97% Admin Take-Home" />
          </div>
        </div>

      </div>
    </div>
  );
}
