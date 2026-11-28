import React from 'react';
import { OCCASIONS_DATA } from '../data/occasions';

interface OccasionsProps {
  onSelectOccasion: (title: string) => void;
}

export const Occasions: React.FC<OccasionsProps> = ({ onSelectOccasion }) => {
  // Duplicate array to create a seamless infinite loop from right to left
  const infiniteOccasions = [...OCCASIONS_DATA, ...OCCASIONS_DATA];

  return (
    <section id="occasions" className="py-5 sm:py-12 bg-[#F2EDE4]/80 reels-textured-bg relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-4 sm:mb-8">
        
        {/* Section Header with Single Line Subtitle (No buttons, no navigation controls) */}
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#1A1817] tracking-tight uppercase mb-2">
            OCCASIONS WE COVER.
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-normal leading-relaxed max-w-none sm:whitespace-nowrap text-center">
            From intimate celebrations to high-energy cultural fests, we capture every unforgettable moment.
          </p>
        </div>
      </div>

      {/* Full-bleed Infinite Right-to-Left Auto-Scrolling Carousel with Smooth Fade Edges */}
      <div className="relative w-full overflow-hidden select-none py-2">
        {/* Left Smooth Fade Blend Scrim */}
        <div className="absolute left-0 inset-y-0 w-12 sm:w-28 md:w-40 bg-gradient-to-r from-[#F2EDE4] via-[#F2EDE4]/80 to-transparent z-20 pointer-events-none"></div>

        {/* Right Smooth Fade Blend Scrim */}
        <div className="absolute right-0 inset-y-0 w-12 sm:w-28 md:w-40 bg-gradient-to-l from-[#F2EDE4] via-[#F2EDE4]/80 to-transparent z-20 pointer-events-none"></div>

        <div className="animate-carousel-infinite gap-3 sm:gap-4 pl-3 sm:pl-4 flex items-center">
          {infiniteOccasions.map((occ, idx) => (
            <div
              key={`${occ.id}-${idx}`}
              onClick={() => onSelectOccasion(occ.title)}
              className="w-[185px] sm:w-[260px] md:w-[280px] shrink-0 bg-black rounded-md sm:rounded-lg overflow-hidden border border-[#E8E1D7] group cursor-pointer relative aspect-[9/14] hover:border-[#E1306C]/70 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_4px_16px_rgba(26,24,23,0.06)] hover:shadow-[0_12px_28px_rgba(225,48,108,0.18)]"
            >
              {/* Full-bleed Cinematic Occasion Image */}
              <img
                src={occ.imageUrl}
                alt={occ.title}
                className="w-full h-full object-cover filter contrast-[1.08] group-hover:scale-108 transition-transform duration-700 ease-out select-none pointer-events-none"
              />
              
              {/* Dark Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/20 pointer-events-none group-hover:bg-black/10 transition-colors"></div>

              {/* Bottom: Event Theme Name */}
              <div className="absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-4 pointer-events-none text-center">
                <h3 className="font-heading font-black text-sm sm:text-lg text-white uppercase tracking-tight leading-snug drop-shadow-md group-hover:text-[#FCAF45] transition-colors">
                  {occ.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
