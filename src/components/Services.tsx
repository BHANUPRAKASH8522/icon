import React from 'react';
import { ArrowUpRight, Check, Clock } from 'lucide-react';
import { SERVICES_DATA } from '../data/services';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const renderCard = (service: typeof SERVICES_DATA[0]) => (
    <div
      key={service.id}
      className="bg-white border border-[#E8E1D7] rounded-sm sm:rounded-lg overflow-hidden flex flex-col justify-between group hover:border-[#E1306C]/60 transition-all duration-300 hover:-translate-y-1 shadow-xs sm:shadow-[0_4px_16px_rgba(26,24,23,0.05)] hover:shadow-[0_8px_25px_rgba(225,48,108,0.12)]"
    >
      {/* Card Image Header */}
      <div className="relative h-16 sm:h-28 lg:h-36 overflow-hidden">
        <img
          src={service.imageUrl}
          alt={service.title}
          className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>

        {/* Badge — shown on sm+ */}
        <div className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 hidden sm:block">
          <span className="bg-white/95 backdrop-blur-md text-[#1A1817] text-[8px] sm:text-[9px] font-mono font-bold tracking-wider uppercase px-1.5 sm:px-2 py-0.5 rounded-sm border border-[#E8E1D7] flex items-center gap-1 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full ig-gradient"></span>
            {service.badge}
          </span>
        </div>

        {/* Turnaround Badge — shown on sm+ */}
        <div className="absolute bottom-1.5 right-1.5 sm:bottom-2.5 sm:right-2.5 hidden sm:flex items-center gap-1 bg-black/85 backdrop-blur-md px-1.5 sm:px-2 py-0.5 rounded-sm text-white text-[9px] sm:text-[10px] font-mono shadow">
          <Clock className="w-2.5 h-2.5 text-[#F56040]" />
          <span>{service.turnaround}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-1.5 sm:p-3 lg:p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-heading font-black text-[10px] sm:text-xs lg:text-base text-[#1A1817] group-hover:text-[#E1306C] transition-colors mb-0.5 sm:mb-1 leading-tight line-clamp-2">
            {service.title}
          </h3>
          <p className="hidden sm:block text-[11px] text-[#6E6862] leading-relaxed mb-3 font-normal line-clamp-2">
            {service.shortDesc}
          </p>

          {/* Key Features List — shown on lg+ */}
          <ul className="hidden lg:block space-y-1.5 mb-4 border-t border-[#E8E1D7] pt-2.5">
            {service.features.slice(0, 3).map((feat, idx) => (
              <li key={idx} className="flex items-center gap-1.5 text-[10px] text-[#1A1817] font-medium">
                <Check className="w-3 h-3 text-[#E1306C] shrink-0" />
                <span className="truncate">{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Book this service CTA */}
        <button
          onClick={() => onSelectService(service.title)}
          className="w-full mt-1 py-1 sm:py-1.5 lg:py-2 px-1 sm:px-2 bg-[#FAF7F2] hover:ig-gradient text-[#1A1817] hover:text-white font-bold text-[8px] sm:text-[9px] lg:text-[10px] uppercase tracking-wider rounded-xs sm:rounded-md flex items-center justify-center gap-0.5 sm:gap-1 transition-all duration-200 border border-[#E8E1D7] group-hover:border-transparent cursor-pointer group-hover:ig-glow"
        >
          <span>Book</span>
          <ArrowUpRight className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
        </button>
      </div>
    </div>
  );

  return (
    <section id="services" className="py-5 sm:py-12 bg-[#F2EDE4]/80 reels-textured-bg relative">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading with Single Line Subtitle */}
        <div className="text-center max-w-4xl mx-auto mb-4 sm:mb-10">
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#1A1817] tracking-tight uppercase mb-3">
            OUR SERVICES.
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-normal hidden sm:block max-w-none sm:whitespace-nowrap leading-relaxed text-center">
            Cinematic event coverage and instant editing tailored for individuals, couples, college fests, and modern brands.
          </p>
          <p className="text-xs text-[#6E6862] font-normal sm:hidden leading-relaxed">
            Cinematic coverage and instant editing for every occasion.
          </p>
        </div>

        {/* Mobile View: 4 Cards in Line 1, and 4 Cards in Line 2 */}
        <div className="grid lg:hidden grid-cols-4 gap-1.5 sm:gap-3">
          {SERVICES_DATA.slice(0, 8).map(renderCard)}
        </div>

        {/* Desktop View (lg+): Original 5 Top, 5 Down Grid (10 cards total) — completely unchanged */}
        <div className="hidden lg:grid grid-cols-5 gap-4">
          {SERVICES_DATA.map(renderCard)}
        </div>
      </div>
    </section>
  );
};

export default Services;
