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
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950 transition-colors duration-200">
        <Navbar />

        <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 flex-1">
          {/* Breadcrumb & Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Link href="/admin" className="inline-flex items-center gap-1.5 hover:text-amber-600 dark:hover:text-amber-400 transition font-semibold">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Admin Hub</span>
                </Link>
                <span>/</span>
                <span className="text-amber-600 dark:text-amber-400 font-bold">Profile &amp; Promotion</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white tracking-tight flex items-center gap-2.5">
                <Megaphone className="w-6 h-6 text-amber-500 dark:text-amber-400" />
                <span>Admin Profile &amp; Workshop Promotion</span>
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Add your promotional title, description, social media links, and up-to-date contact details.
              </p>
            </div>

            <Link
              href="/admin"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold text-xs border border-slate-200 dark:border-slate-700 transition shrink-0"
            >
              <Wrench className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>Open Repair Console</span>
            </Link>
          </div>

          <AdminProfileEditor />
        </main>
      </div>
    </RoleGuard>
  );
}
