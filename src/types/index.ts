export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  badge: string;
  features: string[];
  turnaround: string;
  imageUrl: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: 'Weddings' | 'Events' | 'Birthdays' | 'Reels' | 'Lifestyle';
  duration: string;
  deliveryTime: string;
  thumbnailUrl: string;
  videoUrl: string;
  aspectRatio: 'vertical' | 'widescreen';
  highlight: string;
  isClientDelivered?: boolean;
}

export interface OccasionItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  tag: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  occasion: string;
  location: string;
  quote: string;
  deliverySpeed: string;
  rating: number;
  avatarUrl: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
  iconName: string;
}

export interface BookingFormData {
  fullName: string;
  phoneNumber: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  preferredService: string;
  message: string;
}
