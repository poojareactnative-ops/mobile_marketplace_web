'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import RoleGuard from '../../../components/RoleGuard';
import AdminProfileEditor from '../../../components/AdminProfileEditor';
import { ArrowLeft, Megaphone, Wrench } from 'lucide-react';

export default function AdminProfilePage() {
  return (
    <RoleGuard allowedRoles={['ADMIN', 'SUPER_ADMIN']}>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
        <Navbar />

        <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 flex-1">
          {/* Breadcrumb & Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Link href="/admin" className="inline-flex items-center gap-1.5 hover:text-amber-400 transition font-semibold">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Admin Hub</span>
                </Link>
                <span>/</span>
                <span className="text-amber-400 font-bold">Profile &amp; Promotion</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
                <Megaphone className="w-6 h-6 text-amber-400" />
                <span>Admin Profile &amp; Workshop Promotion</span>
              </h1>
              <p className="text-xs text-slate-400">
                Add your promotional title, description, social media links, and up-to-date contact details.
              </p>
            </div>

            <Link
              href="/admin"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition shrink-0"
            >
              <Wrench className="w-3.5 h-3.5 text-amber-400" />
              <span>Open Repair Console</span>
            </Link>
          </div>

          <AdminProfileEditor />
        </main>
      </div>
    </RoleGuard>
  );
}
