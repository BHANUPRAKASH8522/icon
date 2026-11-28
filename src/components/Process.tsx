import React from 'react';

const steps = [
  {
    num: '01',
    headline: 'BOOK',
    sub: 'DATE & VIBE SYNC',
    detail: 'Lock your date and align style preferences in minutes.'
  },
  {
    num: '02',
    headline: 'SHOOT',
    sub: 'MOBILE 4K HDR',
    detail: 'Cinematic on-site capture with flagship mobile rigs.'
  },
  {
    num: '03',
    headline: 'EDIT',
    sub: 'BEAT-SYNC CUTS',
    detail: 'Color-graded cuts paired with trending audio tracks.'
  },
  {
    num: '04',
    headline: 'DROP',
    sub: 'SAME-DAY DELIVERY',
    detail: 'Post-ready 9:16 reels delivered before the day ends.'
  }
];

export const Process: React.FC = () => {
  return (
    <section id="how-it-works" className="py-5 sm:py-12 bg-[#FAF7F2] reels-textured-bg relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Single Line Subtitle */}
        <div className="text-center max-w-4xl mx-auto mb-4 sm:mb-10">
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#1A1817] tracking-tight uppercase mb-3">
            HOW IT WORKS.
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-normal hidden sm:block max-w-none sm:whitespace-nowrap leading-relaxed text-center">
            From initial booking to ready-to-post cinematic delivery in 4 transparent stages.
          </p>
          <p className="text-xs text-[#6E6862] font-normal sm:hidden leading-relaxed">
            4 clear stages from booking to delivery.
          </p>
        </div>

        {/* 4 Clean Cards in ONE LINE */}
        <div className="grid grid-cols-4 gap-1.5 sm:gap-4">
          {steps.map((step) => (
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
                <span className="uppercase tracking-widest font-semibold hidden sm:inline">PROCESS</span>
                <span className="font-bold text-[#1A1817]">{step.num}/04</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
