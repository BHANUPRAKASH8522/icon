import React from 'react';
import { Camera, Zap, Film, Smartphone, ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { buildDirectWhatsAppChatUrl } from '../utils/whatsapp';

interface AboutPageProps {
  onGoToHome: () => void;
  onGoToPricing: () => void;
  onOpenBooking: (servicePrefill?: string) => void;
}

const pillars = [
  {
    num: '01',
    headline: 'MOBILE RIGS',
    subTag: '3D TACTILE SENSORS',
    styleLabel: 'SKEUOMORPHIC OPTICS',
    desc: 'Anamorphic mobile glass with manual focus pulling and 3-axis gyro stabilization for smooth, authentic cinematic texture.',
    statVal: '4K 60P',
    statSub: 'PRORES LOG-C',
    icon: <Camera className="w-6 h-6 text-white" />,
    badgeColor: 'bg-[#E1306C]'
  },
  {
    num: '02',
    headline: 'INSTANT CUT',
    subTag: 'LIVE ON-SITE DIT',
    styleLabel: 'RAPID RENDERING',
    desc: 'Dedicated timeline editor cutting candid moments on-site, perfectly timed to trending audio beats before guests leave.',
    statVal: '30 MIN',
    statSub: 'DELIVERY WINDOW',
    icon: <Zap className="w-6 h-6 text-white" />,
    badgeColor: 'bg-[#F56040]'
  },
  {
    num: '03',
    headline: '9:16 ALGORITHM',
    subTag: 'VERTICAL HOOKS',
    styleLabel: 'MAX RETENTION',
    desc: 'High-energy vertical framing meticulously engineered for algorithmic reach, high viewer retention, and loop replays.',
    statVal: '9:16',
    statSub: 'VERTICAL RATIO',
    icon: <Film className="w-6 h-6 text-white" />,
    badgeColor: 'bg-[#833AB4]'
  },
  {
    num: '04',
    headline: 'UNINTRUSIVE',
    subTag: 'AUTHENTIC VIBES',
    styleLabel: 'NATURAL SMILES',
    desc: 'Intimate, candid angles capturing true human emotion that bulky traditional 5-person camera crews routinely miss.',
    statVal: '100%',
    statSub: 'CANDID ENERGY',
    icon: <Smartphone className="w-6 h-6 text-white" />,
    badgeColor: 'bg-[#FCAF45]'
  }
];

export const AboutPage: React.FC<AboutPageProps> = ({ onGoToHome, onGoToPricing, onOpenBooking }) => {
  return (
    <div className="pt-20 sm:pt-24 pb-8 sm:pb-16 min-h-screen bg-[#FAF7F2] reels-textured-bg text-[#1A1817]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#6E6862] mb-3 sm:mb-8">
          <button onClick={onGoToHome} className="hover:text-[#1A1817] underline cursor-pointer">
            Home
          </button>
          <span>/</span>
          <span className="text-[#1A1817] font-bold">About Us</span>
        </div>

        {/* Hero Banner Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center mb-6 sm:mb-16">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.05]">
              WE CAPTURE MOMENTS <br />
              <span className="ig-text-gradient">BEFORE THEY FADE.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#6E6862] leading-relaxed max-w-2xl">
              Traditional event videography takes weeks to deliver a highlight video — long after the excitement has died down. 
              At <strong className="text-[#1A1817]">Icon_Talks</strong>, we merged the agility of mobile content creators with the artistic precision of high-end cinema. 
              Our mission is simple: shoot in stunning 4K, edit on-site to viral audio tracks, and deliver your reel while the party is still alive.
            </p>

            <div className="flex items-center gap-2.5 sm:gap-4 pt-2 flex-wrap">
              <button
                onClick={() => onOpenBooking()}
                className="ig-gradient text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider px-4 py-2 sm:px-6 sm:py-3 rounded-md flex items-center gap-1.5 sm:gap-2 ig-glow hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shadow-md"
              >
                <span>Book Your Reel</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>

              <button
                onClick={onGoToPricing}
                className="bg-white border-2 border-[#1A1817] text-[#1A1817] hover:bg-[#1A1817] hover:text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider px-4 py-2 sm:px-6 sm:py-3 rounded-md transition-all cursor-pointer"
              >
                View Packages
              </button>
            </div>
          </div>

          {/* Right Hero Graphic / Cutout */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md bg-white border border-[#E8E1D7] rounded-md sm:rounded-lg p-6 sm:p-8 shadow-[0_4px_20px_rgba(26,24,23,0.06)] flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-[#E8E1D7] pb-4 mb-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#6E6862] block">CREATIVE STUDIO</span>
                  <span className="font-heading font-black text-lg text-[#1A1817]">ICON_TALKS</span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse"></span>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3 text-xs text-[#1A1817]">
                  <CheckCircle2 className="w-4 h-4 text-[#E1306C] shrink-0 mt-0.5" />
                  <span><strong>Same-Day Delivery:</strong> Receive your 9:16 high-bitrate reel before your guests even leave the venue.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-[#1A1817]">
                  <CheckCircle2 className="w-4 h-4 text-[#E1306C] shrink-0 mt-0.5" />
                  <span><strong>100% Mobile Cinematography:</strong> Unobtrusive, natural, candid moments shot on flagship mobile camera sensors.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-[#1A1817]">
                  <CheckCircle2 className="w-4 h-4 text-[#E1306C] shrink-0 mt-0.5" />
                  <span><strong>Trending Audio Sync:</strong> Color graded and beat-matched directly to high-engagement Instagram audio.</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8E1D7] flex items-center justify-between text-[11px] font-mono text-[#6E6862]">
                <span>LOCATION: {SITE_CONFIG.location}</span>
                <span className="font-bold text-[#1A1817]">EST. 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Claymorphic Tactile Pillars */}
        <div className="mb-6 sm:mb-16">
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-10">
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#1A1817] uppercase tracking-tight">
              HOW WE REVOLUTIONIZE EVENT MEDIA.
            </h2>
          </div>

          <div className="grid grid-cols-4 gap-1.5 sm:gap-5">
            {pillars.map((item) => (
              <div
                key={item.num}
                className="clay-card p-2 sm:p-6 flex flex-col justify-between group cursor-pointer relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-2 sm:mb-5">
                    <div className="w-7 h-7 sm:w-12 sm:h-12 clay-pill-ig flex items-center justify-center group-hover:scale-105 group-hover:rotate-3 transition-transform duration-300">
                      <div className="scale-75 sm:scale-100">{item.icon}</div>
                    </div>
                    <span className="hidden sm:inline-block clay-button-3d px-2.5 py-1 text-[10px] font-mono font-bold text-[#1A1817] uppercase tracking-wider">
                      {item.subTag}
                    </span>
                  </div>

                  <span className="text-[8px] sm:text-[10px] font-mono font-bold tracking-widest ig-text-gradient uppercase block mb-0.5 sm:mb-1 line-clamp-1">
                    {item.styleLabel}
                  </span>

                  <h3 className="font-heading font-black text-[10px] sm:text-2xl text-[#1A1817] uppercase tracking-tight mb-1 sm:mb-2 leading-tight group-hover:text-[#E1306C] transition-colors line-clamp-2">
                    {item.headline}.
                  </h3>

                  <p className="hidden sm:block text-xs text-[#6E6862] leading-relaxed font-normal mb-5">
                    {item.desc}
                  </p>
                </div>

                <div className="clay-button-3d p-1.5 sm:p-3 flex items-center justify-between mt-auto">
                  <div className="min-w-0">
                    <span className="font-heading font-black text-xs sm:text-lg text-[#1A1817] leading-none block">
                      {item.statVal}
                    </span>
                    <span className="text-[7px] sm:text-[9px] font-mono text-[#6E6862] font-bold uppercase tracking-wider truncate block">
                      {item.statSub}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0 pl-1">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FD1D1D] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FD1D1D]"></span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Studio Stats Grid */}
        <div className="clay-card p-4 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 text-center mb-6 sm:mb-16">
          {SITE_CONFIG.stats.map((st, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#1A1817] mb-1">
                {st.value}
              </span>
              <span className="text-xs font-bold ig-text-gradient tracking-wide uppercase">
                {st.label}
              </span>
              <span className="text-[10px] text-[#6E6862] mt-0.5 font-medium">
                {st.sub}
              </span>
            </div>
          ))}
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
                HAVE A QUESTION FOR <span className="ig-text-gradient">OUR CREATORS?</span>
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-semibold leading-relaxed lg:whitespace-nowrap lg:max-w-none">
                Drop us a message on WhatsApp or explore our package tiers to secure your date today.
              </p>
              <div className="flex items-center gap-2.5 sm:gap-3.5 pt-1.5 flex-wrap">
                <a
                  href={buildDirectWhatsAppChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ig-gradient text-white text-[10px] sm:text-sm font-black uppercase tracking-wider px-4 sm:px-7 py-2 sm:py-4 rounded-md flex items-center gap-1.5 sm:gap-2 ig-glow shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-5 sm:h-5 fill-white shrink-0" />
                  <span>Chat With Us</span>
                </a>
                <button
                  onClick={onGoToPricing}
                  className="bg-[#1A1817] text-white text-[10px] sm:text-sm font-black uppercase tracking-wider px-4 sm:px-7 py-2 sm:py-4 rounded-md hover:bg-[#333] hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-md"
                >
                  View Packages →
                </button>
              </div>
            </div>

            {/* Right Side: Smiling Man Pointing Left Sticker — (desktop only) */}
            <div className="hidden lg:flex lg:col-span-5 items-end justify-center lg:justify-end relative">
              <img
                src="/Smiling Man Pointing Left.png"
                alt="Icon Talks Ambassador Pointing to CTA"
                className="w-auto h-[340px] sm:h-[400px] lg:h-[460px] max-h-none object-contain object-bottom filter drop-shadow-[0_22px_40px_rgba(26,24,23,0.28)] select-none pointer-events-none -mt-20 sm:-mt-28 lg:-mt-32 -mb-2.5 sm:-mb-3.5 relative z-20"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
