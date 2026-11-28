import { BookingFormData } from '../types';
import { SITE_CONFIG } from '../config/site';

/**
 * Builds a clean, professional WhatsApp booking enquiry message.
 * Uses clean standard text formatting without broken emoji symbols.
 */
export function buildWhatsAppBookingUrl(formData: BookingFormData): string {
  const lines = [
    `*NEW BOOKING ENQUIRY — ${SITE_CONFIG.brandName.toUpperCase()}*`,
    ``,
    `*Name:* ${formData.fullName.trim()}`,
    `*Phone:* ${formData.phoneNumber.trim()}`,
    `*Event Type:* ${formData.eventType}`,
    `*Event Date:* ${formData.eventDate}`,
    `*Location:* ${formData.eventLocation.trim()}`,
    `*Selected Service:* ${formData.preferredService}`,
    `*Advance Policy:* 50% Advance to confirm date & crew`,
    ``,
    `*Client Message:*`,
    formData.message && formData.message.trim() ? formData.message.trim() : 'None provided',
    ``,
    `---`,
    `_Sent via ${SITE_CONFIG.brandName} Website_`
  ];

  const message = lines.join('\n');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodedMessage}`;
}

/**
 * Direct chat greeting without symbols
 */
export function buildDirectWhatsAppChatUrl(customText?: string): string {
  const defaultText = `Hi ${SITE_CONFIG.brandName}, I would like to inquire about your mobile videography and instant reel editing services.`;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(customText || defaultText)}`;
}
