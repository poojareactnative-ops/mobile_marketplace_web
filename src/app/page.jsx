'use client';

import React from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import HowItWorksSection from '../components/HowItWorksSection';
import PromotedWorkshopsSection from '../components/PromotedWorkshopsSection';
import ComingSoonSection from '../components/ComingSoonSection';
import AnimatedFooter from '../components/AnimatedFooter';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950 overflow-x-hidden transition-colors duration-200">

      {/* 1. TOP NAVBAR */}
      <Navbar />

      {/* 2. 21ST.DEV HERO-1 ATTRACTIVE HERO SECTION */}
      <HeroSection />

      {/* 3. HOW IT WORKS & REPAIR TRACKER */}
      <HowItWorksSection />

      {/* 4. PROMOTED WORKSHOPS & PARTNER PROFILES */}
      <PromotedWorkshopsSection />

      {/* 5. UPCOMING COMING SOON MODULES */}
      <ComingSoonSection />

      {/* 6. ANIMATED WAVING FOOTER (Matching Reference Design) */}
      <AnimatedFooter />

    </div>
  );
}
