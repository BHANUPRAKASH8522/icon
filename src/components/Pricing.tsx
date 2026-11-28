import React from 'react';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { buildDirectWhatsAppChatUrl } from '../utils/whatsapp';

interface PricingProps {
  onOpenBooking: () => void;
}

const packages = [
  {
    num: '01',
    tier: 'TIER 01',
    name: 'SILVER',
    price: '1,999',
    sub: '40 SECONDS · 2 HOURS COVERAGE',
    specs: [
      '40-Second High-Energy 4K Reel',
      '2 Hours Dedicated On-Site Coverage',
      'Same-Day Delivery (Before Event Ends)',
      'Beat-Synced to Trending Instagram Audio',
      'Vertical 9:16 Optimized for Viral Reach',
      'Direct Mobile Cloud Drop Link'
    ],
    offer: '₹199/- OFF ON MORE THAN 1 REEL',
    isPopular: false,
    ctaText: 'BOOK SILVER PACKAGE'
  },
  {
    num: '02',
    tier: 'TIER 02',
    name: 'GOLD',
    price: '2,499',
    sub: 'UP TO 1 MINUTE · 3 HOURS COVERAGE',
    specs: [
      'Up to 1-Minute Full Story Cinematic Reel',
      '3 Hours Extended On-Site Coverage',
      'Same-Day Rapid Delivery Guarantee',
      'Custom Audio Sync & Dynamic Speed Ramping',
      'Vertical 9:16 High-Bitrate 4K Quality',
      'Priority Post-Production Queue'
    ],
    offer: '₹299/- OFF ON MORE THAN 1 REEL',
    isPopular: true,
    ctaText: 'BOOK GOLD PACKAGE'
  }
];

