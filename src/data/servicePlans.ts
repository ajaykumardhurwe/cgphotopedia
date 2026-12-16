import type { ServiceLevel } from './config';

export interface PlanDetails {
  hours: string;
  crew: string;
  photos: string;
  video: string;
  features: string[];
}

export interface ServicePlan {
  id: string;
  title: string;
  type: 'photography' | 'cinematography';
  level: ServiceLevel;
  price: number;
  image: string;
  short: string;
  details: PlanDetails;
}

export const SERVICE_PLANS: ServicePlan[] = [
  {
    id: 'ph-basic',
    title: 'Classic Moments',
    type: 'photography',
    level: 'basic',
    price: 7999,
    image: 'https://images.pexels.com/photos/32309579/pexels-photo-32309579.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    short: 'Single-shooter coverage for haldi, sangeet or a small function.',
    details: {
      hours: 'Up to 4 hours',
      crew: '1 photographer',
      photos: '150+ edited photos',
      video: 'Not included',
      features: ['One event / function', 'Online gallery', '48-hour sneak peek', 'Basic retouching'],
    },
  },
  {
    id: 'ph-premium',
    title: 'Wedding Story',
    type: 'photography',
    level: 'premium',
    price: 24999,
    image: 'https://images.pexels.com/photos/32151000/pexels-photo-32151000.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    short: 'Two shooters covering the full wedding day, rituals to reception.',
    details: {
      hours: 'Up to 12 hours',
      crew: '2 photographers',
      photos: '400+ edited photos',
      video: '1-minute teaser reel',
      features: ['Full wedding day', 'Candid + traditional mix', 'Online gallery + pen drive', 'Drone highlights', '72-hour sneak peek'],
    },
  },
  {
    id: 'ph-elite',
    title: 'Royal Signature',
    type: 'photography',
    level: 'elite',
    price: 59999,
    image: 'https://images.pexels.com/photos/33118018/pexels-photo-33118018.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    short: 'Multi-day luxury coverage with a full creative crew and album.',
    details: {
      hours: 'Multi-day (3 events)',
      crew: '3 photographers + assistant',
      photos: '900+ edited photos',
      video: 'Reels at every event',
      features: ['Mehendi to reception', 'Premium 40-page album', 'Pre-wedding included', 'Dedicated coordinator', 'Same-day display setup'],
    },
  },
  {
    id: 'ci-basic',
    title: 'Reel Story',
    type: 'cinematography',
    level: 'basic',
    price: 9999,
    image: 'https://images.pexels.com/photos/10024703/pexels-photo-10024703.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    short: 'Cinematic short film of one function, delivered as reels.',
    details: {
      hours: 'Up to 4 hours',
      crew: '1 cinematographer',
      photos: 'Not included',
      video: '2-3 min film + 2 reels',
      features: ['Gimbal stabilised', 'Drone shots (where allowed)', 'Licensed music', '4K delivery'],
    },
  },
  {
    id: 'ci-premium',
    title: 'Cinematic Wedding Film',
    type: 'cinematography',
    level: 'premium',
    price: 32999,
    image: 'https://images.pexels.com/photos/10395639/pexels-photo-10395639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    short: 'Full-day film crew capturing your wedding like a movie.',
    details: {
      hours: 'Up to 12 hours',
      crew: '2 cinematographers + drone',
      photos: 'Not included',
      video: '15-20 min film + teaser',
      features: ['Cinematic colour grading', 'Same-day teaser edit', 'Wireless audio capture', 'Drone coverage', '4K master + web version'],
    },
  },
  {
    id: 'ci-elite',
    title: 'Destination Production',
    type: 'cinematography',
    level: 'elite',
    price: 74999,
    image: 'https://images.pexels.com/photos/13811053/pexels-photo-13811053.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    short: 'Multi-day destination-style production with a full film unit.',
    details: {
      hours: 'Multi-day (3 events)',
      crew: '4-member film unit',
      photos: 'Not included',
      video: '30-40 min film + documentary',
      features: ['Cinema-grade cameras', 'Dedicated editor on tour', 'Teasers for every event', 'Aerial + slider + crane shots', 'Premiere-night screening cut'],
    },
  },
];

export const levelRank: Record<ServiceLevel, number> = { basic: 0, premium: 1, elite: 2 };

export function whatsappLink(phone: string, plan: ServicePlan): string {
  const msg = [
    `Hi ${'cgphotopedia'} team!`,
    '',
    `I'm interested in the "${plan.title}" plan (${plan.type === 'photography' ? 'Photography' : 'Cinematography'} - ${plan.level}).`,
    `Price: Rs. ${plan.price.toLocaleString('en-IN')}`,
    '',
    'Please share availability and next steps.',
  ].join('\n');
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}
