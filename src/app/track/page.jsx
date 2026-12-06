'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '../../components/Navbar';
import { supabaseService } from '../../services/supabaseService';
import { 
  Search, Wrench, Smartphone, CheckCircle2, Clock, 
  ShieldCheck, ArrowRight, Store, FileText, Award, Printer, Phone,
  Camera, ZoomIn
} from 'lucide-react';
import InvoiceWarrantyModal from '../../components/InvoiceWarrantyModal';
import ImageLightboxModal from '../../components/ImageLightboxModal';
import AnimatedFooter from '../../components/AnimatedFooter';
import { getWhatsAppRepairTrackingUrl, getRepairJobImages } from '../../utils/productImages';

function TrackPageContent() {
  const searchParams = useSearchParams();
  const ticketQuery = searchParams.get('ticket');

  const [ticketInput, setTicketInput] = useState('');
  const [job, setJob] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState([]);
  const [lightboxTitle, setLightboxTitle] = useState('Device Photos');

  const runTrack = async (idToSearch) => {
    const clean = String(idToSearch || '').trim();
    if (!clean) return;
    try {
      setLoading(true);
      setError('');
      const res = await supabaseService.trackRepair(clean);
      setJob(res);
      setTicketInput(clean);
    } catch (err) {
      setJob(null);
      setError(err.message || 'Ticket not found. Please double check the ID.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (ticketQuery) {
      runTrack(ticketQuery);
    }
  }, [ticketQuery]);

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    runTrack(ticketInput);
  };

  const getStepStatus = (status, stepIndex) => {
    const statusOrder = {
      'PENDING': 0,
      'PENDING_APPROVAL': 0,
      'ACCEPTED': 1,
      'IN_PROGRESS': 2,
      'COMPLETED': 3,
    };
    const current = statusOrder[status] || 0;
    if (current > stepIndex) return 'completed';
    if (current === stepIndex) return 'current';
    return 'upcoming';
  };

  return (
    <main className="w-full min-h-[calc(100vh-4rem)] flex flex-col justify-center relative overflow-hidden bg-[#EEEEEE] dark:bg-[#071B2B] px-4 sm:px-8 lg:px-14 py-10 sm:py-14 flex-1">
      {/* Full-Screen Studio Backdrop */}
      <div className="absolute inset-0 bg-studio-grid opacity-35 dark:opacity-25 pointer-events-none" />
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#B9E4E8]/45 dark:bg-[#167D8D]/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-[#167D8D]/15 dark:bg-[#B9E4E8]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="w-full max-w-[1600px] mx-auto space-y-8 sm:space-y-10 relative z-10">
        {/* Full-Width Header */}
        <div className="text-center max-w-4xl mx-auto space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#0b2438] text-[#167D8D] dark:text-[#B9E4E8] text-xs font-bold border border-[#167D8D]/25 dark:border-[#167D8D]/40 shadow-sm animate-font-reveal">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Public Diagnostic &amp; Bill Portal</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#071B2B] dark:text-[#EEEEEE] tracking-tight leading-[1.08] animate-font-reveal">
            Track Device{' '}
            <span className="bg-gradient-to-r from-[#071B2B] via-[#167D8D] to-[#167D8D] dark:from-[#EEEEEE] dark:via-[#B9E4E8] dark:to-[#167D8D] bg-clip-text text-transparent animate-text-shimmer">
              Repair Ticket
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-[#071B2B]/70 dark:text-[#B9E4E8]/75 max-w-2xl mx-auto leading-relaxed animate-font-reveal-delay-1">
            Enter your repair Ticket ID (e.g. <strong className="font-mono text-[#071B2B] dark:text-[#EEEEEE]">REP-1385</strong>) to view live technician diagnostic stages, intake photos, assigned repair shop, and verified warranty bills.
          </p>
        </div>

        {/* Wide Search Input Box */}
        <form
          onSubmit={handleTrackSubmit}
          className="w-full max-w-5xl mx-auto bg-white/95 dark:bg-[#0b2438]/95 border border-[#071B2B]/10 dark:border-[#167D8D]/40 p-2.5 sm:p-3.5 rounded-3xl flex flex-col sm:flex-row gap-2.5 sm:gap-3 shadow-lg dark:shadow-2xl backdrop-blur-xl animate-font-reveal-delay-2"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={ticketInput}
              onChange={(e) => setTicketInput(e.target.value)}
              placeholder="Enter Ticket ID (e.g. REP-1385)"
              aria-label="Repair Ticket ID"
              className="w-full pl-11 pr-4 py-3 sm:py-3.5 bg-[#EEEEEE]/70 dark:bg-[#071B2B] border border-[#071B2B]/15 dark:border-[#167D8D]/40 rounded-2xl text-xs sm:text-sm font-bold text-[#071B2B] dark:text-[#EEEEEE] uppercase focus:outline-none focus:border-[#167D8D] focus:ring-2 focus:ring-[#167D8D]/25 font-mono tracking-wider shadow-inner placeholder:text-[#071B2B]/40 dark:placeholder:text-[#B9E4E8]/40"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto px-7 py-3 sm:py-3.5 bg-[#167D8D] hover:bg-[#126876] text-[#EEEEEE] rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 shadow-lg shadow-[#167D8D]/25 transition shrink-0 transform active:scale-95"
          >
            <Search className="w-4 h-4" />
            <span>{loading ? 'Searching...' : 'Track Ticket'}</span>
          </button>
        </form>

        {error && (
          <div className="max-w-5xl mx-auto bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 p-4 rounded-2xl text-xs font-medium animate-in fade-in">
            ⚠️ {error}
          </div>
        )}

        {/* Full-Width Live Ticket Cockpit */}
        {job && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-in fade-in zoom-in-95">
            {/* Left / Main Column: Status Stepper, Diagnostics & Photos */}
            <div className="lg:col-span-8 bg-white dark:bg-[#0b2438]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-2xl space-y-6 text-[#071B2B] dark:text-white">
              {/* Top Bar of Ticket */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-[#071B2B]/10 dark:border-[#167D8D]/30 gap-3">
                <div>
                  <span className="font-mono text-[#167D8D] dark:text-[#B9E4E8] font-black text-xs tracking-wider bg-[#167D8D]/10 px-2.5 py-0.5 rounded-full border border-[#167D8D]/20">
                    {job.ticket_id}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#071B2B] dark:text-white mt-1.5">
                    {job.device_brand} {job.device_model}
                  </h2>
                  <div className="text-xs text-[#071B2B]/60 dark:text-[#B9E4E8]/75 mt-0.5">
                    Customer: <strong className="text-[#071B2B] dark:text-[#EEEEEE]">{job.customer_name}</strong> {job.customer_phone && `(${job.customer_phone})`}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 flex-wrap">
                  {job.customer_phone && (
                    <a
                      href={getWhatsAppRepairTrackingUrl({
                        customerPhone: job.customer_phone,
                        customerName: job.customer_name,
                        ticketId: job.ticket_id,
                        deviceBrand: job.device_brand,
                        deviceModel: job.device_model,
                        problemDescription: job.problem_description,
                        shopName: job.shop_name,
                        status: job.status,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-[#25D366]/15 hover:bg-[#25D366] text-[#071B2B] dark:text-[#25D366] hover:text-[#071B2B] font-bold rounded-xl text-xs transition flex items-center gap-1.5 border border-[#25D366]/40 shadow-sm"
                      title="Send Tracking Link via WhatsApp"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.06-2.222-.572-1.828-.757-3.003-2.617-3.094-2.738-.09-.122-.74-1.024-.74-1.953 0-.929.479-1.386.65-1.577.171-.191.373-.239.498-.239.125 0 .25.002.359.007.114.005.267-.043.418.32.155.373.53 1.293.576 1.388.046.096.077.208.016.331-.061.123-.092.2-.183.308-.092.107-.193.24-.275.322-.093.093-.19.194-.082.38.109.186.483.797 1.036 1.29 0.713.636 1.314.833 1.5.926.186.093.295.077.404-.047.109-.123.468-.544.592-.73.125-.187.25-.156.421-.093.171.062 1.089.513 1.276.607.187.094.312.14.359.219.046.078.046.452-.098.857z" />
                      </svg>
                      <span>WhatsApp Link</span>
                    </a>
                  )}

                  <span
                    className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider self-start sm:self-auto border ${
                      job.status === 'COMPLETED'
                        ? 'bg-[#167D8D]/15 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/30 shadow-lg shadow-[#167D8D]/15'
                        : job.status === 'IN_PROGRESS'
                        ? 'bg-[#167D8D]/15 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/30 shadow-lg shadow-[#167D8D]/15'
                        : job.status === 'CANCELLED'
                        ? 'bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-500/30'
                        : 'bg-[#167D8D]/15 text-[#071B2B] dark:text-[#B9E4E8] border-[#167D8D]/30'
                    }`}
                  >
                    {job.status.replace('_', ' ')}
                  </span>
                </div>
              </div>

              {/* Stepper Timeline */}
              <div className="grid grid-cols-4 gap-2 pt-2">
                {[
                  { title: 'Registered', icon: Clock },
                  { title: 'Accepted', icon: Wrench },
                  { title: 'In Repair', icon: Smartphone },
                  { title: 'Completed', icon: CheckCircle2 },
                ].map((step, idx) => {
                  const status = getStepStatus(job.status, idx);
                  const Icon = step.icon;
                  return (
                    <div key={idx} className="text-center space-y-2">
                      <div
                        className={`w-9 h-9 rounded-full mx-auto flex items-center justify-center border-2 transition ${
                          status === 'completed'
                            ? 'bg-[#167D8D] text-[#EEEEEE] border-[#167D8D]/50 shadow'
                            : status === 'current'
                            ? 'bg-[#071B2B] text-white border-[#167D8D]/50 animate-pulse'
                            : 'bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B]/45 dark:text-[#B9E4E8]/45 border-[#167D8D]/20 dark:border-[#167D8D]/30'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div
                        className={`text-[10px] sm:text-xs font-bold ${
                          status === 'completed'
                            ? 'text-[#167D8D] dark:text-[#B9E4E8]'
                            : status === 'current'
                            ? 'text-[#071B2B] dark:text-white'
                            : 'text-[#071B2B]/45 dark:text-[#B9E4E8]/45'
                        }`}
                      >
                        {step.title}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Diagnostic Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#EEEEEE] dark:bg-[#071B2B]/80 p-4 rounded-2xl border border-[#167D8D]/20 dark:border-[#167D8D]/25 space-y-1">
                  <div className="text-[11px] font-bold text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">Reported Issue</div>
                  <div className="text-[#071B2B] dark:text-white font-medium">{job.problem_description}</div>
                </div>

                <div className="bg-[#EEEEEE] dark:bg-[#071B2B]/80 p-4 rounded-2xl border border-[#167D8D]/20 dark:border-[#167D8D]/25 space-y-1">
                  <div className="text-[11px] font-bold text-[#071B2B]/60 dark:text-[#B9E4E8]/75 uppercase tracking-wider">Assigned Repair Center</div>
                  <div className="text-[#071B2B] dark:text-white font-medium flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#167D8D] dark:text-[#B9E4E8]" />
                    <span>{job.shop_name || 'Verified Partner Repair Center'}</span>
                  </div>
                </div>
              </div>

              {/* Verified Device Intake Condition */}
              {job.notes && (
                <div className="p-4 bg-[#EEEEEE] dark:bg-[#071B2B]/90 rounded-2xl border border-[#167D8D]/20 dark:border-[#167D8D]/30 text-xs space-y-1">
                  <div className="text-[10px] font-bold text-[#167D8D] dark:text-[#B9E4E8] uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Device Intake Condition</span>
                  </div>
                  <div className="text-[#071B2B]/80 dark:text-[#EEEEEE]/85 font-mono text-[11px] leading-relaxed">
                    {job.notes}
                  </div>
                </div>
              )}

              {/* Verified Device Intake Condition Photos */}
              {getRepairJobImages(job).length > 0 && (
                <div className="p-4 bg-[#EEEEEE] dark:bg-[#071B2B]/90 rounded-2xl border border-[#167D8D]/20 dark:border-[#167D8D]/30 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <div className="text-[11px] font-bold text-[#167D8D] dark:text-[#B9E4E8] uppercase tracking-wider flex items-center gap-1.5">
                      <Camera className="w-4 h-4" />
                      <span>Verified Device Intake Photos ({getRepairJobImages(job).length})</span>
                    </div>
                    <span className="text-[10px] text-[#071B2B]/60">Tap photo to enlarge</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {getRepairJobImages(job).map((photoUrl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setLightboxImages(getRepairJobImages(job));
                          setLightboxTitle(`${job.ticket_id} • Intake Photo ${idx + 1}`);
                        }}
                        className="relative group aspect-square rounded-xl overflow-hidden border border-[#167D8D]/20 dark:border-[#167D8D]/35 hover:border-[#167D8D] bg-[#EEEEEE] dark:bg-[#0b2438] shadow-sm transition"
                      >
                        <img
                          src={photoUrl}
                          alt={`Intake photo ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                          <span className="p-1.5 rounded-full bg-[#071B2B]/80 text-white shadow">
                            <ZoomIn className="w-4 h-4" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar: Billing & Warranty Actions */}
            <div className="lg:col-span-4 space-y-5">
              <div className="bg-white dark:bg-[#0b2438]/90 border border-[#167D8D]/20 dark:border-[#167D8D]/30 rounded-3xl p-6 shadow-sm dark:shadow-2xl space-y-5">
                <div className="space-y-1">
                  <div className="text-xs text-[#071B2B]/60 dark:text-[#B9E4E8]/75 font-semibold">Total Bill Amount</div>
                  <div className="text-3xl font-black text-[#071B2B] dark:text-white">
                    {job.final_amount
                      ? `₹${Number(job.final_amount).toLocaleString('en-IN')}`
                      : job.estimated_cost
                      ? `₹${job.estimated_cost} (est.)`
                      : 'Diagnostics in progress'}
                  </div>
                  <div className="text-[11px] text-[#071B2B]/60">Includes genuine parts and technician labor</div>
                </div>

                <div className="text-xs text-[#071B2B]/70 dark:text-[#B9E4E8]/75 bg-[#EEEEEE] dark:bg-[#071B2B] px-3.5 py-2.5 rounded-2xl border border-[#167D8D]/20 dark:border-[#167D8D]/30">
                  Referred via: <strong className="text-[#167D8D] dark:text-[#B9E4E8]">{job.seller_name || 'Partner Accessory Store'}</strong>
                </div>

                {job.status === 'COMPLETED' && (
                  <button
                    type="button"
                    onClick={() => setIsInvoiceOpen(true)}
                    className="w-full px-4 py-3 bg-gradient-to-r from-[#167D8D] to-[#071B2B] hover:from-[#071B2B] hover:to-[#167D8D] text-[#EEEEEE] font-black text-xs rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-[#167D8D]/20 transition transform hover:-translate-y-0.5"
                  >
                    <Award className="w-4 h-4 text-[#071B2B]" />
                    <span>View Invoice &amp; 60D Warranty</span>
                  </button>
                )}
              </div>

              {job.status === 'COMPLETED' && (
                <div className="p-5 rounded-3xl bg-[#167D8D]/10 dark:bg-gradient-to-br dark:from-[#0d2a42]/85 dark:to-[#071B2B]/80 border border-[#167D8D]/30 space-y-3 text-xs">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#167D8D]/20 text-[#167D8D] dark:text-[#B9E4E8] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-[#071B2B] dark:text-white">SmartFix 60-Day Protection Active</div>
                      <div className="text-[#071B2B]/70 dark:text-[#B9E4E8]/75 text-[11px] mt-0.5 leading-relaxed">
                        Free component defect replacement valid for 60 days from completion.
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsInvoiceOpen(true)}
                    className="w-full px-3.5 py-2 bg-[#167D8D] hover:bg-[#126876] text-white font-bold rounded-xl text-[11px] border border-[#167D8D] transition"
                  >
                    Verify Certificate
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Invoice & Warranty Certificate Modal */}
      <InvoiceWarrantyModal
        isOpen={isInvoiceOpen}
        onClose={() => setIsInvoiceOpen(false)}
        job={job}
      />

      {/* Fullscreen Image Lightbox Modal */}
      <ImageLightboxModal
        isOpen={lightboxImages.length > 0}
        onClose={() => setLightboxImages([])}
        images={lightboxImages}
        title={lightboxTitle}
      />
    </main>
  );
}

export default function TrackPage() {
  return (
    <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B] dark:text-white flex flex-col font-sans transition-colors duration-200">
      <Navbar />
      <Suspense fallback={
        <div className="flex-1 flex items-center justify-center p-12">
          <div className="w-8 h-8 border-4 border-[#167D8D] border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <TrackPageContent />
      </Suspense>
      <AnimatedFooter />
    </div>
  );
}
