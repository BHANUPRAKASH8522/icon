import { ProcessStep } from '../types';

export const PROCESS_DATA: ProcessStep[] = [
  {
    step: '01',
    title: 'BOOK YOUR SHOOT',
    subtitle: 'Consultation & Date Lock',
    description: 'Select your event occasion, date, and preferred turnaround package. We coordinate shot lists and music vibes with you.',
    highlight: 'Quick 2-minute booking over WhatsApp',
    iconName: 'CalendarCheck'
  },
  {
    step: '02',
    title: 'WE CAPTURE',
    subtitle: 'Agile Mobile Cinematography',
    description: 'Our mobile videographer arrives with flagship mobile rigs, gimbals, and pro audio gear to capture authentic candid energy from intimate angles.',
    highlight: 'Unobtrusive, cinematic, 4K HDR',
    iconName: 'Smartphone'
  },
  {
    step: '03',
    title: 'WE EDIT',
    subtitle: 'Real-Time / Same-Day Crafting',
    description: 'Our dedicated editor cuts the footage, color grades with cinematic LUTs, syncs trending beats, and crafts vertical and widescreen master reels.',
    highlight: 'Live on-site editing available',
    iconName: 'Sliders'
  },
  {
    step: '04',
    title: 'YOU RECEIVE',
    subtitle: 'Instant Cloud Delivery',
    description: 'Receive ready-to-share vertical Reels and cinematic 4K exports instantly or within the same day. Post while the energy is still buzzing.',
    highlight: 'Zero waiting for weeks',
    iconName: 'Sparkles'
  }
];
