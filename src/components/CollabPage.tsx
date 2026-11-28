import React, { useState } from 'react';
import { Smartphone, Video, Scissors, FolderGit2, Mail, Check, Copy, CheckCircle2, ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { buildDirectWhatsAppChatUrl } from '../utils/whatsapp';

interface CollabPageProps {
  onGoToHome: () => void;
  onGoToPricing: () => void;
  onOpenBooking: () => void;
}

const requirements = [
  {
    num: '01',
    tag: 'HARDWARE CRITERIA',
    headline: 'IPHONE MANDATORY',
    highlight: 'iPhone 15 Pro / 16 Pro / Pro Max with 4K ProRes',
    desc: 'You must own a flagship iPhone capable of 4K 60FPS ProRes Log recording with pristine optical glass. We rely exclusively on Apple mobile sensors for consistent studio color workflows.',
    icon: <Smartphone className="w-6 h-6 text-[#E1306C]" />,
    badgeColor: 'border-[#E1306C]/30 bg-[#E1306C]/5'
  },
  {
    num: '02',
    tag: 'SHOOTING SKILLS',
    headline: 'VIDEO TAKING EXPERIENCE',
    highlight: 'Mobile gimbal movement & candid crowd intuition',
    desc: 'Proven experience shooting live events, weddings, or college cultural fests. You know how to pull natural smiles, navigate crowd energy unobtrusively, and pull smooth cinematic tracking shots.',
    icon: <Video className="w-6 h-6 text-[#F56040]" />,
    badgeColor: 'border-[#F56040]/30 bg-[#F56040]/5'
  },
  {
    num: '03',
    tag: 'POST-PRODUCTION',
    headline: 'PROFESSIONAL EDITING',
    highlight: 'Beat-syncing, color grading & 30-min turnaround',
    desc: 'Mastery of Premiere Pro, Final Cut Pro, DaVinci Resolve, or CapCut Pro. You understand viral vertical pacing, speed-ramping, trending Instagram audio pairing, and rapid on-site exports.',
    icon: <Scissors className="w-6 h-6 text-[#833AB4]" />,
    badgeColor: 'border-[#833AB4]/30 bg-[#833AB4]/5'
  },
  {
    num: '04',
    tag: 'PROOF OF WORK',
    headline: 'PORTFOLIO MANDATORY',
    highlight: 'At least 3 high-energy vertical reels to showcase',
    desc: 'Applications without proof of work will not be reviewed. Send your Instagram creator handle, Behance, or Google Drive folder containing at least 3 completed vertical edits.',
    icon: <FolderGit2 className="w-6 h-6 text-[#FCAF45]" />,
    badgeColor: 'border-[#FCAF45]/30 bg-[#FCAF45]/5'
  }
];

const perks = [
  {
    title: 'STEADY HIGH-TICKET GIGS',
    detail: 'Get booked regularly for luxury weddings, corporate launches, music concerts, and fest afterparties.'
  },
  {
    title: 'RAPID SAME-DAY PAYOUTS',
    detail: 'Transparent compensation credited directly upon completion of project delivery milestones.'
  },
  {
    title: 'CREATIVE ECOSYSTEM',
    detail: 'Work alongside elite mobile creators, share workflows, and elevate your personal brand in mobile cinema.'
  },
  {
    title: 'MASTER ASSETS & LUTS',
    detail: 'Full access to our proprietary Instagram color grading LUTs, sound effects packs, and mobile rig kits.'
  }
];

export const CollabPage: React.FC<CollabPageProps> = ({ onGoToHome, onGoToPricing }) => {
  const [copied, setCopied] = useState(false);

  const emailSubject = encodeURIComponent("Creator Application — [Your Name] — Icon_Talks Collaboration");
  const emailBody = encodeURIComponent(
`Hi Icon_Talks Team,

I'm excited to apply to collaborate with Icon_Talks as a mobile videographer/editor.

Here are my details:
1. Full Name: 
2. City / Location: 
3. Phone Number: 
4. iPhone Model (15 Pro / 16 Pro / Pro Max): 
5. Editing Software (Premiere / FCPX / CapCut Pro / DaVinci): 
6. Portfolio Link (Google Drive / YouTube / Instagram Handle): 
7. Brief summary of past event experience: 

Looking forward to hearing from you!
`
  );

  const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${emailSubject}&body=${emailBody}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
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
          <span className="text-[#1A1817] font-bold">Collab With Us</span>
        </div>

        {/* Hero Header */}
        <div className="text-center max-w-4xl mx-auto mb-5 sm:mb-12">
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight mb-3">
            JOIN THE CREATOR SQUAD. <br />
            <span className="ig-text-gradient">SHOOT & EDIT WITH US.</span>
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-normal leading-relaxed max-w-none sm:whitespace-nowrap text-center">
            We are expanding our mobile cinematography network for luxury weddings, high-energy fests, and brand events.
          </p>
        </div>

        {/* 4 Mandatory Criteria Cards */}
        <div className="mb-6 sm:mb-16">
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-8">
            <h2 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-[#1A1817]">
              MANDATORY ELIGIBILITY CRITERIA.
            </h2>
            <p className="text-xs sm:text-sm text-[#6E6862] mt-1">
              Please review all four requirements carefully before submitting your application.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-1.5 sm:gap-5">
            {requirements.map((req) => (
              <div
                key={req.num}
                className="bg-white border border-[#E8E1D7] hover:border-[#1A1817] rounded-sm sm:rounded-lg p-2 sm:p-6 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 shadow-xs sm:shadow-[0_2px_8px_rgba(26,24,23,0.03)] hover:shadow-[0_8px_20px_rgba(26,24,23,0.06)] relative overflow-hidden"
              >
                <div>
                  {/* Top Row: Icon + Step */}
                  <div className="flex items-center justify-between mb-2 sm:mb-4 border-b border-[#E8E1D7] pb-1.5 sm:pb-3">
                    <div className="w-7 h-7 sm:w-11 sm:h-11 rounded-xs sm:rounded-md bg-[#FAF7F2] border border-[#E8E1D7] flex items-center justify-center group-hover:scale-105 transition-transform">
                      <div className="scale-75 sm:scale-100">{req.icon}</div>
                    </div>
                    <span className="text-[8px] sm:text-[11px] font-mono font-bold text-[#1A1817] tracking-widest">
                      {req.num}/04
                    </span>
                  </div>

                  {/* Subtag */}
                  <span className="hidden sm:block text-[10px] font-mono font-bold tracking-widest text-[#E1306C] uppercase mb-1">
                    {req.tag}
                  </span>

                  {/* Title */}
                  <h3 className="font-heading font-black text-[10px] sm:text-xl uppercase tracking-tight text-[#1A1817] mb-1 sm:mb-2 leading-tight line-clamp-2">
                    {req.headline}
                  </h3>

                  {/* Highlight pill */}
                  <div className="hidden sm:block bg-[#FAF7F2] border border-[#E8E1D7] rounded-sm p-2 mb-3">
                    <span className="text-[11px] font-mono font-bold text-[#1A1817] block leading-tight">
                      ✦ {req.highlight}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="hidden sm:block text-xs text-[#6E6862] leading-relaxed">
                    {req.desc}
                  </p>
                </div>

                <div className="pt-1.5 sm:pt-4 mt-2 sm:mt-6 border-t border-[#E8E1D7] flex items-center justify-between text-[7px] sm:text-[10px] font-mono text-[#6E6862]">
                  <span className="uppercase tracking-widest font-semibold hidden sm:inline">STATUS</span>
                  <span className="font-bold text-[#1A1817]">MANDATORY</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application Process Box (Apply via Mail) */}
        <div className="w-full bg-white border border-[#E8E1D7] rounded-md sm:rounded-lg p-4 sm:p-10 lg:p-12 mb-6 sm:mb-16 shadow-[0_4px_24px_rgba(26,24,23,0.04)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            
            {/* Left Column: Mail Instructions & Template */}
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#E1306C] block">
                OFFICIAL APPLICATION PROCEDURE
              </span>
              <h2 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-[#1A1817] uppercase tracking-tight leading-tight">
                APPLY THROUGH MAIL ONLY.
              </h2>
              <p className="text-xs sm:text-sm text-[#6E6862] leading-relaxed">
                To maintain studio standards and review portfolios properly, all creator collaboration requests must be sent to our official desk email. We review every application and respond within 48 hours.
              </p>

              {/* What to include list */}
              <div className="space-y-2.5 pt-2">
                <div className="flex items-start gap-2.5 text-xs text-[#1A1817]">
                  <CheckCircle2 className="w-4 h-4 text-[#E1306C] shrink-0 mt-0.5" />
                  <span><strong>Device Specs:</strong> State your exact iPhone model (15 Pro, 16 Pro, or Pro Max).</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#1A1817]">
                  <CheckCircle2 className="w-4 h-4 text-[#E1306C] shrink-0 mt-0.5" />
                  <span><strong>Software Stack:</strong> Your primary editing software (Premiere / FCPX / CapCut Pro / DaVinci).</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#1A1817]">
                  <CheckCircle2 className="w-4 h-4 text-[#E1306C] shrink-0 mt-0.5" />
                  <span><strong>Portfolio / Reel Links:</strong> Links to 3+ vertical reels (Instagram handle or Google Drive folder).</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#1A1817]">
                  <CheckCircle2 className="w-4 h-4 text-[#E1306C] shrink-0 mt-0.5" />
                  <span><strong>City & Availability:</strong> Your primary city and weekend availability.</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 flex-wrap">
                <a
                  href={mailtoUrl}
                  className="ig-gradient text-white text-xs font-black uppercase tracking-wider px-6 py-3.5 rounded-md flex items-center gap-2 ig-glow shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open Mail to Apply</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="bg-white border-2 border-[#1A1817] text-[#1A1817] hover:bg-[#1A1817] hover:text-white text-xs font-bold uppercase tracking-wider px-5 py-3.5 rounded-md flex items-center gap-2 transition-all cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-[#25D366]" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied Email!' : 'Copy Email Address'}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Visual Email Card Preview */}
            <div className="lg:col-span-5">
              <div className="bg-[#FAF7F2] border border-[#E8E1D7] rounded-md sm:rounded-lg p-4 sm:p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#E8E1D7] pb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#6E6862]">
                    OFFICIAL INBOX
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse"></span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase text-[#6E6862] block">TO:</span>
                  <p className="font-heading font-black text-sm sm:text-base text-[#1A1817] break-all">
                    {SITE_CONFIG.email}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase text-[#6E6862] block">SUBJECT:</span>
                  <p className="text-xs font-mono text-[#1A1817] bg-white p-2.5 rounded border border-[#E8E1D7]">
                    Creator Application — [Your Name] — [City]
                  </p>
                </div>

                <div className="pt-2 text-[11px] text-[#6E6862] leading-relaxed border-t border-[#E8E1D7]">
                  💡 <em>Tip: Include uncompressed Instagram links or direct Google Drive videos for fastest evaluation.</em>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Why Collaborate With Icon_Talks (Studio Perks) */}
        <div className="mb-6 sm:mb-16">
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-8">
            <h2 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#1A1817]">
              WHY WORK WITH ICON_TALKS?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {perks.map((perk, i) => (
              <div
                key={i}
                className="bg-white border border-[#E8E1D7] rounded-md sm:rounded-lg p-3.5 sm:p-5 flex flex-col justify-between hover:border-[#1A1817] transition-all shadow-sm"
              >
                <div>
                  <span className="font-mono font-bold text-xs text-[#E1306C] block mb-2">
                    0{i + 1}
                  </span>
                  <h4 className="font-heading font-black text-sm uppercase tracking-tight mb-2">
                    {perk.title}
                  </h4>
                  <p className="text-[11px] text-[#6E6862] leading-relaxed">
                    {perk.detail}
                  </p>
                </div>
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
                READY TO WORK <span className="ig-text-gradient">TOGETHER?</span>
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-[#6E6862] font-semibold leading-relaxed lg:whitespace-nowrap lg:max-w-none">
                Send your portfolio to {SITE_CONFIG.email} or ping our desk on WhatsApp.
              </p>
              <div className="flex items-center gap-2.5 sm:gap-3.5 pt-1.5 flex-wrap">
                <a
                  href={mailtoUrl}
                  className="ig-gradient text-white text-[10px] sm:text-sm font-black uppercase tracking-wider px-4 sm:px-7 py-2 sm:py-4 rounded-md flex items-center gap-1.5 sm:gap-2 ig-glow shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0" />
                  <span>Send Mail Now</span>
                </a>
                <button
                  onClick={onGoToPricing}
                  className="bg-[#1A1817] text-white text-[10px] sm:text-sm font-black uppercase tracking-wider px-4 sm:px-7 py-2 sm:py-4 rounded-md hover:bg-[#333] hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-md"
                >
                  View Packages →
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
                alt="Icon Talks Ambassador Pointing to CTA"
                className="w-auto h-[320px] sm:h-[380px] lg:h-[440px] max-h-none object-contain object-bottom filter drop-shadow-[0_20px_35px_rgba(26,24,23,0.25)] select-none pointer-events-none -mt-24 sm:-mt-32 lg:-mt-36 -mb-2.5 sm:-mb-3.5 relative z-20"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
