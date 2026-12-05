'use client';

import React from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import HowItWorksSection from '../components/HowItWorksSection';
import PromotedWorkshopsSection from '../components/PromotedWorkshopsSection';
import ComingSoonSection from '../components/ComingSoonSection';
import AnimatedFooter from '../components/AnimatedFooter';
import { ScrollProgressBar } from '../components/ScrollReveal';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#EEEEEE] dark:bg-[#071B2B] text-[#071B2B] dark:text-[#EEEEEE] flex flex-col font-sans selection:bg-[#167D8D] selection:text-[#EEEEEE] overflow-x-clip transition-colors duration-200">
      {/* Live Top Scroll Indicator */}
      <ScrollProgressBar />

      {/* 1. Sticky Top Navigation */}
      <Navbar />

      {/* 2. Main Editorial Landing Sections with Uniform Vertical Rhythm */}
      <main className="flex-1 flex flex-col">
        <HeroSection />
        <HowItWorksSection />
        <PromotedWorkshopsSection />
        <ComingSoonSection />
      </main>

      {/* 3. Smart Animated Footer */}
      <AnimatedFooter />
    </div>
  );
}
