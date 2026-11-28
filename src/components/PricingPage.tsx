import React, { useState } from 'react';
import { ArrowRight, Check, Sparkles, MessageCircle, HelpCircle, ChevronDown, Plus, Film, Clock, Zap, ShieldCheck } from 'lucide-react';
import { buildDirectWhatsAppChatUrl } from '../utils/whatsapp';

interface PricingPageProps {
  onGoToHome: () => void;
  onGoToContact: () => void;
  onOpenBooking: (servicePrefill?: string) => void;
}

const packages = [
  {
    num: '01',
    tier: 'TIER 01',
    name: 'SILVER',
    price: '1,999',
    sub: '40 SECONDS · 2 HOURS COVERAGE',
    summary: 'Tailored for birthdays, intimate gatherings, pre-wedding teasers, and quick festive energy.',
    specs: [
      '40-Second High-Energy 4K Vertical Reel',
      '2 Hours Dedicated On-Site Mobile Shoot',
      'Same-Day Delivery Before Event Wraps Up',
      'Color Graded with Trending Instagram Audio',
      'Vertical 9:16 Format Optimized for Viral Algorithm',
      '1 Complimentary Minor Revision Round',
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
    summary: 'The ultimate choice for weddings, luxury receptions, high-energy college fests, and brand launches.',
    specs: [
      'Up to 1-Minute Full Story Cinematic Reel',
      '3 Hours Extended On-Site Mobile Shoot',
      'Priority Rapid Edit Timeline on Location',
      'Dynamic Speed-Ramping & Custom Sound Design',
      'High-Bitrate 4K 60FPS ProRes Master Quality',
      '2 Complimentary Revision Rounds',
      'All Raw Clip Access Upon Request',
      'Dedicated Cloud Folder + WhatsApp Direct Drop'
    ],
    offer: '₹299/- OFF ON MORE THAN 1 REEL',
    isPopular: true,
    ctaText: 'BOOK GOLD PACKAGE'
  }
];

const addOns = [
  {
    title: 'RAW FOOTAGE ARCHIVE',
    price: '₹499',
    detail: 'Full unedited camera roll dump uploaded to cloud drive within 24 hours.',
    icon: <Film className="w-5 h-5 text-[#E1306C]" />
  },
  {
    title: 'ADDITIONAL COVERAGE HOUR',
    price: '₹799 / hr',
    detail: 'Extend our mobile cinematographers on-site for unexpected ceremony delays.',
    icon: <Clock className="w-5 h-5 text-[#F56040]" />
  },
  {
    title: '30-MIN VIP FLASH CUT',
    price: '₹699',
    detail: 'Emergency priority lane: our editor cuts and drops the reel in under 30 minutes.',
    icon: <Zap className="w-5 h-5 text-[#833AB4]" />
  },
  {
    title: 'EXTRA 15-SEC TEASER STORY',
    price: '₹599',
    detail: 'Secondary vertical micro-cut specifically formatted for WhatsApp & IG Stories.',
    icon: <Plus className="w-5 h-5 text-[#FCAF45]" />
  }
];

const faqs = [
  {
    q: 'How does same-day delivery actually work?',
    a: 'We bring a dedicated mobile editing station right to your venue. While our cinematographer is shooting, footage is transferred wirelessly to our editor who color grades and cuts the reel to trending music in real time. In most cases, your reel is ready before the party ends!'
  },
  {
    q: 'What equipment do you shoot on?',
    a: 'We shoot 100% on flagship mobile camera systems (iPhone 15/16 Pro Max in 4K ProRes Log) with anamorphic glass, manual focus rings, and 3-axis gyro stabilizers. This delivers cinematic depth of field without the bulky intimidation of traditional 5-person camera crews.'
  },
  {
    q: 'How does the multi-reel discount work?',
    a: 'If you book 2 or more reels for your event (e.g., Morning Ceremony Reel + Evening Sangeet Reel), you get ₹199/- off each on Silver and ₹299/- off each on Gold. The discount is automatically applied to your final balance.'
  },
  {
    q: 'Do you require an advance deposit to lock the date?',
    a: 'Yes, a 50% advance payment should be paid to lock your event date on our calendar and reserve our creator crew. The remaining 50% balance is settled upon same-day delivery of your finished reel.'
  },
  {
    q: 'What if our event gets delayed or runs late?',
    a: 'We understand live events are unpredictable! You can easily add extra coverage hours on-site at a flat rate of ₹799/hour by coordinating directly with our team.'
  }
];

export const PricingPage: React.FC<PricingPageProps> = ({ onGoToHome, onGoToContact, onOpenBooking }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="pt-20 sm:pt-24 pb-8 sm:pb-16 min-h-screen bg-[#FAF7F2] reels-textured-bg text-[#1A1817]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#6E6862] mb-3 sm:mb-8">
          <button onClick={onGoToHome} className="hover:text-[#1A1817] underline cursor-pointer">
            Home
          </button>
          <span>/</span>
          <span className="text-[#1A1817] font-bold">Pricing</span>
        </div>

        {/* Page Hero Header */}
        <div className="text-center max-w-4xl mx-auto mb-4 sm:mb-10">
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight mb-3">
            INVESTMENT IN <span className="ig-text-gradient">MEMORIES.</span>
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-normal leading-relaxed max-w-none sm:whitespace-nowrap text-center">
            Every package is shot on flagship mobile rigs, beat-synced on-site, and delivered same-day.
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

        {/* 2 Package Cards */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-6 max-w-5xl mx-auto mb-6 sm:mb-16">
          {packages.map((pkg) => (
            <div
              key={pkg.num}
              className={`bg-white border rounded-sm sm:rounded-lg p-3 sm:p-8 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 relative shadow-xs sm:shadow-[0_2px_8px_rgba(26,24,23,0.03)] hover:shadow-[0_8px_20px_rgba(26,24,23,0.06)] ${
                pkg.isPopular ? 'border-[#E1306C]/70 ring-1 ring-[#E1306C]/30' : 'border-[#E8E1D7] hover:border-[#1A1817]'
              }`}
            >
              {/* Popular Flag */}
              {pkg.isPopular && (
                <div className="absolute top-2 right-2 sm:top-4 sm:right-6">
                  <span className="inline-flex items-center gap-1 text-[8px] sm:text-[10px] font-mono font-bold tracking-widest uppercase ig-gradient text-white px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-xs sm:rounded-sm shadow-sm">
                    <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    POPULAR
                  </span>
                </div>
              )}

              <div>
                {/* Tier Indicator */}
                <div className="flex items-center justify-between border-b border-[#E8E1D7] pb-2 sm:pb-3 mb-2 sm:mb-6">
                  <span className="text-[9px] sm:text-[11px] font-mono font-bold tracking-widest text-[#1A1817]">
                    {pkg.tier}
                  </span>
                  <span className={`w-1.5 h-1.5 rounded-full ${pkg.isPopular ? 'bg-[#E1306C]' : 'bg-[#1A1817]/30'} group-hover:bg-[#1A1817] transition-colors`}></span>
                </div>

                {/* Headline & Price */}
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

                  <div className="text-[9px] sm:text-xs font-mono font-bold text-[#E1306C] tracking-wider uppercase mb-1 sm:mb-2 line-clamp-1">
                    {pkg.sub}
                  </div>

                  <p className="hidden sm:block text-xs text-[#6E6862] leading-relaxed mb-4">
                    {pkg.summary}
                  </p>

                  {/* Multi-Reel Special Offer Strip */}
                  <div className="p-1.5 sm:p-3 rounded-xs sm:rounded-md bg-[#FAF7F2] border border-[#E8E1D7] flex items-center justify-between">
                    <span className="text-[8px] sm:text-[10px] font-mono uppercase text-[#6E6862] font-semibold">Deal</span>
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
                    onClick={() => onOpenBooking(`${pkg.name} Package`)}
                    className={`w-full py-2 sm:py-3.5 px-2 sm:px-5 rounded-xs sm:rounded-md font-bold text-[9px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-1 transition-all duration-200 cursor-pointer shadow-xs sm:shadow-sm ${
                      pkg.isPopular
                        ? 'ig-gradient text-white ig-glow active:scale-[0.99]'
                        : 'bg-[#1A1817] text-white hover:bg-[#333] active:scale-[0.99]'
                    }`}
                  >
                    <span>Book</span>
                    <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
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

                <div className="flex items-center justify-between text-[8px] sm:text-[10px] font-mono text-[#6E6862] pt-1">
                  <span className="uppercase tracking-widest font-semibold hidden sm:inline">SAME-DAY DELIVERY</span>
                  <span className="font-bold text-[#1A1817]">{pkg.num} / 02</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom / Retainer Banner */}
        <div className="bg-white border border-[#E8E1D7] rounded-md sm:rounded-lg p-4 sm:p-8 max-w-5xl mx-auto mb-6 sm:mb-16 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#E1306C] font-bold block">
              MULTI-DAY EVENTS & BRAND RETAINERS
            </span>
            <h3 className="font-heading font-black text-2xl uppercase tracking-tight">
              NEED CUSTOM EVENT COVERAGE?
            </h3>
            <p className="text-xs sm:text-sm text-[#6E6862] max-w-xl">
              Planning a 3-day wedding, college cultural fest, or monthly brand content pipeline? We offer customized packages with multi-creator squads.
            </p>
          </div>
          <button
            onClick={onGoToContact}
            className="shrink-0 bg-[#1A1817] text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-md hover:bg-[#333] transition-colors"
          >
            Request Custom Quote →
          </button>
        </div>

        {/* Add-Ons & Extras Matrix */}
        <div className="max-w-5xl mx-auto mb-6 sm:mb-16">
          <div className="text-center max-w-2xl mx-auto mb-4 sm:mb-10">
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#1A1817] uppercase tracking-tight">
              POPULAR ADD-ONS.
            </h2>
          </div>

          <div className="grid grid-cols-4 gap-1.5 sm:gap-4">
            {addOns.map((addon, i) => (
              <div
                key={i}
                className="bg-white border border-[#E8E1D7] rounded-sm sm:rounded-lg p-2 sm:p-5 flex flex-col justify-between hover:border-[#1A1817] transition-all shadow-xs sm:shadow-sm"
              >
                <div>
                  <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-xs sm:rounded-md bg-[#FAF7F2] border border-[#E8E1D7] flex items-center justify-center mb-1.5 sm:mb-3">
                    <div className="scale-75 sm:scale-100">{addon.icon}</div>
                  </div>
                  <h4 className="font-heading font-black text-[10px] sm:text-sm uppercase tracking-tight mb-0.5 sm:mb-1 line-clamp-2 leading-tight">
                    {addon.title}
                  </h4>
                  <p className="hidden sm:block text-[11px] text-[#6E6862] leading-relaxed mb-4">
                    {addon.detail}
                  </p>
                </div>
                <div className="pt-1.5 sm:pt-3 border-t border-[#E8E1D7] flex items-center justify-between text-[8px] sm:text-xs font-mono font-bold text-[#1A1817]">
                  <span className="hidden sm:inline">PRICE</span>
                  <span className="text-[10px] sm:text-sm font-black">{addon.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What is Always Included (4 Tactile Pillars) */}
        <div className="max-w-5xl mx-auto mb-6 sm:mb-16">
          <div className="bg-[#F2EDE4]/80 border border-[#E8E1D7] rounded-md sm:rounded-lg p-4 sm:p-8">
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <ShieldCheck className="w-5 h-5 text-[#E1306C]" />
              <h3 className="font-heading font-black text-xl uppercase tracking-tight">
                INCLUDED WITH EVERY SINGLE SHOOT
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 text-xs text-[#1A1817]">
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-[10px] text-[#E1306C] block">01 / CAPTURE</span>
                <p className="font-bold">4K 60FPS ProRes Mobile</p>
                <p className="text-[11px] text-[#6E6862]">Flagship lenses with smooth gyro stabilization.</p>
              </div>

              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-[10px] text-[#E1306C] block">02 / SPEED</span>
                <p className="font-bold">Same-Day Rapid Drop</p>
                <p className="text-[11px] text-[#6E6862]">Edited on location, ready before the event ends.</p>
              </div>

              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-[10px] text-[#E1306C] block">03 / AUDIO</span>
                <p className="font-bold">Viral Beat Matching</p>
                <p className="text-[11px] text-[#6E6862]">Cuts synchronized to trending Instagram audio tracks.</p>
              </div>

              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-[10px] text-[#E1306C] block">04 / FORMAT</span>
                <p className="font-bold">Pure 9:16 Vertical Master</p>
                <p className="text-[11px] text-[#6E6862]">Full frame vertical composition engineered for loops.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing FAQs Accordion */}
        <div className="max-w-3xl mx-auto mb-6 sm:mb-16">
          <div className="text-center mb-4 sm:mb-8">
            <h2 className="font-heading font-black text-3xl text-[#1A1817] uppercase tracking-tight">
              FREQUENTLY ASKED QUESTIONS.
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E8E1D7] rounded-md sm:rounded-lg overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF7F2]/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-[#E1306C] shrink-0" />
                    <span className="font-heading font-bold text-sm text-[#1A1817]">
                      {faq.q}
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-[#6E6862] transition-transform duration-200 shrink-0 ${openFaq === idx ? 'rotate-180 text-[#E1306C]' : ''}`} />
                </button>

                {openFaq === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs text-[#6E6862] leading-relaxed border-t border-[#E8E1D7] bg-[#FAF7F2]/30">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Bleed Edge-to-Edge CTA Section — Ultra-compact sleek ribbon with head popping out above */}
      <section className="w-full bg-[#F2EDE4]/80 reels-textured-bg border-y border-[#E8E1D7] relative py-2.5 sm:py-3.5 mt-8 sm:mt-28">
        {/* Subtle Ambient Radial Glow on the Right */}
        <div className="absolute right-0 bottom-0 w-[450px] h-[300px] rounded-full bg-gradient-to-tr from-[#E1306C]/15 via-[#F56040]/10 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-3 py-1">
              <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl lg:text-[46px] text-[#1A1817] uppercase tracking-tighter leading-[0.98]">
                READY TO LOCK <span className="ig-text-gradient">YOUR DATE?</span>
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-semibold leading-relaxed lg:whitespace-nowrap lg:max-w-none">
                Spots for upcoming weekends fill up fast. Lock your slot directly or discuss customized requirements with our team.
              </p>
              <div className="flex items-center gap-2.5 sm:gap-3.5 pt-1.5 flex-wrap">
                <button
                  onClick={() => onOpenBooking()}
                  className="ig-gradient text-white text-[10px] sm:text-sm font-black uppercase tracking-wider px-4 sm:px-7 py-2 sm:py-4 rounded-md flex items-center gap-1.5 sm:gap-2 ig-glow shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0" />
                  <span>Book Your Shoot</span>
                </button>
                <a
                  href={buildDirectWhatsAppChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border-2 border-[#1A1817] text-[#1A1817] hover:bg-[#1A1817] hover:text-white text-[10px] sm:text-sm font-black uppercase tracking-wider px-4 sm:px-7 py-2 sm:py-4 rounded-md flex items-center gap-1.5 sm:gap-2 hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-md"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Side: Smiling Man Pointing Left Sticker — (desktop only) */}
            <div className="hidden lg:flex lg:col-span-5 items-end justify-center lg:justify-end relative">
              <img
                src="/Smiling Man Pointing Left.png"
                alt="Icon Talks Ambassador Pointing to Booking"
                className="w-auto h-[340px] sm:h-[400px] lg:h-[460px] max-h-none object-contain object-bottom filter drop-shadow-[0_22px_40px_rgba(26,24,23,0.28)] select-none pointer-events-none -mt-20 sm:-mt-28 lg:-mt-32 -mb-2.5 sm:-mb-3.5 relative z-20"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
