import React, { useState } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { BookingFormData } from '../types';
import { buildWhatsAppBookingUrl } from '../utils/whatsapp';
import { SITE_CONFIG } from '../config/site';
import { supabase } from '../lib/supabase';

// ─── Google Sheets CRM Integration ───────────────────────────────────────────
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbyIUidhrdR_Vs-_GmN7RBdBovUM-C39VyVhgY88BYvc_Htrb6TQGy8_SO-K4XPNxHiR/exec';

/** Records booking directly to Google Sheets CRM — never blocks the WhatsApp flow */
async function recordToSheet(data: BookingFormData): Promise<void> {
  if (!GOOGLE_SHEET_URL || GOOGLE_SHEET_URL.startsWith('YOUR_')) return;
  try {
    // text/plain avoids browser CORS preflight check on Google Apps Script
    await fetch(GOOGLE_SHEET_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data),
      mode: 'no-cors',
    });
  } catch (err) {
    // Silently fail so client's WhatsApp redirect always succeeds
  }
}

/** Records booking to Supabase — never blocks the WhatsApp flow */
async function recordToSupabase(data: BookingFormData): Promise<void> {
  if (!supabase) return;
  try {
    const { error } = await supabase.from('bookings').insert({
      full_name: data.fullName.trim(),
      phone_number: data.phoneNumber.trim(),
      event_type: data.eventType,
      event_date: data.eventDate,
      event_location: data.eventLocation.trim(),
      preferred_service: data.preferredService,
      message: data.message.trim(),
      source: 'website_booking_form',
    });
    if (error) {
      console.error('Supabase booking insert error:', error.message);
    }
  } catch (err) {
    console.error('Supabase booking request failed:', err);
  }
}