export const Pricing: React.FC<PricingProps> = ({ onOpenBooking }) => {
  return (
    <section id="pricing" className="py-5 sm:py-12 bg-[#FAF7F2] reels-textured-bg relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading with Single Line Subtitle */}
        <div className="text-center max-w-4xl mx-auto mb-4 sm:mb-10">
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#1A1817] tracking-tight uppercase mb-3">
            TRANSPARENT PRICING.
            <br />
            <span className="ig-text-gradient">CHOOSE YOUR PACKAGE.</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-normal leading-relaxed max-w-none sm:whitespace-nowrap text-center">
            Same-day cinematic delivery with zero hidden fees. Built for immediate impact.
          </p>
        </div>

        {/* 50% Advance Booking Policy Banner */}
        <div className="max-w-5xl mx-auto mb-4 sm:mb-8 bg-white border border-[#E8E1D7] rounded-md sm:rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-md bg-[#FAF7F2] border border-[#E8E1D7] flex items-center justify-center text-[#E1306C] font-mono font-bold text-xs shrink-0">
              50%
            </span>
            <div className="text-left">
              <span className="font-heading font-black text-xs sm:text-sm text-[#1A1817] uppercase tracking-wide block">
                ADVANCE BOOKING: 50% PAYMENT REQUIRED TO LOCK YOUR DATE
              </span>
              <p className="text-[11px] text-[#6E6862]">
                Pay 50% advance to confirm your shoot date and reserve our creator crew. Remaining 50% on same-day delivery.
              </p>
            </div>
          </div>
          <span className="shrink-0 px-3 py-1 bg-[#FAF7F2] border border-[#E8E1D7] text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1817] rounded">
            50% Advance Required
          </span>
        </div>

        {/* 2 Clean Maximalist Cards Matching Site Aesthetics */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-6 max-w-5xl mx-auto">
          {packages.map((pkg) => (
            <div
              key={pkg.num}
              className={`bg-white border rounded-sm sm:rounded-lg p-3 sm:p-8 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 relative shadow-xs sm:shadow-[0_2px_8px_rgba(26,24,23,0.03)] hover:shadow-[0_8px_20px_rgba(26,24,23,0.06)] ${pkg.isPopular ? 'border-[#E1306C]/70 ring-1 ring-[#E1306C]/30' : 'border-[#E8E1D7] hover:border-[#1A1817]'
                }`}
            >
              {/* Optional Popular Flag */}
              {pkg.isPopular && (
                <div className="absolute top-2 right-2 sm:top-4 sm:right-6">
                  <span className="inline-flex items-center gap-1 text-[8px] sm:text-[10px] font-mono font-bold tracking-widest uppercase ig-gradient text-white px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-xs sm:rounded-sm shadow-sm">
                    <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    POPULAR
                  </span>
                </div>
              )}

              {/* Top Step / Tier Header */}
              <div>
                <div className="flex items-center justify-between border-b border-[#E8E1D7] pb-2 sm:pb-3 mb-2 sm:mb-6">
                  <span className="text-[9px] sm:text-[11px] font-mono font-bold tracking-widest text-[#1A1817]">
                    {pkg.tier}
                  </span>
                  <span className={`w-1.5 h-1.5 rounded-full ${pkg.isPopular ? 'bg-[#E1306C]' : 'bg-[#1A1817]/30'} group-hover:bg-[#1A1817] transition-colors`}></span>
                </div>

                {/* Maximalist Typography Headline & Price */}
                <div className="mb-2 sm:mb-6">
                  <div className="flex items-baseline justify-between gap-1 flex-wrap mb-1 sm:mb-2">
                    <h3 className="font-heading font-black text-xl sm:text-5xl text-[#1A1817] uppercase tracking-tighter leading-none group-hover:tracking-tight transition-all duration-300">
                      {pkg.name}.
                    </h3>
                    <div className="flex items-baseline gap-0.5">
                      <span className="font-heading font-black text-lg sm:text-5xl text-[#1A1817] tracking-tight">
                        ₹{pkg.price}
                      </span>
                      <span className="text-[9px] sm:text-[11px] font-mono text-[#6E6862] uppercase tracking-wider">
                        /reel
                      </span>
                    </div>
                  </div>

                  {/* Subline specs in mono */}
                  <div className="text-[9px] sm:text-xs font-mono font-bold text-[#E1306C] tracking-wider uppercase mb-1.5 sm:mb-3 line-clamp-1">
                    {pkg.sub}
                  </div>

                  {/* Multi-Reel Special Offer Strip */}
                  <div className="p-1.5 sm:p-3 rounded-xs sm:rounded-md bg-[#FAF7F2] border border-[#E8E1D7] flex items-center justify-between">
                    <span className="text-[8px] sm:text-[10px] font-mono uppercase text-[#6E6862] font-semibold">Multi-Reel</span>
                    <span className="text-[9px] sm:text-xs font-mono font-black text-[#1A1817] tracking-tight">
                      ✦ {pkg.offer}
                    </span>
                  </div>

                  {/* 50% Advance Booking Label */}
                  <div className="mt-1 sm:mt-2 p-1.5 sm:p-2.5 rounded-xs sm:rounded-md bg-[#FAF7F2] border border-[#E1306C]/30 flex items-center justify-between">
                    <span className="text-[8px] sm:text-[10px] font-mono uppercase text-[#6E6862] font-semibold">Advance</span>
                    <span className="text-[9px] sm:text-xs font-mono font-bold text-[#E1306C] uppercase">
                      50% Pay
                    </span>
                  </div>
                </div>

                {/* Features Specs List — visible on sm+ */}
                <div className="hidden sm:block space-y-2.5 py-3 border-t border-[#E8E1D7]">
                  {pkg.specs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs text-[#1A1817]">
                      <span className="w-4 h-4 rounded-sm bg-[#F2EDE4] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-[#1A1817]" />
                      </span>
                      <span className="leading-tight">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons & Bottom Marker */}
              <div className="pt-2 sm:pt-6 mt-2 sm:mt-6 border-t border-[#E8E1D7] space-y-2 sm:space-y-3">
                <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3">
                  <button
                    onClick={() => onOpenBooking()}
                    className={`w-full py-2 sm:py-3.5 px-2 sm:px-5 rounded-xs sm:rounded-md font-bold text-[9px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-1 transition-all duration-200 cursor-pointer shadow-xs sm:shadow-sm ${pkg.isPopular
                        ? 'ig-gradient text-white ig-glow active:scale-[0.99]'
                        : 'bg-[#1A1817] text-white hover:bg-[#333] active:scale-[0.99]'
                      }`}
                  >
                    <span>Book</span>
                    <ArrowUpRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                  </button>
                  <a
                    href={`${buildDirectWhatsAppChatUrl()}&text=Hi%20Icon_Talks!%20I'm%20interested%20in%20the%20${pkg.name}%20Package.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto shrink-0 py-2 sm:py-3.5 px-2 sm:px-4 rounded-xs sm:rounded-md border border-[#E8E1D7] hover:border-[#1A1817] bg-white text-[#1A1817] font-bold text-[9px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-1 transition-colors"
                  >
                    <span>WhatsApp</span>
                  </a>
                </div>

                {/* Bottom Index Marker */}
                <div className="flex items-center justify-between text-[8px] sm:text-[10px] font-mono text-[#6E6862] pt-1">
                  <span className="uppercase tracking-widest font-semibold hidden sm:inline">SAME DAY</span>
                  <span className="font-bold text-[#1A1817]">{pkg.num} / 02</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Studio Note */}
        <p className="text-center text-[11px] font-mono text-[#6E6862] mt-8">
          All shoots include raw clips on request · Priority booking reserved via advance slot lock
        </p>
      </div>
    </section>
  );
};
