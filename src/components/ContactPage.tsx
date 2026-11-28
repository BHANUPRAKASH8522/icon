import React from 'react';
import { MessageCircle, Phone, Mail, MapPin, Clock, CheckCircle2, Handshake } from 'lucide-react';
import { BookingForm } from './BookingForm';
import { SITE_CONFIG } from '../config/site';
import { buildDirectWhatsAppChatUrl } from '../utils/whatsapp';

interface ContactPageProps {
  onGoToHome: () => void;
  onGoToPricing: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onGoToHome, onGoToPricing }) => {
  return (
    <div className="pt-20 sm:pt-24 pb-8 sm:pb-16 min-h-screen bg-[#FAF7F2] reels-textured-bg text-[#1A1817]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#6E6862] mb-3 sm:mb-8">
          <button onClick={onGoToHome} className="hover:text-[#1A1817] underline cursor-pointer">
            Home
          </button>
          <span>/</span>
          <span className="text-[#1A1817] font-bold">Contact</span>
        </div>

        {/* Page Hero Header */}
        <div className="text-center max-w-4xl mx-auto mb-4 sm:mb-10">
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight mb-3">
            LET'S MAKE YOUR MOMENT <span className="ig-text-gradient">ICONIC.</span>
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-normal leading-relaxed max-w-none sm:whitespace-nowrap text-center">
            Lock your event date, inquire about packages, or brainstorm creative ideas with our lead cinematographers.
          </p>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start mb-6 sm:mb-16">

          {/* Left Column: Direct Communication Channels & Collab Card (5 cols) */}
          <div className="lg:col-span-5 space-y-4">

            {/* WhatsApp Priority Card */}
            <a
              href={buildDirectWhatsAppChatUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white border border-[#E8E1D7] hover:border-[#25D366] rounded-md sm:rounded-lg p-5 transition-all shadow-[0_2px_8px_rgba(26,24,23,0.03)] hover:shadow-[0_8px_20px_rgba(37,211,102,0.1)] group relative overflow-hidden"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-md bg-[#25D366]/10 text-[#25D366] flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 fill-current" />
                </div>
                <div className="flex items-center gap-1.5 bg-[#25D366]/10 text-[#25D366] text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse"></span>
                  <span>ONLINE DESK</span>
                </div>
              </div>

              <span className="text-[10px] font-mono uppercase tracking-widest text-[#6E6862] block mb-0.5">
                FASTEST RESPONSE (15 MINS)
              </span>
              <h3 className="font-heading font-black text-lg text-[#1A1817] group-hover:text-[#25D366] transition-colors mb-1">
                WhatsApp Studio Chat
              </h3>
              <p className="text-xs text-[#6E6862] leading-relaxed mb-3">
                Send your date, venue location, and event vibe directly to our editing crew.
              </p>
              <span className="text-xs font-mono font-bold text-[#1A1817] group-hover:underline">
                Chat on {SITE_CONFIG.phone} →
              </span>
            </a>

            {/* Direct Phone & Email 2-Grid — 2 columns on mobile */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              {/* Phone Card */}
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="bg-white border border-[#E8E1D7] hover:border-[#1A1817] rounded-md sm:rounded-lg p-5 transition-all shadow-sm group"
              >
                <div className="w-9 h-9 rounded-md bg-[#FAF7F2] border border-[#E8E1D7] flex items-center justify-center mb-3 text-[#1A1817]">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#6E6862] block mb-0.5">
                  CALL DIRECTLY
                </span>
                <h4 className="font-heading font-bold text-sm text-[#1A1817] mb-1">
                  Phone Desk
                </h4>
                <p className="text-xs font-mono text-[#6E6862] font-semibold">
                  {SITE_CONFIG.phone}
                </p>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="bg-white border border-[#E8E1D7] hover:border-[#1A1817] rounded-md sm:rounded-lg p-5 transition-all shadow-sm group"
              >
                <div className="w-9 h-9 rounded-md bg-[#FAF7F2] border border-[#E8E1D7] flex items-center justify-center mb-3 text-[#1A1817]">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#6E6862] block mb-0.5">
                  SEND AN EMAIL
                </span>
                <h4 className="font-heading font-bold text-sm text-[#1A1817] mb-1">
                  Studio Inbox
                </h4>
                <p className="text-xs font-mono text-[#6E6862] font-semibold truncate">
                  {SITE_CONFIG.email}
                </p>
              </a>
            </div>

            {/* Coverage & Operating Hours Card */}
            <div className="bg-white border border-[#E8E1D7] rounded-md sm:rounded-lg p-5 shadow-sm space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E1306C] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#6E6862] block">
                    COVERAGE AREA
                  </span>
                  <p className="text-xs font-bold text-[#1A1817]">
                    {SITE_CONFIG.location} &amp; Across India
                  </p>
                  <p className="text-[11px] text-[#6E6862] mt-0.5">
                    Visakhapatnam (Vizag), Vijayawada, Guntur, Tirupati, Rajahmundry, Kakinada, Nellore, Kurnool, Hyderabad, Warangal &amp; all districts across Andhra Pradesh &amp; Telangana.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E8E1D7] flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#F56040] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#6E6862] block">
                    SHOOT HOURS
                  </span>
                  <p className="text-xs font-bold text-[#1A1817]">
                    7 Days a Week · Morning & Late Night Events
                  </p>
                  <p className="text-[11px] text-[#6E6862] mt-0.5">
                    We adapt to your ceremony schedule, whether sunrise muhurtham or midnight afterparty.
                  </p>
                </div>
              </div>
            </div>

            {/* Creator / Brand Collab Callout Card */}
            <div className="bg-gradient-to-br from-[#1A1817] to-[#2D2A28] text-white rounded-md sm:rounded-lg p-6 shadow-md space-y-3">
              <div className="flex items-center gap-2">
                <Handshake className="w-4 h-4 text-[#FCAF45]" />
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#FCAF45]">
                  COLLAB WITH US
                </span>
              </div>
              <h4 className="font-heading font-black text-lg uppercase tracking-tight">
                INFLUENCERS, BRANDS & FEST HEADS
              </h4>
              <p className="text-xs text-[#E8E1D7] leading-relaxed">
                Looking for exclusive media partnership for your college cultural fest, product drop, or influencer campaign? We offer sponsored & co-branded packages.
              </p>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=Hi%20Icon_Talks!%20I%20want%20to%20discuss%20a%20collaboration.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FCAF45] hover:underline pt-1"
              >
                Discuss Collaboration →
              </a>
            </div>

          </div>

          {/* Right Column: Full Interactive Booking Form (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#E8E1D7] rounded-md sm:rounded-lg p-5 sm:p-6 shadow-[0_4px_20px_rgba(26,24,23,0.04)]">
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#E8E1D7]">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#E1306C] font-bold">
                DIRECT RESERVATION DESK
              </span>
              <button
                onClick={onGoToPricing}
                className="text-xs font-mono font-bold text-[#E1306C] hover:underline"
              >
                View Pricing →
              </button>
            </div>

            <BookingForm />
          </div>

        </div>

        {/* 3-Step Simple Process Strip */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="bg-[#F2EDE4]/80 border border-[#E8E1D7] rounded-md sm:rounded-lg p-6 sm:p-8">
            <h3 className="font-heading font-black text-xl uppercase tracking-tight text-center mb-6">
              WHAT HAPPENS AFTER YOU REACH OUT?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#1A1817]">
              <div className="bg-white border border-[#E8E1D7] rounded-md p-4 space-y-1.5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-[#E1306C]">STEP 01</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E1306C]" />
                </div>
                <h4 className="font-bold text-sm">Submit Event Details</h4>
                <p className="text-[11px] text-[#6E6862] leading-relaxed">
                  Fill the form above or text us on WhatsApp with your date, venue, and package choice.
                </p>
              </div>

              <div className="bg-white border border-[#E8E1D7] rounded-md p-4 space-y-1.5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-[#F56040]">STEP 02</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F56040]" />
                </div>
                <h4 className="font-bold text-sm">Slot & 50% Advance</h4>
                <p className="text-[11px] text-[#6E6862] leading-relaxed">
                  We verify availability in 15 mins. 50% advance should be paid to lock your event date on our calendar.
                </p>
              </div>

              <div className="bg-white border border-[#E8E1D7] rounded-md p-4 space-y-1.5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-[#833AB4]">STEP 03</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#833AB4]" />
                </div>
                <h4 className="font-bold text-sm">Shoot & Same-Day Drop</h4>
                <p className="text-[11px] text-[#6E6862] leading-relaxed">
                  Our cinematographers arrive on-site, capture the raw energy, edit in real-time, and drop the reel.
                </p>
              </div>
            </div>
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
                PREFER A DIRECT <span className="ig-text-gradient">CONVERSATION?</span>
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-semibold leading-relaxed lg:whitespace-nowrap lg:max-w-none">
                We answer questions and verify creator availability in real-time on WhatsApp.
              </p>
              <div className="flex items-center gap-2.5 sm:gap-3.5 pt-1.5 flex-wrap">
                <a
                  href={buildDirectWhatsAppChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ig-gradient text-white text-[10px] sm:text-sm font-black uppercase tracking-wider px-4 sm:px-7 py-2 sm:py-4 rounded-md flex items-center gap-1.5 sm:gap-2 ig-glow shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-5 sm:h-5 fill-white shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
                <button
                  onClick={onGoToPricing}
                  className="bg-[#1A1817] text-white text-[10px] sm:text-sm font-black uppercase tracking-wider px-4 sm:px-7 py-2 sm:py-4 rounded-md hover:bg-[#333] hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-md"
                >
                  Explore Packages →
                </button>
              </div>
            </div>

            {/* Right Side: Smiling Man Pointing Left Sticker — (desktop only) */}
            <div className="hidden lg:flex lg:col-span-5 items-end justify-center lg:justify-end relative">
              <img
                src="/Smiling Man Pointing Left.png"
                alt="Icon Talks Ambassador Pointing to Contact Desk"
                className="w-auto h-[340px] sm:h-[400px] lg:h-[460px] max-h-none object-contain object-bottom filter drop-shadow-[0_22px_40px_rgba(26,24,23,0.28)] select-none pointer-events-none -mt-20 sm:-mt-28 lg:-mt-32 -mb-2.5 sm:-mb-3.5 relative z-20"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
