import React from 'react';
import { TESTIMONIALS_DATA } from '../data/testimonials';

export const Testimonials: React.FC = () => {
  // Duplicate array to create a seamless infinite loop moving from left to right
  const infiniteReviews = [...TESTIMONIALS_DATA, ...TESTIMONIALS_DATA];

  return (
    <section id="testimonials" className="py-5 sm:py-12 bg-[#FAF7F2] reels-textured-bg relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-4 sm:mb-8">
        
        {/* Section Heading with Single Line Subtitle */}
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#1A1817] tracking-tight uppercase mb-2">
            CLIENT EXPERIENCES.
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-normal leading-relaxed max-w-none sm:whitespace-nowrap text-center">
            Read what couples, event hosts, and college fest heads say about our mobile videography and rapid delivery.
          </p>
        </div>
      </div>

      {/* Carousel Container with Smooth Left & Right Gradient Edge Masks */}
      <div className="relative w-full overflow-hidden select-none py-2">
        {/* Left Smooth Fade Blend Scrim */}
        <div className="absolute left-0 inset-y-0 w-16 sm:w-28 md:w-40 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/80 to-transparent z-20 pointer-events-none"></div>

        {/* Right Smooth Fade Blend Scrim */}
        <div className="absolute right-0 inset-y-0 w-16 sm:w-28 md:w-40 bg-gradient-to-l from-[#FAF7F2] via-[#FAF7F2]/80 to-transparent z-20 pointer-events-none"></div>

        {/* Left-to-Right Moving Carousel */}
        <div className="animate-carousel-reverse gap-4 pl-4 flex items-center">
          {infiniteReviews.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[290px] sm:w-[330px] md:w-[360px] shrink-0 bg-white rounded-md sm:rounded-lg p-5 sm:p-6 border border-[#E8E1D7] flex flex-col justify-between gap-3 group hover:border-[#1A1817] transition-all duration-300 hover:-translate-y-1 shadow-[0_2px_8px_rgba(26,24,23,0.03)] hover:shadow-[0_8px_20px_rgba(26,24,23,0.06)] min-h-[160px]"
            >
              {/* Top Row: Reviewer Info + Official Colored Google Logo */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={item.avatarUrl}
                    alt={item.clientName}
                    loading="lazy"
                    className="w-9 h-9 rounded-full object-cover border border-[#E8E1D7] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-[#1A1817] truncate">
                      {item.clientName}
                    </p>
                    <p className="text-[11px] text-[#6E6862] truncate">
                      {item.occasion} · {item.location}
                    </p>
                  </div>
                </div>

                {/* Official Colored Google Logo */}
                <div className="shrink-0" title="Google Review">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      fill="#EA4335"
                    />
                  </svg>
                </div>
              </div>

              {/* 5-Star Rating + Simple UGC Review Text */}
              <div>
                <div className="text-[#FBBC05] text-xs tracking-wider mb-1" aria-label={`${item.rating} out of 5 stars`}>
                  {'★'.repeat(item.rating)}
                </div>
                <p className="text-xs sm:text-sm text-[#1A1817] font-normal leading-relaxed line-clamp-3">
                  "{item.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
