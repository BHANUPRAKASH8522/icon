import React from 'react';
import { BookingForm } from './BookingForm';

interface CTAProps {
  onOpenBooking?: () => void;
}

export const CTA: React.FC<CTAProps> = () => {
  return (
    <section id="contact" className="py-5 sm:py-14 bg-[#F2EDE4]/80 reels-textured-bg relative overflow-hidden">
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 bg-grid-warm opacity-30 pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Heading with Single Line Title & Subtitle */}
        <div className="text-center max-w-5xl mx-auto mb-4 sm:mb-10">
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl lg:text-[42px] text-[#1A1817] tracking-tight uppercase mb-2 leading-tight max-w-4xl mx-auto">
            YOUR NEXT BIG MOMENT DESERVES AN ICONIC REEL.
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-normal leading-relaxed max-w-none sm:whitespace-nowrap text-center">
            Let's capture it, create it, and deliver it while the excitement is still alive.
          </p>
        </div>

        {/* 2-Column Layout: Left Side = Smiling Man Pointing Toward the Form | Right Side = Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left Column: Double-Pointing Brand Ambassador PNG pointing directly at the Booking Form (desktop only) */}
          <div className="hidden lg:flex lg:col-span-5 flex-col items-center justify-end relative h-full lg:min-h-[500px]">
            {/* Multi-layered Ambient Radial Glow for cinematic 3D pop */}
            <div className="absolute bottom-2 w-80 h-80 rounded-full bg-gradient-to-tr from-[#E1306C]/20 via-[#F56040]/15 to-[#833AB4]/10 blur-3xl pointer-events-none"></div>

            {/* Double-Pointing Brand Ambassador Cutout — Proportionally fitted to match the exact form height */}
            <img
              src="/Double-Pointing Brand Ambassador Cutout.png"
              alt="Icon_Talks Brand Ambassador Pointing to Booking Form"
              className="w-full h-auto max-h-[540px] sm:max-h-[580px] lg:max-h-[600px] object-contain object-bottom filter drop-shadow-[0_16px_30px_rgba(26,24,23,0.2)] drop-shadow-[0_6px_12px_rgba(225,48,108,0.15)] relative z-10 select-none pointer-events-none scale-110 sm:scale-115 lg:scale-115 origin-bottom transform translate-y-1"
            />
          </div>

          {/* Right Column: Embedded Booking Form Card */}
          <div className="lg:col-span-7 bg-white border border-[#E8E1D7] rounded-md sm:rounded-lg p-5 sm:p-6 shadow-[0_4px_20px_rgba(26,24,23,0.04)] hover:border-[#1A1817] transition-all relative z-10">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
};
