'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';

export default function GenericProfilePage() {
  const router = useRouter();
  const { user, role, loading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated || !user) {
      router.replace('/login?redirect=/profile');
      return;
    }

    if (role === 'SELLER') {
      router.replace('/seller/profile');
    } else if (role === 'ADMIN') {
      router.replace('/admin/profile');
    } else if (role === 'SUPER_ADMIN') {
      router.replace('/super-admin');
    } else {
      router.replace('/dashboard');
    }
  }, [loading, isAuthenticated, role, user, router]);

  return (
    <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] flex flex-col items-center justify-center text-[#071B2B]/70 dark:text-[#B9E4E8]/75 gap-3 transition-colors duration-200">
      <div className="w-8 h-8 border-4 border-[#167D8D] border-t-transparent rounded-full animate-spin"></div>
      <span className="text-xs font-semibold text-[#071B2B]/60 dark:text-[#B9E4E8]/75">Loading your profile...</span>
    </div>
  );
}
