import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export type LegalTab = 'terms' | 'privacy';

interface LegalModalProps {
  isOpen: boolean;
  initialTab?: LegalTab;
  onClose: () => void;
  onOpenBooking?: (service?: string) => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  initialTab = 'terms',
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab, isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#1A1817]/75 backdrop-blur-md animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white border border-[#E8E1D7] rounded-lg shadow-[0_24px_64px_rgba(26,24,23,0.22)] max-h-[90vh] flex flex-col overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Tabs */}
        <div className="bg-[#FAF7F2] border-b border-[#E8E1D7] p-4 sm:p-5 pb-0 flex flex-col gap-3 relative z-10 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full ig-gradient animate-pulse" />
              <span className="font-heading font-black text-sm sm:text-base text-[#1A1817] uppercase tracking-tight">
                {SITE_CONFIG.brandName} <span className="text-[#6E6862] font-mono text-xs font-normal">/ LEGAL POLICIES</span>
              </span>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-md bg-white hover:bg-[#1A1817] text-[#1A1817] hover:text-white border border-[#E8E1D7] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Pill Switcher */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-none">
            <button
              onClick={() => setActiveTab('terms')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md font-mono text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'terms'
                  ? 'extruded-badge-ig text-white shadow-sm'
                  : 'bg-white text-[#6E6862] hover:text-[#1A1817] border border-[#E8E1D7]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Terms &amp; Conditions</span>
            </button>

            <button
              onClick={() => setActiveTab('privacy')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md font-mono text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'privacy'
                  ? 'extruded-badge-ig text-white shadow-sm'
                  : 'bg-white text-[#6E6862] hover:text-[#1A1817] border border-[#E8E1D7]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Privacy Policy</span>
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-4 sm:p-7 overflow-y-auto space-y-6 text-[#1A1817] text-xs sm:text-sm leading-relaxed">
          {/* ───────────────── TAB 1: TERMS & CONDITIONS ───────────────── */}
          {activeTab === 'terms' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-[#E8E1D7] pb-3">
                <span className="font-mono text-[10px] text-[#E1306C] font-bold uppercase tracking-wider">
                  Service Agreement · Effective Date: January 2026
                </span>
                <h3 className="font-heading font-black text-lg sm:text-xl text-[#1A1817] mt-1">
                  Terms &amp; Conditions of Service
                </h3>
                <p className="text-[#6E6862] text-xs mt-1">
                  Please review these terms before booking a shoot or instant editing package with {SITE_CONFIG.brandName}.
                </p>
              </div>

              {/* Section 1 */}
              <div>
                <h4 className="font-heading font-bold text-[#1A1817] text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E1306C]" />
                  1. 50% Advance Booking &amp; Slot Confirmation
                </h4>
                <p className="text-[#6E6862] mt-1.5">
                  To lock your date and assign our mobile cinematographers &amp; editors, a <strong className="text-[#1A1817]">50% non-refundable advance deposit</strong> is required at the time of booking. The remaining 50% balance must be cleared upon final delivery of edited footage or on the day of the event before final raw link handover.
                </p>
              </div>

              {/* Section 2 */}
              <div>
                <h4 className="font-heading font-bold text-[#1A1817] text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F56040]" />
                  2. Same-Day &amp; Instant On-Site Delivery Timelines
                </h4>
                <p className="text-[#6E6862] mt-1.5">
                  For packages including <em>Instant Reel Editing</em> (30–60 minutes on-site), delivery timelines are subject to timely shoot wrap and availability of on-site editing environment. Full event master reels and color-graded exports are delivered digitally via cloud download links within 24–48 hours of shoot completion.
                </p>
              </div>

              {/* Section 3 */}
              <div>
                <h4 className="font-heading font-bold text-[#1A1817] text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#833AB4]" />
                  3. Revisions &amp; Creative Modifications
                </h4>
                <p className="text-[#6E6862] mt-1.5">
                  Every booking includes <strong>one (1) complimentary round of revisions</strong> (such as audio track swap, pacing tweak, or caption adjustment) submitted within 48 hours of reel preview. Structural re-edits or late footage additions outside the original scope are billed at our standard hourly editing rate.
                </p>
              </div>

              {/* Section 4 */}
              <div>
                <h4 className="font-heading font-bold text-[#1A1817] text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1A1817]" />
                  4. Rescheduling &amp; Cancellation Policy
                </h4>
                <p className="text-[#6E6862] mt-1.5">
                  We understand dates change! Rescheduling requests made at least <strong>72 hours prior</strong> to the scheduled shoot will transfer your advance deposit to a newly agreed mutually available date without penalty. Cancellations made within 48 hours of the event forfeit the advance deposit due to crew reservation commitments.
                </p>
              </div>

              {/* Section 5 */}
              <div>
                <h4 className="font-heading font-bold text-[#1A1817] text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E1306C]" />
                  5. Portfolio &amp; Promotional Rights
                </h4>
                <p className="text-[#6E6862] mt-1.5">
                  Unless an exclusive non-disclosure agreement (NDA) is requested prior to the shoot, {SITE_CONFIG.brandName} reserves the right to showcase selected cinematic snippets, reels, or behind-the-scenes moments on our official portfolio, Instagram, and website for promotional showcase purposes.
                </p>
              </div>

              {/* Contact box */}
              <div className="bg-[#FAF7F2] border border-[#E8E1D7] rounded-md p-3.5 text-xs text-[#6E6862]">
                For custom legal agreements or brand NDA shoots, contact our studio team directly at{' '}
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#1A1817] font-semibold underline hover:text-[#E1306C]">
                  {SITE_CONFIG.email}
                </a>
                .
              </div>
            </div>
          )}

          {/* ───────────────── TAB 2: PRIVACY POLICY ───────────────── */}
          {activeTab === 'privacy' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-[#E8E1D7] pb-3">
                <span className="font-mono text-[10px] text-[#E1306C] font-bold uppercase tracking-wider">
                  Data Protection &amp; Confidentiality · Updated 2026
                </span>
                <h3 className="font-heading font-black text-lg sm:text-xl text-[#1A1817] mt-1">
                  Privacy &amp; Data Policy
                </h3>
                <p className="text-[#6E6862] text-xs mt-1">
                  How {SITE_CONFIG.brandName} collects, handles, and protects your personal details and media files.
                </p>
              </div>

              <div>
                <h4 className="font-heading font-bold text-[#1A1817] text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E1306C]" />
                  Information We Collect
                </h4>
                <p className="text-[#6E6862] mt-1.5">
                  When you submit an enquiry through our booking form or WhatsApp desk, we collect only the necessary details required to deliver our videography service:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-[#6E6862] pl-1">
                  <li>Full Name and contact phone number / WhatsApp handle</li>
                  <li>Event type, scheduled date, and venue / city location</li>
                  <li>Package preferences and creative shoot notes</li>
                </ul>
              </div>

              <div>
                <h4 className="font-heading font-bold text-[#1A1817] text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F56040]" />
                  How Your Data Is Used
                </h4>
                <p className="text-[#6E6862] mt-1.5">
                  Your information is strictly used for booking fulfillment, crew assignment, quote generation, and sending download links to your deliverables via Google Drive or WhatsApp. We <strong>never sell, rent, or trade</strong> your personal contact information to third parties or marketing brokers.
                </p>
              </div>

              <div>
                <h4 className="font-heading font-bold text-[#1A1817] text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#833AB4]" />
                  Footage Storage &amp; Cloud Archival
                </h4>
                <p className="text-[#6E6862] mt-1.5">
                  Original RAW mobile video footage is maintained in our high-speed cloud backups for <strong>14 days</strong> following project completion to allow for revision requests and safe client downloading. Clients are advised to download and maintain local backups of their deliverables.
                </p>
              </div>

              <div>
                <h4 className="font-heading font-bold text-[#1A1817] text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1A1817]" />
                  Your Rights &amp; Takedown Requests
                </h4>
                <p className="text-[#6E6862] mt-1.5">
                  You have the right to request the deletion of your personal contact data or the removal of any promotional reel featuring your likeness from our public channels at any time by emailing{' '}
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#1A1817] font-semibold underline hover:text-[#E1306C]">
                    {SITE_CONFIG.email}
                  </a>
                  .
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Bar */}
        <div className="bg-[#FAF7F2] border-t border-[#E8E1D7] px-4 sm:px-6 py-3 flex items-center justify-between text-xs text-[#6E6862] shrink-0">
          <div className="font-mono text-[11px]">
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}.
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-md bg-[#1A1817] hover:bg-[#333] text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
