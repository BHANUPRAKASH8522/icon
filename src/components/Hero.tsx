import React from 'react';
import { Play, Sparkles, ChevronRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenShowreel: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenShowreel }) => {
  return (
    <section id="hero" className="relative min-h-[75vh] sm:min-h-screen flex items-center overflow-hidden pt-2 sm:pt-32 md:pt-36 pb-3 sm:pb-16 bg-[#FAF7F2]">
      {/* Background Visual Layer */}
      <div className="absolute top-14 sm:top-16 md:top-20 inset-x-0 bottom-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={SITE_CONFIG.heroPortraitUrl}
          alt="Icon_Talks Creative Studio & Mobile Videographer"
          className="w-full h-full object-cover object-[88%_top] sm:object-[78%_top] filter contrast-[1.04] brightness-[1.01]"
        />

        {/* On mobile: top is transparent so face is centered & clear; cream gradient fades in below face */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FAF7F2]/80 via-40% to-[#FAF7F2] sm:hidden"></div>
        {/* On sm+: left-side scrim only */}
        <div className="absolute inset-y-0 left-0 w-full lg:w-[52%] bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/95 to-transparent hidden sm:block"></div>
      </div>

      {/* Viewfinder Camera Guides (Nudged slightly to frame below navbar) */}
      <div className="absolute top-18 sm:top-20 bottom-6 sm:bottom-8 left-6 sm:left-10 md:left-14 right-6 sm:right-10 md:right-14 pointer-events-none z-10 border border-[#1A1817]/5 hidden md:block">
        {/* Top Left */}
        <div className="viewfinder-corner top-0 left-0 border-t-2 border-l-2 !border-[#E1306C]"></div>
        {/* Top Right */}
        <div className="viewfinder-corner top-0 right-0 border-t-2 border-r-2 !border-[#833AB4]"></div>
        {/* Bottom Left */}
        <div className="viewfinder-corner bottom-0 left-0 border-b-2 border-l-2 !border-[#F56040]"></div>
        {/* Bottom Right */}
        <div className="viewfinder-corner bottom-0 right-0 border-b-2 border-r-2 !border-[#FCAF45]"></div>

        {/* Viewfinder OSD metadata */}
        <div className="absolute top-3.5 left-5 flex items-center gap-3 text-[11px] font-mono tracking-wider text-[#6E6862]">
          <span className="flex items-center gap-1.5 text-[#FD1D1D] font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FD1D1D] animate-ping"></span>
            REC
          </span>
          <span className="text-[#1A1817]/80 font-medium">4K HDR · 60FPS</span>
          <span className="text-[#1A1817]/20">|</span>
          <span className="text-[#F56040] font-semibold uppercase">Andhra &amp; Telangana Coverage</span>
        </div>




      </div>

      {/* Main Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl text-left flex flex-col items-start py-1 sm:py-4 mt-[28vh] sm:mt-6">

          {/* Hero Headline — tighter on mobile */}
          <h1 className="font-heading font-black text-[2.1rem] leading-[0.92] sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter text-[#1A1817] uppercase mb-2 sm:mb-4">
            YOUR MOMENTS.
            <br />
            <span className="ig-text-gradient">OUR FRAMES.</span>
          </h1>

          {/* Subheading — smaller on mobile */}
          <p className="text-xs sm:text-lg text-[#6E6862] font-normal leading-relaxed max-w-sm sm:max-w-xl mb-3 sm:mb-6">
            {SITE_CONFIG.secondaryTagline}
          </p>

          {/* CTA Buttons — simple, small, compact */}
          <div className="flex flex-row items-center justify-start gap-2 sm:gap-3 w-full sm:w-auto mb-3.5 sm:mb-6 flex-wrap">
            <button
              onClick={onOpenBooking}
              className="ig-gradient hover:opacity-95 text-white font-heading font-black text-[10px] sm:text-xs uppercase tracking-wider px-3.5 py-2 sm:px-5 sm:py-2.5 flex items-center justify-center gap-1.5 transition-all duration-200 ig-glow active:scale-95 cursor-pointer rounded-md sm:rounded-lg shadow-md"
            >
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>Book Your Shoot</span>
              <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </button>

            <button
              onClick={onOpenShowreel}
              className="bg-white hover:bg-[#F2EDE4] border border-[#E8E1D7] hover:border-[#1A1817] text-[#1A1817] font-heading font-bold text-[10px] sm:text-xs uppercase tracking-wider px-3.5 py-2 sm:px-5 sm:py-2.5 flex items-center justify-center gap-1.5 transition-all duration-200 shadow-xs cursor-pointer rounded-md sm:rounded-lg group"
            >
              <div className="w-3.5 h-3.5 rounded-full ig-gradient flex items-center justify-center text-white shadow-xs">
                <Play className="w-1.5 h-1.5 fill-white ml-0.5" />
              </div>
              <span className="group-hover:text-[#E1306C] transition-colors">Explore Our Work</span>
            </button>
          </div>

          {/* Stats Strip — 2 cols on mobile, 4 on sm+ */}
          <div className="pt-3 sm:pt-4 border-t border-[#E8E1D7]/80 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 w-full max-w-xs sm:max-w-xl text-left">
            {SITE_CONFIG.stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-start">
                <span className="font-heading font-black text-xl sm:text-2xl text-[#1A1817]">
                  {stat.value}
                </span>
                <span className="text-[11px] ig-text-gradient font-bold tracking-wide">
                  {stat.label}
                </span>
                <span className="text-[10px] text-[#6E6862] font-medium">
                  {stat.sub}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
