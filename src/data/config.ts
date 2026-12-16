export const SITE = {
  name: 'cgphotopedia',
  tagline: "Chhattisgarh's Photography & Cinematography Hub",
  phone: '+919876543210',
  email: 'hello@cgphotopedia.in',
  address: 'Raipur, Chhattisgarh, India',
  instagram: 'https://instagram.com/cgphotopedia',
  facebook: 'https://facebook.com/cgphotopedia',
  youtube: 'https://youtube.com/@cgphotopedia',
  whatsapp: '919876543210',
};

export const CHHATTISGARH_DISTRICTS = [
  'Balod', 'Baloda Bazar', 'Balrampur', 'Bastar', 'Bemetara', 'Bijapur',
  'Bilaspur', 'Dantewada', 'Dhamtari', 'Durg', 'Gariaband', 'Janjgir-Champa',
  'Jashpur', 'Kanker', 'Kawardha', 'Kondagaon', 'Korba', 'Koriya',
  'Mahasamund', 'Mungeli', 'Narayanpur', 'Raigarh', 'Raipur', 'Rajnandgaon',
  'Sukma', 'Surajpur', 'Surguja',
] as const;

export const SERVICE_LEVELS = ['basic', 'premium', 'elite'] as const;
export type ServiceLevel = (typeof SERVICE_LEVELS)[number];

export const LEVEL_META: Record<ServiceLevel, { label: string; blurb: string }> = {
  basic: { label: 'Basic', blurb: 'Essential coverage for intimate functions' },
  premium: { label: 'Premium', blurb: 'Full-day coverage with cinematic films' },
  elite: { label: 'Elite', blurb: 'Luxury multi-day production, full crew' },
};

export const POST_TYPES = ['request', 'offer'] as const;
export type PostType = (typeof POST_TYPES)[number];

export const POST_CATEGORIES = [
  'Wedding', 'Pre-Wedding', 'Maternity', 'Baby Shoot', 'Event Coverage',
  'Portfolio', 'Product Shoot', 'Drone / Aerial',
] as const;
