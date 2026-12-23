import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SITE_CONFIG } from '../config/site';
import { PortfolioItem } from '../types';

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

interface PortfolioProps {
  onSelectProject?: (project: PortfolioItem) => void;
}

const PortfolioCard: React.FC<{
  item: PortfolioItem;
  isPlaying: boolean;
  onTogglePlay: () => void;
}> = ({ item, isPlaying, onTogglePlay }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  // Sync play/pause state
  useEffect(() => {
    if (!videoRef.current || !item.videoUrl) return;

    if (isPlaying) {
      // Unmute by default when user explicitly taps to play
      videoRef.current.muted = isMuted;
      videoRef.current.play().catch(() => {
        // Fallback to muted if browser blocks unmuted playback
        if (videoRef.current) {
          videoRef.current.muted = true;
          setIsMuted(true);
          videoRef.current.play().catch(() => {});
        }
      });
    } else {
      videoRef.current.pause();
    }
  }, [isPlaying, item.videoUrl, isMuted]);

  // Track playback progress
  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      const pct = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(pct);
    }
  };

  // Toggle Mute without stopping playback
  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  return (
    <div
      onClick={onTogglePlay}
      className={`w-[185px] sm:w-[260px] md:w-[280px] lg:w-[calc(20%-13px)] shrink-0 snap-start bg-black rounded-md sm:rounded-lg overflow-hidden border ${
        isPlaying ? 'border-[#E1306C] shadow-[0_12px_32px_rgba(225,48,108,0.35)] scale-[1.01]' : 'border-[#E8E1D7] hover:border-[#E1306C]/70 shadow-[0_4px_16px_rgba(26,24,23,0.06)] hover:shadow-[0_12px_28px_rgba(225,48,108,0.22)]'
      } group cursor-pointer relative transition-all duration-300 aspect-[9/16] select-none`}
    >
      {/* Background Media: Video or Poster Image */}
      {item.videoUrl ? (
        <video
          ref={videoRef}
          src={`${item.videoUrl}#t=0.001`}
          poster={item.thumbnailUrl || undefined}
          preload="metadata"
          loop
          playsInline
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => setProgress(0)}
          className="absolute inset-0 w-full h-full object-cover filter contrast-[1.05]"
        />
      ) : (
        <img
          src={item.thumbnailUrl}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover filter contrast-[1.08] select-none pointer-events-none"
        />
      )}

      {/* Subtle hover shade */}
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-300 pointer-events-none ${
          isPlaying ? 'opacity-0' : 'opacity-10 group-hover:opacity-20'
        }`}
      />

      {/* Instagram Reel Link Badge (Top Left) */}
      <a
        href={SITE_CONFIG.instagram}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        title={`Watch on Instagram (${SITE_CONFIG.instagramHandle})`}
        aria-label={`Watch ${item.title} on Instagram`}
        className="absolute top-2.5 left-2.5 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-black/60 hover:bg-[#E1306C] text-white flex items-center justify-center transition-colors border border-white/20 shadow-md backdrop-blur-xs"
      >
        <InstagramIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </a>

      {/* Sound Toggle (Top Right, visible when playing) */}
      {isPlaying && item.videoUrl && (
        <div className="absolute top-2.5 right-2.5 z-20">
          <button
            onClick={handleToggleMute}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer border border-white/20 shadow-md backdrop-blur-xs"
            title={isMuted ? 'Unmute' : 'Mute'}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-red-400" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-[#FCAF45]" />
            )}
          </button>
        </div>
      )}

      {/* Center 3D Extruded Play / Pause Button Overlay */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        {isPlaying ? (
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-xl border border-white/20">
            <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
          </div>
        ) : (
          <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full extruded-badge-ig text-white flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 shadow-2xl">
            <Play className="w-4 h-4 sm:w-6 sm:h-6 fill-white ml-0.5 filter drop-shadow" />
          </div>
        )}
      </div>

      {/* Progress Bar (Visible while playing) */}
      {isPlaying && (
        <div className="absolute bottom-0 inset-x-0 h-1 bg-white/20 z-20 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#FCAF45] via-[#E1306C] to-[#833AB4] transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
};

export const Portfolio: React.FC<PortfolioProps> = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  // Scroll carousel left or right
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleTogglePlay = (id: string) => {
    setPlayingId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="portfolio" className="py-5 sm:py-12 bg-[#FAF7F2] reels-textured-bg relative overflow-hidden">
      {/* Right Side Vlogging Creator Sticker (desktop) */}
      <div className="hidden lg:flex absolute top-2 right-2 h-[130px] pointer-events-none select-none z-10 items-end">
        <img
          src="/Vlogging Creator Sticker Cutout.webp"
          alt="Icon Talks Vlogging Creator Sticker"
          className="h-full w-auto object-contain drop-shadow-[0_8px_24px_rgba(26,24,23,0.16)]"
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading & Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-4 sm:mb-8 gap-4">
          <div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#1A1817] tracking-tight uppercase mb-2">
              MADE TO BE REMEMBERED.
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-normal leading-relaxed md:whitespace-nowrap max-w-none">
              Real moments. Creative frames. Iconic stories captured on smartphones and delivered instantly.
            </p>
          </div>

          {/* Instagram Follow CTA + Carousel Left / Right Buttons */}
          <div className="flex items-center gap-2 shrink-0 lg:mr-28">
            <a
              href={SITE_CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-3.5 rounded-md extruded-badge-ig text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition-transform hover:scale-[1.03] shadow-sm"
              aria-label={`Follow ${SITE_CONFIG.instagramHandle} on Instagram`}
            >
              <InstagramIcon className="w-4 h-4 shrink-0" />
              <span>Follow {SITE_CONFIG.instagramHandle}</span>
            </a>
            <button
              onClick={() => scroll('left')}
              className="w-9 h-9 rounded-md bg-white hover:bg-[#1A1817] hover:text-white text-[#1A1817] border border-[#E8E1D7] flex items-center justify-center transition-all cursor-pointer shadow-sm hover:shadow"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-9 h-9 rounded-md bg-white hover:bg-[#1A1817] hover:text-white text-[#1A1817] border border-[#E8E1D7] flex items-center justify-center transition-all cursor-pointer shadow-sm hover:shadow"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Reels Carousel: Large, impactful 9:16 vertical video cards on mobile and desktop */}
        <div
          ref={scrollContainerRef}
          className="flex gap-3 sm:gap-4 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {PORTFOLIO_DATA.map((item) => (
            <PortfolioCard
              key={item.id}
              item={item}
              isPlaying={playingId === item.id}
              onTogglePlay={() => handleTogglePlay(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