/** Sends booking notification email via serverless endpoint — never blocks WhatsApp */
async function recordToEmail(data: BookingFormData): Promise<void> {
  try {
    await fetch('/api/send-booking-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  } catch {
    // Silently fail so client's WhatsApp redirect always succeeds
  }
}

interface BookingFormProps {
  initialService?: string;
  onSuccess?: () => void;
  isModal?: boolean;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  initialService = '',
  onSuccess,
  isModal = false
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phoneNumber: '',
    eventType: 'Weddings & Engagements',
    eventDate: '',
    eventLocation: '',
    preferredService: initialService || 'Instant Reel Editing',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const eventTypes = [
    'Weddings & Engagements',
    'Birthday Celebration',
    'Pre-Wedding Shoot',
    'Corporate Event',
    'College Fest & Cultural',
    'Anniversary Gala',
    'Product Launch & Pop-up',
    'Social Media Content Shoot',
    'Other Special Occasion'
  ];

  const serviceOptions = [
    'Silver Package (₹1,999 · 40s High-Energy Reel)',
    'Gold Package (₹2,499 · 1-Min Cinematic Reel)',
    'Instant Reel Editing (30–60 Mins On-Site)',
    'Event Videography (Same-Day Delivery)',
    'Mobile Cinematic Shoot',
    'Custom Video / Multi-Day Retainer'
  ];

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof BookingFormData, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your name';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (formData.phoneNumber.trim().length < 8) {
      newErrors.phoneNumber = 'Please enter a valid phone number';
    }

    if (!formData.eventDate) {
      newErrors.eventDate = 'Please pick your event date';
    }

    if (!formData.eventLocation.trim()) {
      newErrors.eventLocation = 'Event city or venue location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // 1. Await Google Sheet, Supabase, and email notification in parallel without blocking WhatsApp
    try {
      await Promise.race([
        Promise.allSettled([
          recordToSheet(formData),
          recordToSupabase(formData),
          recordToEmail(formData),
        ]),
        new Promise((resolve) => setTimeout(resolve, 1500))
      ]);
    } catch {
      // Continue to WhatsApp even if network is slow
    }

    setIsSubmitting(false);
    setIsSent(true);

    const whatsappUrl = buildWhatsAppBookingUrl(formData);

    // 2. Open WhatsApp chat
    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (onSuccess) {
        onSuccess();
      }
    }, 500);
  };

  return (
    <div className={`w-full ${isModal ? '' : 'bg-transparent'}`}>
      <div className="mb-4">
        <h3 className="font-heading font-black text-xl sm:text-2xl text-[#1A1817] uppercase tracking-tight">
          LOCK YOUR <span className="ig-text-gradient">EVENT DATE.</span>
        </h3>
        <p className="text-xs text-[#6E6862] mt-0.5 font-normal leading-relaxed">
          Submit your event details &amp; connect with our team on WhatsApp.
        </p>
      </div>

      {isSent ? (
        <div className="p-6 text-center bg-[#FAF7F2] rounded-md sm:rounded-lg border border-[#E1306C]/40 flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-3">
            <CheckCircle className="w-6 h-6" />
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 font-mono text-[10px] font-bold uppercase tracking-wider mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
            Submitted
          </span>

          <h4 className="font-heading font-black text-lg text-[#1A1817] mb-1.5 uppercase">
            Opening WhatsApp Chat...
          </h4>
          <p className="text-xs text-[#6E6862] max-w-sm font-normal mb-4">
            Your booking enquiry is submitted. Tap "Send" in WhatsApp to confirm shoot dates with our team.
          </p>
          <a
            href={buildWhatsAppBookingUrl(formData)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 ig-gradient text-white font-heading font-bold text-xs uppercase px-5 py-3 rounded-md ig-glow hover:scale-[1.01] active:scale-[0.99] transition-all"
          >
            <span>Open WhatsApp Chat Now</span>
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3 text-left">
          {/* Row 1: Name and Phone — 2-2 on mobile */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <div>
              <label className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#6E6862] font-semibold mb-1 truncate">
                Full Name *
              </label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="e.g. Rahul Sharma"
                className={`w-full bg-[#FAF7F2] border ${
                  errors.fullName ? 'border-red-500' : 'border-[#E8E1D7] focus:border-[#E1306C]'
                } rounded-md px-2.5 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-[#1A1817] placeholder-[#6E6862]/50 focus:outline-none transition-colors`}
              />
              {errors.fullName && (
                <span className="text-[10px] text-red-500 mt-0.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.fullName}
                </span>
              )}
            </div>

            <div>
              <label className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#6E6862] font-semibold mb-1 truncate">
                Phone Number *
              </label>
              <input
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                placeholder="e.g. +91 85228 17622"
                className={`w-full bg-[#FAF7F2] border ${
                  errors.phoneNumber ? 'border-red-500' : 'border-[#E8E1D7] focus:border-[#E1306C]'
                } rounded-md px-2.5 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-[#1A1817] placeholder-[#6E6862]/50 focus:outline-none transition-colors`}
              />
              {errors.phoneNumber && (
                <span className="text-[10px] text-red-500 mt-0.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.phoneNumber}
                </span>
              )}
            </div>
          </div>

          {/* Row 2: Event Type & Date — 2-2 on mobile */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <div>
              <label className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#6E6862] font-semibold mb-1 truncate">
                Event Type *
              </label>
              <select
                value={formData.eventType}
                onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                className="w-full bg-[#FAF7F2] border border-[#E8E1D7] focus:border-[#E1306C] rounded-md px-2 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-[#1A1817] focus:outline-none transition-colors cursor-pointer"
              >
                {eventTypes.map((type) => (
                  <option key={type} value={type} className="bg-white text-[#1A1817]">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#6E6862] font-semibold mb-1 truncate">
                Event Date *
              </label>
              <input
                type="date"
                value={formData.eventDate}
                onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                className={`w-full bg-[#FAF7F2] border ${
                  errors.eventDate ? 'border-red-500' : 'border-[#E8E1D7] focus:border-[#E1306C]'
                } rounded-md px-2 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-[#1A1817] focus:outline-none transition-colors`}
              />
              {errors.eventDate && (
                <span className="text-[10px] text-red-500 mt-0.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.eventDate}
                </span>
              )}
            </div>
          </div>

          {/* Row 3: Location and Preferred Service — 2-2 on mobile */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <div>
              <label className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#6E6862] font-semibold mb-1 truncate">
                Location / City *
              </label>
              <input
                type="text"
                value={formData.eventLocation}
                onChange={(e) => setFormData({ ...formData, eventLocation: e.target.value })}
                placeholder="e.g. Hyderabad, Vizag, Vijayawada"
                className={`w-full bg-[#FAF7F2] border ${
                  errors.eventLocation ? 'border-red-500' : 'border-[#E8E1D7] focus:border-[#E1306C]'
                } rounded-md px-2.5 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-[#1A1817] placeholder-[#6E6862]/50 focus:outline-none transition-colors`}
              />
              {errors.eventLocation && (
                <span className="text-[10px] text-red-500 mt-0.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.eventLocation}
                </span>
              )}
            </div>

            <div>
              <label className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#6E6862] font-semibold mb-1 truncate">
                Preferred Service *
              </label>
              <select
                value={formData.preferredService}
                onChange={(e) => setFormData({ ...formData, preferredService: e.target.value })}
                className="w-full bg-[#FAF7F2] border border-[#E8E1D7] focus:border-[#E1306C] rounded-md px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-[#1A1817] focus:outline-none transition-colors cursor-pointer"
              >
                {serviceOptions.map((svc) => (
                  <option key={svc} value={svc} className="bg-white text-[#1A1817]">
                    {svc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Message / Details */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-[#6E6862] font-semibold mb-1">
              Additional Details / Ideas (Optional)
            </label>
            <textarea
              rows={2}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Timing, music preferences, or special moments..."
              className="w-full bg-[#FAF7F2] border border-[#E8E1D7] focus:border-[#E1306C] rounded-md px-3.5 py-2 text-xs sm:text-sm text-[#1A1817] placeholder-[#6E6862]/50 focus:outline-none transition-colors resize-none"
            ></textarea>
          </div>

          {/* Compact 50% Advance Booking Policy & WhatsApp Notice */}
          <div className="bg-[#FAF7F2] p-2.5 sm:p-3 rounded-md border border-[#E1306C]/30 flex items-start gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-[#E1306C]/10 text-[#E1306C] font-mono font-bold text-[9px] uppercase tracking-wider shrink-0 mt-0.5">
              50% ADVANCE
            </span>
            <p className="text-[11px] text-[#6E6862] leading-tight">
              <strong className="text-[#1A1817]">{SITE_CONFIG.brandName} Policy:</strong> 50% advance locks your date & crew; 50% on delivery. Submitting will format your details directly to WhatsApp.
            </p>
          </div>

          {/* Submit Button in 3D Extruded Style */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full extruded-badge-ig disabled:opacity-75 text-white font-heading font-black py-3 sm:py-3.5 px-4 rounded-md flex items-center justify-center cursor-pointer shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2 text-xs uppercase tracking-wider">
                <span className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin shrink-0" />
                <span>Submitting...</span>
              </span>
            ) : (
              <div className="flex items-center justify-center gap-2 text-center max-w-full">
                <span className="text-[11px] sm:text-xs uppercase tracking-wider">
                  Submit Enquiry &amp; Connect on WhatsApp
                </span>
              </div>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
