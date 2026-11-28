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

  // Open Showreel video modal
  const handleOpenShowreel = () => {
    setSelectedProject({
      id: 'showreel-2026',
      title: `${SITE_CONFIG.brandName} Official 2026 Showreel`,
      client: 'Icon_Talks Master Reel',
      category: 'Events',
      duration: SITE_CONFIG.showreel.duration,
      deliveryTime: 'Directors Cut 4K',
      thumbnailUrl: SITE_CONFIG.showreel.posterUrl,
      videoUrl: SITE_CONFIG.showreel.videoUrl,
      aspectRatio: 'widescreen',
      highlight: 'Every frame tells a story. Shot 100% on flagship mobile sensors.'
    });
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
              onOpenShowreel={handleOpenShowreel}
            />

            {/* CurvedLoop Marquee — same reels texture, minimal gap strip */}
            <section id="loop-banner" className="relative overflow-hidden bg-[#FAF7F2] reels-textured-bg h-auto leading-none py-1 sm:py-2">
              <CurvedLoop
                marqueeText="SHOT ON MOBILE ✦ COVERING ANDHRA PRADESH & TELANGANA ✦ INSTANT SAME-DAY EDITS ✦ 4K CINEMATIC REELS ✦ MEMORIES DELIVERED INSTANTLY ✦"
                shape="wave"
                speed={1.8}
                curveAmount={36}
                direction="left"
                fontSize={86}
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

      {/* Mobile Floating WhatsApp Action Button */}
      <a
        href={buildDirectWhatsAppChatUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-4 z-40 sm:hidden w-11 h-11 rounded-full ig-gradient text-white flex items-center justify-center shadow-lg ig-glow active:scale-95 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 fill-white" />
      </a>

      {/* Vlogger Creator Sticker — fixed right side (tablet and desktop only) */}
      <div
        className="hidden sm:block fixed bottom-20 right-2 z-40 select-none cursor-pointer group"
        onMouseEnter={() => setIsStickerHovered(true)}
        onMouseLeave={() => setIsStickerHovered(false)}
      >
        {/* Hover Popup — floats fully above the PNG */}
        <div
          className={`absolute bottom-full mb-3 right-0 w-48 sm:w-56 transition-all duration-300 ${
            isStickerHovered ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          <div className="bg-white rounded-lg shadow-[0_8px_32px_rgba(26,24,23,0.22)] border border-[#E8E1D7] p-3.5 relative">
            <p className="text-[11px] font-mono font-bold text-[#1A1817] uppercase tracking-wider mb-3 pb-2.5 border-b border-[#E8E1D7]">
              👋 Hey! Let's Connect
            </p>
            {/* WhatsApp CTA */}
            <a
              href={buildDirectWhatsAppChatUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 w-full ig-gradient text-white text-xs font-bold px-3 py-2.5 rounded-md mb-2 hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
              Chat on WhatsApp
            </a>
            {/* Book Now CTA */}
            <button
              onClick={() => handleOpenBooking()}
              className="flex items-center justify-center gap-2 w-full bg-[#1A1817] text-white text-xs font-bold px-3 py-2.5 rounded-md hover:bg-[#333] transition-colors cursor-pointer"
            >
              🎬 Book Now
            </button>
            {/* Tail triangle pointing down */}
            <div className="absolute -bottom-[7px] right-10 w-3.5 h-3.5 bg-white border-r border-b border-[#E8E1D7] rotate-45" />
          </div>
        </div>

        {/* Vlogger PNG */}
        <img
          src="/Vlogging Creator Sticker Cutout.png"
          alt="Icon Talks Vlogger"
          className="w-28 md:w-36 lg:w-44 h-auto object-contain drop-shadow-[0_8px_24px_rgba(26,24,23,0.18)] transition-transform duration-300 group-hover:scale-105"
        />
      </div>

    </div>
  );
};

export default App;
