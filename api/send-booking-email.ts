import { Resend } from 'resend';

interface VercelRequest {
  method?: string;
  body?: Record<string, unknown> | string;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'RESEND_API_KEY is not configured' });
  }

  const rawBody = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const fullName = String(rawBody.fullName || '').trim();
  const phoneNumber = String(rawBody.phoneNumber || '').trim();
  const eventType = String(rawBody.eventType || '').trim();
  const eventDate = String(rawBody.eventDate || '').trim();
  const eventLocation = String(rawBody.eventLocation || '').trim();
  const preferredService = String(rawBody.preferredService || '').trim();
  const message = String(rawBody.message || '').trim();

  if (!fullName || !phoneNumber || !eventDate || !eventLocation) {
    return res.status(400).json({ error: 'Missing required booking fields' });
  }

  const toEmail = process.env.BOOKING_NOTIFY_EMAIL || 'bhanuchilakala2@gmail.com';
  const resend = new Resend(apiKey);

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1A1817;">
      <h2 style="margin-bottom: 16px; border-bottom: 2px solid #E1306C; padding-bottom: 8px;">
        New Icon Talks Booking
      </h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px 0; font-weight: bold; width: 150px;">Name:</td><td>${escapeHtml(fullName)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Phone:</td><td>${escapeHtml(phoneNumber)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Event Type:</td><td>${escapeHtml(eventType)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Event Date:</td><td>${escapeHtml(eventDate)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Location:</td><td>${escapeHtml(eventLocation)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Service:</td><td>${escapeHtml(preferredService)}</td></tr>
        ${message ? `<tr><td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Notes:</td><td>${escapeHtml(message)}</td></tr>` : ''}
      </table>
    </div>
  `;

  try {
    const { data, error } = await resend.emails.send({
      from: 'Icon Talks Bookings <onboarding@resend.dev>',
      to: toEmail,
      subject: `New Booking: ${fullName} — ${eventType} (${eventDate})`,
      html,
    });

    if (error) {
      return res.status(502).json({ error: error.message });
    }

    return res.status(200).json({ ok: true, id: data?.id });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to send email';
    return res.status(500).json({ error: msg });
  }
}
