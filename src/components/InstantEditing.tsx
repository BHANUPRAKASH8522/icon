import React from 'react';

const instantSteps = [
  {
    num: '01',
    headline: 'CAPTURE',
    sub: 'MOBILE 4K RIG',
    detail: 'High-frame-rate mobile cinematography capturing raw party energy.'
  },
  {
    num: '02',
    headline: 'SYNC',
    sub: 'ON-SITE BEAT CUT',
    detail: 'Live editing room cutting frames directly to trending audio.'
  },
  {
    num: '03',
    headline: 'POST',
    sub: 'SAME-DAY CLOUD DROP',
    detail: 'Final 9:16 vertical reel delivered before your guests leave.'
  }
];

export const InstantEditing: React.FC = () => {
  return (
    <section id="instant-edit" className="py-5 sm:py-12 bg-[#F2EDE4]/80 reels-textured-bg relative overflow-hidden">

      {/* Winking Mascot Sticker — Right, bottom touches top of cards (desktop only) */}
      <div className="hidden sm:flex absolute top-0 right-0 h-[38%] pointer-events-none select-none z-20 items-end overflow-hidden">
        <img
          src="/Winking Thumbs-Up Mascot Sticker.webp"
          alt="Icon Talks Mascot"
          className="h-full w-auto object-contain object-bottom scale-x-[-1] drop-shadow-[0_8px_32px_rgba(26,24,23,0.18)]"
          style={{ maxWidth: '240px' }}
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Single Line Subtitle */}
        <div className="text-center max-w-4xl mx-auto mb-4 sm:mb-10">
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#1A1817] tracking-tight uppercase mb-3">
            YOUR EVENT IS STILL HAPPENING.
            <br />
            <span className="ig-text-gradient">YOUR REEL IS ALREADY READY.</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-normal hidden sm:block max-w-none sm:whitespace-nowrap leading-relaxed text-center">
            We capture, edit, and deliver your content while the energy is still alive. No waiting for weeks.
          </p>
          <p className="text-xs text-[#6E6862] font-normal sm:hidden leading-relaxed">
            Captured, edited, and delivered while the energy is alive.
          </p>
        </div>

        {/* 3 Clean Cards in ONE LINE on mobile */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-4">
          {instantSteps.map((step) => (
            <div
              key={step.num}
              className="bg-white border border-[#E8E1D7] rounded-sm sm:rounded-lg p-2 sm:p-7 flex flex-col justify-between group hover:border-[#1A1817] transition-all duration-300 hover:-translate-y-1 shadow-xs sm:shadow-[0_2px_8px_rgba(26,24,23,0.03)] hover:shadow-[0_8px_20px_rgba(26,24,23,0.06)]"
            >
              {/* Top Step Number Header */}
              <div className="flex items-center justify-between border-b border-[#E8E1D7] pb-1.5 sm:pb-3 mb-2 sm:mb-6">
                <span className="text-[8px] sm:text-[11px] font-mono font-bold tracking-widest text-[#1A1817]">
                  {step.num}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#1A1817]/30 group-hover:bg-[#1A1817] transition-colors"></span>
              </div>

              {/* Maximalist Typography Headline */}
              <div className="my-auto py-1 sm:py-2">
                <h3 className="font-heading font-black text-xs sm:text-4xl md:text-5xl lg:text-6xl text-[#1A1817] uppercase tracking-tighter leading-none mb-1 sm:mb-3 group-hover:tracking-tight transition-all duration-300">
                  {step.headline}.
                </h3>
                <div className="text-[8px] sm:text-xs font-mono font-bold text-[#1A1817] tracking-wider uppercase mb-1 sm:mb-2 line-clamp-1">
                  {step.sub}
                </div>
                <p className="hidden sm:block text-xs text-[#6E6862] leading-relaxed font-normal">
                  {step.detail}
                </p>
              </div>

              {/* Bottom Subtle Index Marker */}
              <div className="pt-2 sm:pt-4 mt-2 sm:mt-6 border-t border-[#E8E1D7] flex items-center justify-between text-[8px] sm:text-[10px] font-mono text-[#6E6862]">
                <span className="uppercase tracking-widest font-semibold hidden sm:inline">DELIVERY</span>
                <span className="font-bold text-[#1A1817]">{step.num}/03</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
