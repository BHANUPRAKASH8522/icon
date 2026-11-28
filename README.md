# ICON_TALKS — Premium Mobile Videography & Instant Video Editing

> **"Your Moments. Our Frames. Delivered Instantly."**  
> *Shot on Mobile. Edited with Creativity. Delivered in a Day.*

A luxury, cinematic, dark-themed frontend website engineered for **Icon_Talks**, communicating the core competitive advantage of mobile videography + instant on-site editing + same-day delivery.

---

## ⚡ Tech Stack & Architecture

- **React 19** + **TypeScript**
- **Vite 6** (Blazing fast HMR and sub-3s production builds)
- **Tailwind CSS v4** (`@theme` tokens, P3 color support, custom viewfinder UI)
- **Framer Motion / Motion**
- **Lucide React** (Modern thin-line iconography + custom SVG brand marks)
- **No Backend / 100% Frontend Only**: Zero database, zero server API overhead, static host ready.

---

## 🎬 Features & Sections Built

1. **Navigation Bar**: Transparent-to-blur sticky header, brand logo with live pulse, desktop section jump links, mobile drawer menu, and highlighted "Book Your Shoot" action button.
2. **Cinematic Hero Section**: Full-screen video background, REC live pulsating badge, camera viewfinder corner guides, shutter/ISO metadata (`4K HDR 60FPS | LOG-C`), oversized headline, dual conversion CTAs, fast stats strip, and scroll indicator.
3. **Featured Video Showreel**: Dedicated 2026 director's cut container with letterboxed 16:9 framing, custom pulsing play trigger, and tech specs badge (`Shot 100% on Flagship Smartphones`).
4. **Our Services**: 6 comprehensive service cards with image backgrounds, turnaround time tags, feature checklists, and direct "Book This Service" prefill triggers:
   - *Event Videography*
   - *Instant Reel Editing*
   - *Same-Day Video Delivery*
   - *Social Media Content*
   - *Mobile Cinematic Shoots*
   - *Custom Video Packages*
5. **How It Works**: 4-stage transparent workflow (`01 Book Your Shoot` → `02 We Capture` → `03 We Edit` → `04 You Receive`) with step watermarks and connecting indicators.
6. **Featured Portfolio**: Asymmetric masonry grid with category filters (*All, Weddings, Events, Birthdays, Reels, Lifestyle*), video duration tags, delivery speed stamps, and click-to-play modal integration.
7. **Instant Editing Lab (Flagship Section)**: Highlighting the biggest competitive advantage with a 3-smartphone mockup interactive sequence:
   - *Stage 01 Camera Viewfinder (4K 60FPS REC)*
   - *Stage 02 Live On-Site Timeline (Beat-sync waveforms & color LUTs)*
   - *Stage 03 Delivered Instagram Reel (9:16 post ready before the party ends)*
8. **Why Choose Icon_Talks**: 4 core pillars (*Mobile-First Creativity, Fast Delivery, Social Media Ready, Every Occasion*) plus key performance metric strip.
9. **Occasions We Cover**: Horizontal scrolling visual gallery covering 8 celebration types with navigation arrows and responsive swipe snap points.
10. **Client Testimonials**: Authentic review cards with 5-star ratings, delivery turnaround badges, and client occasion details.
11. **Call-To-Action & Booking**: High-converting section with embedded booking form and direct WhatsApp chat trigger.
12. **Interactive Booking Enquiry Form & Modal**:
    - Full Name, Phone Number, Event Type, Event Date, Event Location, Preferred Service, and Message.
    - Client-side validation.
    - Transparently prepares a formatted WhatsApp enquiry deep-link (`https://wa.me/...`) and opens the client's WhatsApp with all details pre-filled.
13. **Cinematic Video Modal**: Supports responsive 16:9 widescreen and 9:16 vertical Reel formats with keyboard Escape and backdrop dismissal.
14. **Floating WhatsApp Action Button**: Sticky bottom-right button with expanding "Chat With Us" label.
15. **Footer**: Brand description, navigation links, services directory, and contact desk.

---

## 🛠️ Project Structure

```
├── public/
│   └── favicon.svg             # Custom SVG brand favicon
├── src/
│   ├── config/
│   │   └── site.ts             # Centralized business phone, links, and showreel config
│   ├── data/
│   │   ├── services.ts         # All 6 service definitions
│   │   ├── portfolio.ts        # 9 featured projects (Reels & Cinema videos)
│   │   ├── occasions.ts        # 8 occasion gallery items
│   │   ├── testimonials.ts     # Client reviews and turnaround ratings
│   │   └── process.ts          # 4 workflow steps
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   ├── utils/
│   │   └── whatsapp.ts         # WhatsApp deep link builder
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Showreel.tsx
│   │   ├── Services.tsx
│   │   ├── Process.tsx
│   │   ├── Portfolio.tsx
│   │   ├── InstantEditing.tsx
│   │   ├── WhyIconTalks.tsx
│   │   ├── Occasions.tsx
│   │   ├── Testimonials.tsx
│   │   ├── CTA.tsx
│   │   ├── BookingForm.tsx
│   │   ├── VideoModal.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css               # Tailwind CSS v4 design system
├── index.html
├── package.json
└── vite.config.ts
```

---

## ⚙️ How to Customize Business Information

To change the phone number, WhatsApp number, Instagram handle, or location across the entire website, simply edit `src/config/site.ts`:

```typescript
export const SITE_CONFIG = {
  brandName: "Icon_Talks",
  phone: "+91 98765 43210",
  whatsappNumber: "919876543210", // Clean digits for WhatsApp deep-links
  email: "connect@icontalks.studio",
  instagram: "https://instagram.com/icon_talks",
  location: "Hyderabad & Bangalore, India",
  // ...
};
```

---

## 🚀 Running the Project

```bash
# Start local development server
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```
