import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { PortfolioItem } from '../types';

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
    <section id="portfolio" className="py-5 sm:py-12 bg-[#FAF7F2] reels-textured-bg relative">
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

          {/* Carousel Left / Right Buttons */}
          <div className="flex items-center gap-2 shrink-0">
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
