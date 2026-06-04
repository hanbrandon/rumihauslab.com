import { ServiceOffer, ServiceStation, PricingPlan } from '../types';

export const SERVICES: ServiceOffer[] = [
  {
    id: 'basic-cleaning',
    title: 'Basic Cleaning',
    description: 'Remove dirt and everyday wear for a fresh look.',
    icon: 'Droplets',
  },
  {
    id: 'deep-cleaning',
    title: 'Deep Cleaning',
    description: 'Thorough interior and exterior cleaning for complete restoration.',
    icon: 'Layers',
  },
  {
    id: 'stain-removal',
    title: 'Stain Removal',
    description: 'Targeted treatment for tough stains using specialized chemistry.',
    icon: 'Pipette',
  },
  {
    id: 'sneaker-restoration',
    title: 'Sneaker Restoration',
    description: 'Bring old or worn sneakers back to life with premium care.',
    icon: 'Sparkles',
  },
  {
    id: 'odor-treatment',
    title: 'Odor Treatment',
    description: 'Eliminate unwanted smells and bacteria at the molecular level.',
    icon: 'Zap',
  },
];

export const STATIONS: ServiceStation[] = [
  {
    id: '1',
    name: 'RumiHaus Lab Los Angeles',
    phone: '213-555-0123',
    address: '742 S Hill St, Los Angeles, CA 90014',
    location: 'Los Angeles County',
    rating: 4.9,
    services: ['Basic Cleaning', 'Deep Cleaning', 'Stain Removal'],
  },
  {
    id: '2',
    name: 'RumiHaus Lab Irvine',
    phone: '949-555-0456',
    address: '800 Spectrum Center Dr, Irvine, CA 92618',
    location: 'Orange County',
    rating: 5.0,
    services: ['Deep Cleaning', 'Restoration', 'Odor Treatment'],
  },
  {
    id: '3',
    name: 'RumiHaus Lab Long Beach',
    phone: '562-555-0789',
    address: '210 E Ocean Blvd, Long Beach, CA 90802',
    location: 'Los Angeles County',
    rating: 4.8,
    services: ['Basic Cleaning', 'Stain Removal', 'Odor Treatment'],
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic-clean',
    title: 'Basic Clean',
    price: 35,
    description: 'Essential cleaning for everyday freshness.',
    image: '/pricing-basic.png',
    features: [
      'Exterior wipe & brush',
      'Lace cleaning',
      'Light stain treatment',
      '2-day turnaround',
    ],
  },
  {
    id: 'premium-care',
    title: 'Premium Care',
    price: 49,
    description: 'Deep cleaning and restoration for like-new results.',
    image: '/pricing-premium.png',
    features: [
      'Full interior & exterior clean',
      'Deep stain removal',
      'Deodorizing treatment',
      'Sole whitening',
      '3-day turnaround',
    ],
    popular: true,
  },
];
