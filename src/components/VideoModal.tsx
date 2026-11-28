import React, { useEffect, useRef } from 'react';
import { X, Sparkles } from 'lucide-react';
import { PortfolioItem } from '../types';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: PortfolioItem | null;
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, project }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const isVertical = project.aspectRatio === 'vertical';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${
          isVertical ? 'max-w-xs sm:max-w-md' : 'max-w-3xl lg:max-w-4xl'
        } max-h-[92vh] bg-[#111111] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 shadow-2xl flex flex-col my-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 bg-[#171717] border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span className="ig-gradient text-white text-[9px] sm:text-[10px] font-mono font-bold px-2 sm:px-2.5 py-0.5 rounded uppercase shadow shrink-0">
              {project.category}
            </span>
            <h3 className="font-heading font-bold text-xs sm:text-base text-white truncate">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:ig-gradient text-white flex items-center justify-center transition-all cursor-pointer shrink-0 ml-2"
            aria-label="Close modal"
          >
            <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Video Player */}
        <div className={`relative bg-black flex items-center justify-center overflow-hidden ${isVertical ? 'aspect-[9/16] max-h-[64vh] sm:max-h-[70vh]' : 'aspect-[16/9] max-h-[68vh]'}`}>
          <video
            ref={videoRef}
            src={project.videoUrl}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain"
            poster={project.thumbnailUrl || undefined}
          >
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Modal Footer Info */}
        <div className="p-4 sm:p-5 bg-[#171717] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <div className="text-white font-medium flex items-center gap-1.5 flex-wrap">
              <span>Client: {project.client}</span>
              <span className="text-white/30">·</span>
              <span className="text-[#A3A3A3]">{project.highlight}</span>
            </div>
            <div className="text-[#A3A3A3] text-[11px] mt-0.5 font-mono">
              Shot on Mobile · Edited with Creative Color Grade
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            {project.isClientDelivered && (
              <span className="bg-emerald-500/20 text-emerald-400 font-mono text-[10px] px-2.5 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Verified Client Delivery
              </span>
            )}
            <span className="bg-black/60 text-white font-mono px-3 py-1 rounded-full border border-[#E1306C]/40 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#E1306C]" />
              <span className="ig-text-gradient font-bold">{project.deliveryTime}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
