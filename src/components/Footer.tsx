import React from 'react';
import { MessageCircle, Smartphone, Sparkles, ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface FooterProps {
  onOpenLegal?: (tab: 'terms' | 'privacy') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLegalClick = (e: React.MouseEvent, tab: 'terms' | 'privacy') => {
    e.preventDefault();
    if (onOpenLegal) {
      onOpenLegal(tab);
    }
  };

  return (
    <footer className="bg-white border-t border-[#E8E1D7] pt-8 sm:pt-12 pb-5 sm:pb-8 text-[#6E6862] text-sm relative overflow-hidden">
      {/* Giant Background Watermark Text — Centered with bottom fade */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <div className="relative">
          <span
            className="font-heading font-black uppercase leading-none text-[#1A1817]"
            style={{
              fontSize: 'clamp(72px, 16vw, 210px)',
              whiteSpace: 'nowrap',
              letterSpacing: '-0.04em',
              opacity: 0.055,
              display: 'block',
            }}
          >
            ICON TALKS
          </span>
          {/* Bottom fade overlay */}
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
            style={{ background: 'linear-gradient(to bottom, transparent 0%, #ffffff 100%)' }}
          />
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 mb-6 sm:mb-10">
          
          {/* Brand Column (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#hero" className="inline-block group py-1">
              <img
                src={SITE_CONFIG.logoUrl}
                alt={SITE_CONFIG.brandName}
                className="h-8 sm:h-9 w-auto object-contain filter drop-shadow-[0_2px_12px_rgba(225,48,108,0.25)] group-hover:scale-102 transition-transform duration-200"
              />
            </a>

            <p className="text-xs sm:text-sm font-normal leading-relaxed max-w-md text-[#6E6862]">
              {SITE_CONFIG.description}
            </p>

            {/* Social Icons with 5% edges */}
            <div className="flex items-center gap-2.5 pt-1">
              {/* Instagram */}
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-md extruded-badge-ig text-white flex items-center justify-center transition-transform hover:scale-105 shadow-sm"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href={SITE_CONFIG.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-md bg-[#FAF7F2] hover:bg-[#FD1D1D] text-[#1A1817] hover:text-white border border-[#E8E1D7] flex items-center justify-center transition-colors shadow-sm"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-md bg-[#FAF7F2] hover:bg-[#25D366] text-[#1A1817] hover:text-white border border-[#E8E1D7] flex items-center justify-center transition-colors shadow-sm"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </a>
            </div>
          </div>

          {/* Explore & Services: Beside each other on Mobile, unrolled into separate grid columns on Desktop */}
          <div className="grid grid-cols-2 gap-6 lg:contents">
            {/* Quick Links (Explore) */}
            <div className="lg:col-span-2">
              <h4 className="font-heading font-black text-[#1A1817] text-xs uppercase tracking-wider mb-3">
                Explore
              </h4>
              <ul className="space-y-2 text-xs font-normal">
                <li><a href="#hero" className="hover:text-[#E1306C] transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-[#E1306C] transition-colors">About Us</a></li>
                <li><a href="#pricing" className="hover:text-[#E1306C] transition-colors">Pricing</a></li>
                <li><a href="#contact" className="hover:text-[#E1306C] transition-colors">Contact</a></li>
                <li><a href="#collab" className="hover:text-[#E1306C] transition-colors">Collab With Us</a></li>
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h4 className="font-heading font-black text-[#1A1817] text-xs uppercase tracking-wider mb-3">
                Services
              </h4>
              <ul className="space-y-2 text-xs font-normal">
                <li><a href="#services" className="hover:text-[#E1306C] transition-colors">Event Videography</a></li>
                <li><a href="#services" className="hover:text-[#E1306C] transition-colors">Instant Reel Editing</a></li>
                <li><a href="#services" className="hover:text-[#E1306C] transition-colors">Same-Day Video Delivery</a></li>
                <li><a href="#services" className="hover:text-[#E1306C] transition-colors">Social Media Content</a></li>
                <li><a href="#services" className="hover:text-[#E1306C] transition-colors">Mobile Cinematic Shoots</a></li>
              </ul>
            </div>
          </div>

          {/* Contact Details (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-black text-[#1A1817] text-xs uppercase tracking-wider mb-3">
              Studio Desk
            </h4>
            <div className="space-y-2 text-xs font-normal">
              <p>
                <span className="text-[#6E6862] text-[10px] uppercase font-mono block">WhatsApp:</span>
                <a href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`} className="text-[#1A1817] font-semibold hover:text-[#E1306C]">
                  {SITE_CONFIG.phone}
                </a>
              </p>
              <p>
                <span className="text-[#6E6862] text-[10px] uppercase font-mono block">Email:</span>
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#1A1817] font-semibold hover:text-[#E1306C]">
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p>
                <span className="text-[#6E6862] text-[10px] uppercase font-mono block">Coverage:</span>
                <span className="text-[#1A1817] font-semibold">{SITE_CONFIG.location}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar with 5% edges back-to-top button */}
        <div className="pt-3 sm:pt-4 md:pt-6 border-t border-[#E8E1D7] flex flex-col md:flex-row items-center justify-between gap-2.5 sm:gap-3 md:gap-4 text-[11px] sm:text-xs font-mono text-[#6E6862] text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3">
            <span>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</span>
            <span className="hidden sm:inline text-[#E8E1D7]">|</span>
            <div className="flex items-center gap-2 sm:gap-2.5 text-[10px] sm:text-[11px]">
              <a
                href="#terms"
                onClick={(e) => handleLegalClick(e, 'terms')}
                className="hover:text-[#E1306C] transition-colors hover:underline"
              >
                Terms &amp; Conditions
              </a>
              <span className="text-[#6E6862]/50">·</span>
              <a
                href="#privacy"
                onClick={(e) => handleLegalClick(e, 'privacy')}
                className="hover:text-[#E1306C] transition-colors hover:underline"
              >
                Privacy Policy
              </a>
            </div>
          </div>

          {/* Designed and Developed By Tekloria */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="text-[10px] sm:text-[11px] font-mono text-[#6E6862]">Designed & Developed by</span>
            <a
              href="https://www.tekloria.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-2 py-0.5 bg-white hover:bg-[#FAF7F2] rounded border border-[#E8E1D7] hover:border-[#1A1817] shadow-xs transition-all hover:scale-105 cursor-pointer"
              title="Tekloria — Software & Design Studio"
            >
              <img
                src="/tekloria-logo.webp"
                alt="Tekloria"
                className="h-4 sm:h-5 w-auto object-contain"
              />
            </a>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center gap-1 text-[10px] sm:text-[11px]">
              <span>Shot on Mobile</span>
              <Smartphone className="w-3 h-3 text-[#F56040]" />
              <span>· Edited with Passion</span>
              <Sparkles className="w-3 h-3 text-[#E1306C]" />
            </div>

            <button
              onClick={scrollToTop}
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-xs sm:rounded-sm bg-[#FAF7F2] hover:bg-[#1A1817] hover:text-white text-[#1A1817] border border-[#E8E1D7] flex items-center justify-center transition-colors cursor-pointer"
              title="Back to top"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
