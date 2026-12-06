'use client';

import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function AdminCompleteRepairModal({ isOpen, onClose, job, onCompleted }) {
  const [finalAmount, setFinalAmount] = useState(job?.final_amount || job?.estimated_cost || '');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !job) return null;

  const billAmount = Number(finalAmount) || 0;
  const isReferred = !!job.seller_id;
  const sellerCommission = isReferred ? Math.round(billAmount * 0.02) : 0;
  const platformFee = Math.round(billAmount * 0.01);
  const adminRemaining = billAmount - sellerCommission - platformFee;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (billAmount <= 0) {
      setError('Please enter a valid bill amount greater than 0');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await onCompleted(job.id, billAmount, notes.trim());
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to complete repair');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#071B2B]/60 dark:bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white dark:bg-[#0b2438] border border-[#167D8D]/20 dark:border-[#167D8D]/35 rounded-3xl max-w-lg w-full p-4 sm:p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95">
        <div className="flex justify-between items-center border-b border-[#167D8D]/20 dark:border-[#167D8D]/30 pb-3">
          <div>
            <h3 className="text-base font-extrabold text-[#071B2B] dark:text-white">Complete Repair &amp; Calculate 2% Commission</h3>
            <p className="text-xs text-[#071B2B]/60 dark:text-[#B9E4E8]/75 font-mono mt-0.5">
              Ticket: {job.ticket_id} &bull; {job.device_brand} {job.device_model}
            </p>
          </div>
          <button onClick={onClose} className="text-[#071B2B]/60 hover:text-[#071B2B] dark:text-[#B9E4E8]/75 dark:hover:text-white text-xl font-bold">&times;</button>
        </div>

        {error && (
          <div className="bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 p-3 rounded-xl text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1">Final Repair Bill Amount (₹)</label>
            <input
              type="number"
              required
              min="1"
              value={finalAmount}
              onChange={(e) => setFinalAmount(e.target.value)}
              placeholder="e.g. 2000"
              className="w-full px-4 py-2.5 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/35 rounded-xl text-[#071B2B] dark:text-white font-bold text-base focus:outline-none focus:border-[#167D8D]"
            />
          </div>

          {/* Realistic 3-Way Revenue & Commission Split */}
          <div className="bg-[#EEEEEE] dark:bg-[#071B2B] p-4 rounded-2xl border border-[#167D8D]/20 dark:border-[#167D8D]/30 space-y-2">
            <div className="text-[11px] font-black uppercase tracking-wider text-[#071B2B]/60 dark:text-[#B9E4E8]/75 flex items-center justify-between">
              <span>Automated 3-Way Revenue Split</span>
              <span className="text-[10px] text-[#167D8D] dark:text-[#B9E4E8] font-bold">Standard Platform Model</span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-[#071B2B]/70 dark:text-[#EEEEEE]/85">Referring Partner:</span>
              <span className="font-semibold text-[#071B2B] dark:text-white">{job.seller_name || 'Direct / Walk-in Customer'}</span>
            </div>

            {isReferred && (
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#071B2B]/70 dark:text-[#EEEEEE]/85">Seller Referral Commission (2%):</span>
                <span className="font-bold text-[#167D8D] dark:text-[#B9E4E8]">₹{sellerCommission.toLocaleString('en-IN')}</span>
              </div>
            )}

            <div className="flex justify-between items-center text-xs">
              <span className="text-[#071B2B]/70 dark:text-[#EEEEEE]/85">Super Admin Platform Commission (1%):</span>
              <span className="font-bold text-[#167D8D] dark:text-[#B9E4E8]">₹{platformFee.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between items-center text-xs pt-1.5 border-t border-[#167D8D]/20 dark:border-[#167D8D]/30">
              <span className="text-[#071B2B] dark:text-white font-bold">Workshop Net Payout ({isReferred ? '97%' : '99%'}):</span>
              <span className="font-black text-[#167D8D] dark:text-[#B9E4E8] text-sm">₹{adminRemaining.toLocaleString('en-IN')}</span>
            </div>

            <p className="text-[10px] text-[#071B2B]/60 pt-1">
              {isReferred 
                ? 'The 2% referral fee will be credited to the seller wallet with status PENDING for settlement.' 
                : 'Direct customer walk-in (no seller referral fee deducted).'}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 mb-1">Technician Notes / Replacement Parts</label>
            <textarea
              rows="2"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Replacement parts installed, touch and display fully tested"
              className="w-full px-3 py-2 bg-[#EEEEEE] dark:bg-[#071B2B] border border-[#167D8D]/20 dark:border-[#167D8D]/35 rounded-xl text-xs text-[#071B2B] dark:text-white focus:outline-none focus:border-[#167D8D]"
            />
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-[#071B2B]/80 dark:text-[#EEEEEE]/85 hover:bg-[#EEEEEE] dark:hover:bg-[#0d2a42]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-xl text-xs font-bold bg-[#167D8D] hover:bg-[#126876] text-white shadow-lg flex items-center space-x-1"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{loading ? 'Recording...' : 'Confirm & Record Final Bill'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
