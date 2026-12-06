'use client';

import React, { useRef, useEffect } from 'react';
import { 
  X, Printer, ShieldCheck, CheckCircle2, QrCode, Smartphone, 
  Calendar, User, Store, Award, Download, Share2
} from 'lucide-react';

export default function InvoiceWarrantyModal({ isOpen, onClose, job }) {
  const printRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !job) return null;

  const repairDate = job.created_at ? new Date(job.created_at) : new Date();
  const completedDate = job.updated_at ? new Date(job.updated_at) : new Date();
  
  // Calculate 60-Day Warranty Expiry
  const warrantyExpiryDate = new Date(completedDate);
  warrantyExpiryDate.setDate(warrantyExpiryDate.getDate() + 60);

  const finalAmount = Number(job.final_amount || job.estimated_cost || 0);
  const taxRate = 0.18; // 18% GST (standard Indian electronics tax)
  const baseAmount = Math.round((finalAmount / (1 + taxRate)) * 100) / 100;
  const gstAmount = Math.round((finalAmount - baseAmount) * 100) / 100;
  const cgst = Math.round((gstAmount / 2) * 100) / 100;
  const sgst = Math.round((gstAmount / 2) * 100) / 100;

  const invoiceNumber = `INV-${job.ticket_id || '0000'}`;
  const warrantyNumber = `WRN-${job.ticket_id ? job.ticket_id.replace('REP-', '') : '0000'}-${completedDate.getFullYear()}`;

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const handleWhatsAppShare = () => {
    if (typeof window === 'undefined' || !job.customer_phone) return;
    const phone = job.customer_phone.replace(/\D/g, '');
    const cleanPhone = phone.startsWith('91') ? phone : `91${phone}`;
    const text = `Hello ${job.customer_name}! Your device (${job.device_brand} ${job.device_model}) repair is completed at SmartFix Hub.
Ticket: ${job.ticket_id}
Bill Amount: ₹${finalAmount}
Warranty: 60-Day SmartFix Warranty (Valid till ${warrantyExpiryDate.toLocaleDateString('en-IN')})
Track & Verify: ${window.location.origin}/track?ticket=${job.ticket_id}`;
    
    window.open(`https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#071B2B]/60 dark:bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-150"
    >
      
      {/* Modal Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-white text-[#071B2B] rounded-3xl shadow-2xl overflow-hidden my-6 border border-[#167D8D]/20 animate-in zoom-in-95 duration-200"
      >
        
        {/* Top Control Bar (Screen Only - Hidden in Print) */}
        <div className="print:hidden p-4 bg-[#EEEEEE] dark:bg-[#0b2438] text-[#071B2B] dark:text-white flex items-center justify-between border-b border-[#167D8D]/20 dark:border-[#167D8D]/30">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#167D8D] dark:text-[#B9E4E8]" />
            <span className="text-xs sm:text-sm font-black tracking-wide">
              Official Tax Invoice &amp; 60-Day Warranty Certificate
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="px-3 py-1.5 bg-[#167D8D] hover:bg-[#126876] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition shadow"
              title="Share invoice summary on WhatsApp"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="px-3 py-1.5 bg-[#071B2B] hover:bg-[#167D8D] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition shadow"
              title="Print document or save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[#071B2B]/60 hover:text-[#071B2B] dark:text-[#B9E4E8]/75 dark:hover:text-white rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE INVOICE & WARRANTY BODY */}
        <div ref={printRef} className="p-6 sm:p-8 space-y-6 text-[#071B2B] font-sans">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start border-b border-[#167D8D]/20 pb-5 gap-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#071B2B] text-white font-black flex items-center justify-center text-sm shadow">
                  S
                </div>
                <h1 className="text-xl font-black text-[#071B2B] tracking-tight">SmartFix Hub</h1>
              </div>
              <p className="text-xs text-[#071B2B]/60 font-medium mt-1">
                {job.shop_name || 'Authorized Mobile Repair Network Center'}
              </p>
              <p className="text-[11px] text-[#071B2B]/45">
                GSTIN: 27AABCS1429B1Z8 &bull; Verified Hyperlocal Workshop
              </p>
            </div>

            <div className="text-left sm:text-right text-xs space-y-1">
              <div className="inline-block px-2.5 py-1 rounded bg-[#EEEEEE] font-mono font-bold text-[#071B2B]">
                {invoiceNumber}
              </div>
              <div className="text-[11px] text-[#071B2B]/60">
                Date: {completedDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </div>
              <div className="text-[11px] text-[#167D8D] font-bold uppercase">
                Payment Status: Fully Settled
              </div>
            </div>
          </div>

          {/* Customer & Device Meta Grid */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-[#EEEEEE] border border-[#167D8D]/20 text-xs">
            <div>
              <div className="text-[10px] font-bold text-[#071B2B]/45 uppercase tracking-wider">Customer Details</div>
              <div className="font-bold text-[#071B2B] mt-0.5">{job.customer_name}</div>
              <div className="text-[#071B2B]/70 font-mono">{job.customer_phone}</div>
              {job.seller_name && (
                <div className="text-[11px] text-[#167D8D] font-semibold mt-1">
                  Partner Referral: {job.seller_name}
                </div>
              )}
            </div>

            <div>
              <div className="text-[10px] font-bold text-[#071B2B]/45 uppercase tracking-wider">Device &amp; Ticket Info</div>
              <div className="font-bold text-[#071B2B] mt-0.5">{job.device_brand} {job.device_model}</div>
              <div className="text-[#071B2B]/70 font-mono font-bold">Ticket: {job.ticket_id}</div>
              <div className="text-[11px] text-[#071B2B]/60 truncate mt-0.5">
                Issue: {job.problem_description}
              </div>
            </div>
          </div>

          {/* Itemized Service Bill Table */}
          <div className="overflow-x-auto rounded-xl border border-[#167D8D]/20">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#EEEEEE] text-[#071B2B]/80 font-bold border-b border-[#167D8D]/20">
                <tr>
                  <th className="py-2.5 px-3">Service &amp; Genuine Component Replacement</th>
                  <th className="py-2.5 px-3 text-right">Taxable</th>
                  <th className="py-2.5 px-3 text-right">Amount (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#071B2B]/10 font-medium text-[#071B2B]">
                <tr>
                  <td className="py-3 px-3">
                    <div className="font-bold text-[#071B2B]">
                      Hardware Component Replacement &amp; Diagnostics
                    </div>
                    <div className="text-[11px] text-[#071B2B]/60">
                      {job.problem_description} &bull; OEM Grade Replacement
                    </div>
                  </td>
                  <td className="py-3 px-3 text-right font-mono">18% GST</td>
                  <td className="py-3 px-3 text-right font-mono font-bold">₹{baseAmount.toFixed(2)}</td>
                </tr>
              </tbody>
              <tfoot className="bg-[#EEEEEE] text-xs border-t border-[#167D8D]/20">
                <tr>
                  <td colSpan="2" className="py-1.5 px-3 text-right text-[#071B2B]/60">Subtotal:</td>
                  <td className="py-1.5 px-3 text-right font-mono">₹{baseAmount.toFixed(2)}</td>
                </tr>
                <tr>
                  <td colSpan="2" className="py-1.5 px-3 text-right text-[#071B2B]/60">CGST (9%):</td>
                  <td className="py-1.5 px-3 text-right font-mono">₹{cgst.toFixed(2)}</td>
                </tr>
                <tr>
                  <td colSpan="2" className="py-1.5 px-3 text-right text-[#071B2B]/60">SGST (9%):</td>
                  <td className="py-1.5 px-3 text-right font-mono">₹{sgst.toFixed(2)}</td>
                </tr>
                <tr className="border-t border-[#167D8D]/30 font-black text-[#071B2B] text-sm">
                  <td colSpan="2" className="py-2.5 px-3 text-right">Total Final Bill:</td>
                  <td className="py-2.5 px-3 text-right font-mono text-[#071B2B]">
                    ₹{finalAmount.toLocaleString('en-IN')}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* 60-DAY DIGITAL WARRANTY CERTIFICATE */}
          <div className="rounded-2xl p-5 bg-gradient-to-br from-[#167D8D]/10 via-[#167D8D]/10 to-[#B9E4E8]/20 border-2 border-[#167D8D]/40 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              
              <div className="space-y-1.5 flex-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#167D8D]/20 text-[#071B2B] font-black text-[10px] uppercase tracking-wider border border-[#167D8D]/30">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>SmartFix 60-Day Limited Warranty</span>
                </div>
                
                <h3 className="text-base font-black text-[#071B2B]">
                  Hardware &amp; Repair Quality Guarantee
                </h3>
                
                <p className="text-[11px] text-[#071B2B]/70 leading-relaxed">
                  This device repair is guaranteed against component defects and touch issues for <strong>60 days</strong> from the completion date. If any installed component fails under normal usage, visit the workshop for a zero-cost replacement.
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-mono">
                  <div>
                    <span className="text-[#071B2B]/45 text-[10px] block">Warranty Code:</span>
                    <strong className="text-[#071B2B]">{warrantyNumber}</strong>
                  </div>
                  <div>
                    <span className="text-[#071B2B]/45 text-[10px] block">Valid Until:</span>
                    <strong className="text-[#071B2B]">
                      {warrantyExpiryDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </strong>
                  </div>
                </div>
              </div>

              {/* QR Verification Seal */}
              <div className="p-3 bg-white rounded-xl border border-[#167D8D]/20 text-center shadow-sm shrink-0 self-center sm:self-auto">
                <div className="w-16 h-16 bg-[#071B2B] text-white rounded-lg flex flex-col items-center justify-center p-1 mx-auto">
                  <QrCode className="w-10 h-10 text-white" />
                </div>
                <div className="text-[9px] font-bold text-[#071B2B]/60 uppercase mt-1">
                  Scan to Verify
                </div>
              </div>

            </div>

            <div className="mt-4 pt-3 border-t border-[#167D8D]/20 text-[10px] text-[#071B2B]/60 flex flex-col sm:flex-row justify-between gap-1">
              <span>* Excludes accidental liquid ingress, severe physical drops, or unauthorized opening.</span>
              <span className="font-semibold text-[#071B2B]/80">SmartFix Trust Protocol &bull; ISO-9001 Grade</span>
            </div>
          </div>

          {/* Footer Sign-off */}
          <div className="pt-4 border-t border-[#167D8D]/20 flex flex-col sm:flex-row justify-between items-center text-[11px] text-[#071B2B]/45 gap-3">
            <div>
              Thank you for trusting <strong>SmartFix Hub</strong> for your smartphone care!
            </div>
            <div className="text-center sm:text-right">
              <div className="text-[#071B2B] font-bold">Authorized Workshop Signature</div>
              <div className="text-[10px] text-[#071B2B]/45">Digitally Verified &bull; SmartFix Platform</div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
