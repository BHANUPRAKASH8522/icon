import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import CurvedLoop from './components/CurvedLoop';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Portfolio } from './components/Portfolio';
import { InstantEditing } from './components/InstantEditing';
import { Occasions } from './components/Occasions';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { BookingForm } from './components/BookingForm';
import { Pricing } from './components/Pricing';
import { AboutPage } from './components/AboutPage';
import { PricingPage } from './components/PricingPage';
import { ContactPage } from './components/ContactPage';
import { CollabPage } from './components/CollabPage';
import { PortfolioItem } from './types';
import { MessageCircle, X } from 'lucide-react';
import { buildDirectWhatsAppChatUrl } from './utils/whatsapp';
import { SITE_CONFIG } from './config/site';
import { LegalModal, LegalTab } from './components/LegalModal';
import { SpeedInsights } from '@vercel/speed-insights/react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'pricing' | 'contact' | 'collab'>('home');
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<LegalTab | null>(null);
  const [prefilledService, setPrefilledService] = useState<string>('Instant Reel Editing');
  const [isStickerHovered, setIsStickerHovered] = useState(false);

  // Initial Website Entry Logo Blinking Animation Loader (1.5s smooth fade)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Auto pop-open the connect card for mobile visitors after 2s
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsStickerHovered(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Sync hash routing so #about, #pricing, #contact, #collab switch to dedicated tabs
  useEffect(() => {
    const syncWithHash = () => {
      const hash = window.location.hash;
      if (hash === '#about') {
        setActiveTab('about');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#pricing') {
        setActiveTab('pricing');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#contact') {
        setActiveTab('contact');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#collab') {
        setActiveTab('collab');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#terms') {
        setLegalModalTab('terms');
      } else if (hash === '#privacy') {
        setLegalModalTab('privacy');
      } else if (hash === '' || hash === '#hero') {
        setActiveTab('home');
      }
    };
    syncWithHash();
    window.addEventListener('hashchange', syncWithHash);
    return () => window.removeEventListener('hashchange', syncWithHash);
  }, []);

  const handleSelectTab = (tab: 'home' | 'about' | 'pricing' | 'contact' | 'collab', targetHash?: string) => {
    setActiveTab(tab);
    if (tab === 'about') {
      window.location.hash = '#about';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'pricing') {
      window.location.hash = '#pricing';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'contact') {
      window.location.hash = '#contact';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'collab') {
      window.location.hash = '#collab';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      if (targetHash && targetHash !== '#hero') {
        window.location.hash = targetHash;
        setTimeout(() => {
          const el = document.querySelector(targetHash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.location.hash = '#hero';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  // Open booking modal with optional service prefill
  const handleOpenBooking = (service?: string) => {
    if (service) {
      setPrefilledService(service);
    }
    setIsBookingModalOpen(true);
  };

  // Open project video modal
  const handleSelectProject = (project: PortfolioItem) => {
    setSelectedProject(project);
    setIsVideoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1817] flex flex-col selection:bg-[#E1306C] selection:text-white relative reels-textured-bg overflow-x-hidden">
      {/* 0. Website Entry Logo Loading Animation */}
      <div
        className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF7F2] transition-opacity duration-700 ease-in-out ${
          isInitialLoading ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isInitialLoading}
      >
        <div className="relative flex flex-col items-center justify-center">
          {/* Soft ambient Instagram gradient aura */}
          <div className="absolute w-48 h-48 rounded-full bg-gradient-to-tr from-[#FCAF45]/25 via-[#E1306C]/25 to-[#833AB4]/25 blur-3xl animate-pulse" />

          {/* Icon_Talks Logo with Soft Pulsing / Blinking Animation */}
          <img
            src={SITE_CONFIG.logoUrl}
            alt={SITE_CONFIG.brandName}
            className="h-14 sm:h-20 w-auto object-contain filter drop-shadow-[0_8px_32px_rgba(225,48,108,0.35)] animate-pulse select-none relative z-10"
          />

          {/* Minimal 3-dot pulsating progress indicator */}
          <div className="flex items-center gap-1.5 mt-5 relative z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E1306C] animate-ping" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#833AB4] animate-ping" style={{ animationDelay: '200ms' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-[#F56040] animate-ping" style={{ animationDelay: '400ms' }} />
          </div>
        </div>
      </div>

      {/* Background Decorative Reels Texture Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-40" aria-hidden="true">
        {/* Floating 9:16 Reel wireframes in the background */}
        <div className="absolute top-1/4 -left-12 w-48 h-80 rounded-[32px] border-2 border-dashed border-[#E1306C]/25 rotate-12 hidden lg:flex flex-col items-center justify-between p-4">
          <div className="w-12 h-1 bg-[#E1306C]/30 rounded-full"></div>
          <div className="text-[10px] font-mono tracking-widest text-[#E1306C]/40 uppercase rotate-90">9:16 REEL</div>
          <div className="w-6 h-6 rounded-full border border-[#E1306C]/30"></div>
        </div>

        <div className="absolute top-2/3 -right-10 w-52 h-92 rounded-[36px] border-2 border-dashed border-[#833AB4]/20 -rotate-12 hidden lg:flex flex-col items-center justify-between p-4">
          <div className="w-12 h-1 bg-[#833AB4]/30 rounded-full"></div>
          <div className="text-[10px] font-mono tracking-widest text-[#833AB4]/40 uppercase -rotate-90">INSTANT CUT</div>
          <div className="w-6 h-6 rounded-full border border-[#833AB4]/30"></div>
        </div>

        {/* Cinematic Film Sprocket strip on left edge for desktop */}
        <div className="absolute left-2 top-0 bottom-0 w-3 hidden xl:flex flex-col justify-around py-4 gap-6 opacity-30">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={`sprocket-l-${i}`} className="w-2.5 h-4 rounded-sm border border-[#1A1817]/30 bg-white/60"></div>
          ))}
        </div>

        {/* Cinematic Film Sprocket strip on right edge for desktop */}
        <div className="absolute right-2 top-0 bottom-0 w-3 hidden xl:flex flex-col justify-around py-4 gap-6 opacity-30">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={`sprocket-r-${i}`} className="w-2.5 h-4 rounded-sm border border-[#1A1817]/30 bg-white/60"></div>
          ))}
        </div>
      </div>

      {/* 1. Navigation Bar */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        currentTab={activeTab}
        onSelectTab={handleSelectTab}
      />

      {/* Main Content Area */}
      <main className="flex-grow relative z-10">
        {activeTab === 'about' && (
          <AboutPage
            onGoToHome={() => handleSelectTab('home', '#hero')}
            onGoToPricing={() => handleSelectTab('pricing', '#pricing')}
            onOpenBooking={(service?: string) => handleOpenBooking(service)}
          />
        )}

        {activeTab === 'pricing' && (
          <PricingPage
            onGoToHome={() => handleSelectTab('home', '#hero')}
            onGoToContact={() => handleSelectTab('contact', '#contact')}
            onOpenBooking={(service?: string) => handleOpenBooking(service)}
          />
        )}

        {activeTab === 'contact' && (
          <ContactPage
            onGoToHome={() => handleSelectTab('home', '#hero')}
            onGoToPricing={() => handleSelectTab('pricing', '#pricing')}
          />
        )}

        {activeTab === 'collab' && (
          <CollabPage
            onGoToHome={() => handleSelectTab('home', '#hero')}
            onGoToPricing={() => handleSelectTab('pricing', '#pricing')}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {activeTab === 'home' && (
          <>
            {/* 2. Cinematic Hero Section */}
            <Hero
              onOpenBooking={() => handleOpenBooking()}
            />

            {/* CurvedLoop Marquee — same reels texture, minimal gap strip */}
            <section id="loop-banner" className="relative overflow-hidden bg-[#FAF7F2] reels-textured-bg h-auto leading-none py-2 sm:py-2.5">
              <CurvedLoop
                marqueeText="SHOT ON MOBILE ✦ COVERING ANDHRA PRADESH & TELANGANA ✦ INSTANT SAME-DAY EDITS ✦ 4K CINEMATIC REELS ✦ MEMORIES DELIVERED INSTANTLY ✦"
                shape="wave"
                speed={1.8}
                curveAmount={36}
                direction="left"
                fontSize={86}
                mobileFontSize={118}
                fontWeight={900}
                letterSpacing={1}
                separator="✦"
                separatorColor="#E1306C"
                color="#1A1817"
                outline={false}
                scrollBoost={0.2}
                interactive={true}
                pauseOnHover={true}
                className="font-heading uppercase tracking-wider"
              />
            </section>

            {/* 3. Our Services */}
            <Services onSelectService={(serviceTitle) => handleOpenBooking(serviceTitle)} />

            {/* 4. How It Works (Process) */}
            <Process />

            {/* 5. Featured Portfolio */}
            <Portfolio onSelectProject={handleSelectProject} />

            {/* 6. Instant Editing Experience */}
            <InstantEditing />

            {/* 7. Occasions We Cover */}
            <Occasions onSelectOccasion={(occTitle) => handleOpenBooking(`Coverage for: ${occTitle}`)} />

            {/* 8. Client Testimonials */}
            <Testimonials />

            {/* 9. Pricing */}
            <Pricing onOpenBooking={() => handleOpenBooking()} />

            {/* 10. Call-to-Action Section */}
            <CTA onOpenBooking={() => handleOpenBooking()} />
          </>
        )}
      </main>

      {/* 12. Footer */}
      <Footer onOpenLegal={(tab) => setLegalModalTab(tab)} />

      {/* Video Modal */}
      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        project={selectedProject}
      />

      {/* Legal Policies Modal */}
      <LegalModal
        isOpen={legalModalTab !== null}
        initialTab={legalModalTab || 'terms'}
        onClose={() => {
          setLegalModalTab(null);
          if (['#terms', '#privacy'].includes(window.location.hash)) {
            window.history.replaceState(null, '', window.location.pathname);
          }
        }}
        onOpenBooking={(service) => {
          setLegalModalTab(null);
          handleOpenBooking(service);
        }}
      />

      {/* Dedicated Booking Modal */}
      {isBookingModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#1A1817]/75 backdrop-blur-md animate-in fade-in"
          onClick={() => setIsBookingModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg bg-white border border-[#E8E1D7] rounded-md sm:rounded-lg p-4 sm:p-6 shadow-[0_24px_64px_rgba(26,24,23,0.18)] max-h-[94vh] overflow-y-auto reels-textured-bg text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Ambient Radial Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gradient-to-bl from-[#E1306C]/10 via-[#F56040]/5 to-transparent blur-2xl pointer-events-none" />

            {/* Header Badge & Close Button */}
            <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#E8E1D7] relative z-10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full ig-gradient animate-pulse" />
                <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-[#E1306C]">
                  {SITE_CONFIG.brandName} · BOOKING DESK
                </span>
              </div>
              <button
                onClick={() => setIsBookingModalOpen(false)}
                className="w-7 h-7 rounded-md bg-[#FAF7F2] hover:bg-[#1A1817] text-[#1A1817] hover:text-white border border-[#E8E1D7] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                aria-label="Close booking modal"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <BookingForm
              initialService={prefilledService}
              isModal={true}
              onSuccess={() => {
                setTimeout(() => setIsBookingModalOpen(false), 2000);
              }}
            />
          </div>
        </div>
      )}

      {/* Creator Connect Sticker & Popup (Both Mobile & Desktop) */}
      <div
        className="fixed bottom-2 sm:bottom-16 right-2 sm:right-4 z-40 select-none cursor-pointer group"
        onMouseEnter={() => setIsStickerHovered(true)}
        onMouseLeave={() => setIsStickerHovered(false)}
        onClick={() => setIsStickerHovered((prev) => !prev)}
      >
        {/* Speech Bubble Card — floats above the creator PNG, matching requested style */}
        <div
          className={`absolute bottom-full mb-2 sm:mb-3 right-0 w-52 sm:w-60 transition-all duration-300 ${
            isStickerHovered ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-[0_12px_40px_rgba(26,24,23,0.25)] border border-[#E8E1D7] p-3.5 sm:p-4 relative">
            {/* Header: 👋 HEY! LET'S CONNECT */}
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#E8E1D7]/80">
              <p className="text-[11px] sm:text-xs font-heading font-black text-[#1A1817] uppercase tracking-wider flex items-center gap-1.5">
                <span>👋</span>
                <span>HEY! LET'S CONNECT</span>
              </p>
              {/* Mobile dismiss button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsStickerHovered(false);
                }}
                className="sm:hidden text-[#6E6862] hover:text-[#1A1817] p-0.5 rounded-full hover:bg-[#FAF7F2] transition-colors"
                aria-label="Close"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Gradient Button: 💬 Chat on WhatsApp */}
            <a
              href={buildDirectWhatsAppChatUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-2 w-full ig-gradient text-white text-xs sm:text-sm font-bold py-2.5 px-3 rounded-lg sm:rounded-xl mb-2 hover:opacity-95 active:scale-95 transition-all shadow-sm"
            >
              <MessageCircle className="w-4 h-4 fill-white shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>

            {/* Solid Dark Button: 🎬 Book Now */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsStickerHovered(false);
                handleOpenBooking();
              }}
              className="flex items-center justify-center gap-2 w-full bg-[#1A1817] text-white text-xs sm:text-sm font-bold py-2.5 px-3 rounded-lg sm:rounded-xl hover:bg-black active:scale-95 transition-all cursor-pointer shadow-sm"
            >
              <span>🎬</span>
              <span>Book Now</span>
            </button>

            {/* Speech bubble tail pointer pointing right at creator sticker */}
            <div className="absolute -bottom-[7px] right-8 sm:right-12 w-3.5 h-3.5 bg-white border-r border-b border-[#E8E1D7] rotate-45" />
          </div>
        </div>

        {/* Creator Mascot Cutout */}
        <div className="relative">
          <img
            src="/Vlogging Creator Sticker Cutout.png"
            alt="Icon Talks Creator"
            className="w-24 sm:w-32 md:w-40 lg:w-48 h-auto object-contain drop-shadow-[0_8px_24px_rgba(26,24,23,0.22)] transition-transform duration-300 group-hover:scale-105 active:scale-95"
          />
          {/* Subtle pulse badge on mobile when bubble is minimized */}
          {!isStickerHovered && (
            <span className="sm:hidden absolute top-1 right-2 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E1306C] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#E1306C] border-2 border-white"></span>
            </span>
          )}
        </div>
      </div>

      <SpeedInsights />
    </div>
  );
};

export default App;
