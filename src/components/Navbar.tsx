import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles, Handshake } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface NavbarProps {
  onOpenBooking: (prefillService?: string) => void;
  currentTab?: 'home' | 'about' | 'pricing' | 'contact' | 'collab';
  onSelectTab?: (tab: 'home' | 'about' | 'pricing' | 'contact' | 'collab', targetHash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, currentTab = 'home', onSelectTab }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;

      // Detect if user has scrolled past top
      if (currentY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Always show at top of page
      if (currentY < 60) {
        setIsVisible(true);
      } else if (currentY < lastY - 4) {
        // Scrolling upside / upwards -> make navbar sticky & visible
        setIsVisible(true);
      } else if (currentY > lastY + 4) {
        // Scrolling downwards -> hide navbar
        setIsVisible(false);
      }

      lastY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', tab: 'home' as const, href: '#hero' },
    { name: 'About Us', tab: 'about' as const, href: '#about' },
    { name: 'Pricing', tab: 'pricing' as const, href: '#pricing' },
    { name: 'Contact', tab: 'contact' as const, href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent, link: typeof navLinks[0]) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (onSelectTab) {
      onSelectTab(link.tab, link.href);
    } else {
      window.location.hash = link.href;
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8E1D7] transition-all duration-300 ease-in-out ${
          isScrolled ? 'py-3 shadow-md' : 'py-3.5 shadow-xs'
        } ${isVisible || mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              if (onSelectTab) onSelectTab('home', '#hero');
              else window.location.hash = '#hero';
            }}
            className="flex items-center gap-2 group py-1"
          >
            <img
              src={SITE_CONFIG.logoUrl}
              alt={SITE_CONFIG.brandName}
              className="h-8 sm:h-10 w-auto object-contain filter drop-shadow-[0_2px_12px_rgba(225,48,108,0.3)] group-hover:scale-102 transition-transform duration-200"
            />
          </a>

          {/* Right side — Nav Links + Buttons together */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Nav Tabs */}
            <nav className="flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = link.tab === currentTab;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`text-xs uppercase tracking-wider transition-colors duration-200 font-bold relative group cursor-pointer ${isActive ? 'text-[#E1306C]' : 'text-[#1A1817] hover:text-[#E1306C]'
                      }`}
                  >
                    {link.name}
                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] ig-gradient transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                    ></span>
                  </a>
                );
              })}
            </nav>

            {/* Divider */}
            <div className="w-px h-5 bg-[#E8E1D7]" />

            {/* Collab With Us Button -> Dedicated Collab Page */}
            <button
              onClick={() => {
                if (onSelectTab) onSelectTab('collab', '#collab');
                else window.location.hash = '#collab';
              }}
              className={`flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold border-2 border-[#1A1817] px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer whitespace-nowrap shadow-sm ${
                currentTab === 'collab'
                  ? 'bg-[#1A1817] text-white'
                  : 'bg-white text-[#1A1817] hover:bg-[#1A1817] hover:text-white'
              }`}
            >
              <Handshake className={`w-3.5 h-3.5 ${currentTab === 'collab' ? 'text-white' : 'text-[#E1306C]'}`} />
              Collab With Us
            </button>

            {/* Book Your Shoot */}
            <button
              onClick={() => onOpenBooking()}
              className="ig-gradient hover:opacity-95 text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl flex items-center gap-1.5 transition-all duration-200 ig-glow hover:scale-102 active:scale-95 cursor-pointer shadow-lg whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Book Your Shoot</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#1A1817] hover:text-[#E1306C] focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#E1306C]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#FAF7F2]/98 backdrop-blur-xl lg:hidden flex flex-col justify-between pt-20 pb-8 px-6 text-[#1A1817] overflow-y-auto">
          <div className="flex flex-col space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8E1D7]">
              <img
                src={SITE_CONFIG.logoUrl}
                alt={SITE_CONFIG.brandName}
                className="h-8 w-auto object-contain"
              />
              <span className="text-[10px] uppercase tracking-widest ig-text-gradient font-mono font-bold">
                Studio Nav
              </span>
            </div>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className="text-2xl font-heading font-bold text-[#1A1817] hover:text-[#E1306C] transition-colors py-1 flex items-center justify-between border-b border-[#E8E1D7] cursor-pointer"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-4 h-4 text-[#6E6862]" />
              </a>
            ))}
          </div>

          <div className="pt-6 border-t border-[#E8E1D7] flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onSelectTab) onSelectTab('collab', '#collab');
                else window.location.hash = '#collab';
              }}
              className="w-full bg-[#FAF7F2] border border-[#E8E1D7] text-[#1A1817] font-bold text-sm uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <Handshake className="w-4 h-4 text-[#E1306C]" />
              Collab With Us
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full ig-gradient text-white font-bold text-sm uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 ig-glow active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book Your Shoot Now</span>
            </button>
            <p className="text-[11px] text-[#6E6862] text-center">
              Instant edits delivered in 30 mins · {SITE_CONFIG.phone}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
