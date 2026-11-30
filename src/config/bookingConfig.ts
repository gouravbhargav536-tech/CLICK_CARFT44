/**
 * ============================================================================
 * CENTRAL EDITABLE CONFIGURATION — ALL SERVICES, CALCULATOR, EMAILJS & PAYMENTS
 * Update any email, phone, price, payment link, or EmailJS key here.
 * ============================================================================
 */

export type CurrencyCode = 'INR' | 'GBP';

export interface BookableServiceConfig {
  id: string;
  name: string;
  priceINR: number;
  priceGBP: number;
  billingUnit: string; // e.g. '/ week', '/ 2 days', '/ month', 'one-time'
  includesWebsite?: boolean;
  shortDesc?: string;
}

export interface CustomBookingDetails {
  customPriceINR?: number;
  customPriceGBP?: number;
  planSummary?: string;
  includeWebsiteAddon?: boolean;
}

export const BOOKING_CONFIG = {
  // 1) Owner Contact & Branding
  MY_EMAIL: 'clickcraftcraft@gmail.com',
  WHATSAPP_NUMBER: '919376124893', // Country code + number without '+' or spaces
  CONSULTANT_NAME: 'Amerjeet Kumar',

  // 2) Standard Pricing Constants (INR & approximate GBP equivalents)
  WEEKLY_PLAN_INR: 599,
  WEEKLY_PLAN_GBP: 6,
  ASTRO_NUMEROLOGY_2DAY_INR: 566,
  ASTRO_NUMEROLOGY_2DAY_GBP: 6,
  WEBSITE_ADDON_INR: 5000,
  WEBSITE_ADDON_GBP: 49,
  JEWELLERY_MONTHLY_INR: 15000,
  JEWELLERY_MONTHLY_GBP: 149,
  COACHING_MONTHLY_INR: 30000,
  COACHING_MONTHLY_GBP: 299,

  // 3) Optional Payment Gateway Config (Set PAYMENT_ENABLED = true when live)
  PAYMENT_ENABLED: false,
  RAZORPAY_KEY_ID: 'rzp_test_REPLACE_WITH_YOUR_KEY',
  PAYMENT_LINK: 'https://buy.stripe.com/REPLACE_WITH_GBP_PAYMENT_LINK',

  // 4) EmailJS Automatic Email Configuration (https://www.emailjs.com/)
  EMAILJS_SERVICE_ID: 'YOUR_EMAILJS_SERVICE_ID',
  EMAILJS_TEMPLATE_ID: 'YOUR_EMAILJS_OWNER_TEMPLATE_ID',
  EMAILJS_VISITOR_TEMPLATE_ID: 'YOUR_EMAILJS_VISITOR_TEMPLATE_ID',
  EMAILJS_PUBLIC_KEY: 'YOUR_EMAILJS_PUBLIC_KEY',
};

/**
 * Editable catalog of ALL services available across Services, Pricing & Booking Modal.
 */
export const BOOKABLE_SERVICES: BookableServiceConfig[] = [
  {
    id: 'weekly-starter-ads',
    name: 'Weekly Starter Ad Plan',
    priceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR,
    priceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP,
    billingUnit: '/ week',
    shortDesc: 'Custom weekly Meta Ads campaign setup to test and bring daily WhatsApp leads.',
  },
  {
    id: 'astrology-numerology-ads',
    name: 'Astrology & Numerology Ad Campaign',
    priceINR: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_INR,
    priceGBP: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_GBP,
    billingUnit: '/ 2 days (without website)',
    shortDesc: 'Focused 2-day Meta Ad campaign for Astrology & Numerology consultations (without website). Add a website for ₹5,000.',
  },
  {
    id: 'website-creation',
    name: 'Website / Landing Page Creation',
    priceINR: BOOKING_CONFIG.WEBSITE_ADDON_INR,
    priceGBP: BOOKING_CONFIG.WEBSITE_ADDON_GBP,
    billingUnit: 'one-time',
    includesWebsite: true,
    shortDesc: 'Fast, mobile-first conversion website with WhatsApp integration and lead capture form.',
  },
  {
    id: 'jewellery-monthly-plan',
    name: 'Jewellery Business Monthly Plan (Site + Ads)',
    priceINR: BOOKING_CONFIG.JEWELLERY_MONTHLY_INR,
    priceGBP: BOOKING_CONFIG.JEWELLERY_MONTHLY_GBP,
    billingUnit: '/ month',
    includesWebsite: true,
    shortDesc: 'Complete 1-month jewellery marketing package including jewellery website & bridal ad campaigns.',
  },
  {
    id: 'coaching-monthly-plan',
    name: 'Coaching & EdTech Monthly Plan (Site + Ads)',
    priceINR: BOOKING_CONFIG.COACHING_MONTHLY_INR,
    priceGBP: BOOKING_CONFIG.COACHING_MONTHLY_GBP,
    billingUnit: '/ month',
    includesWebsite: true,
    shortDesc: 'Full monthly student admission funnel, coaching website, and daily inquiry ads.',
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    priceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR,
    priceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP,
    billingUnit: '/ week',
  },
  {
    id: 'business-growth',
    name: 'Business Growth',
    priceINR: 2396, // 4 weeks * 599
    priceGBP: 24,
    billingUnit: '/ month',
  },
  {
    id: 'advertising',
    name: 'Impactful Advertising',
    priceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR,
    priceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP,
    billingUnit: '/ week',
  },
  {
    id: 'business-analytics',
    name: 'Business Analytics',
    priceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR,
    priceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP,
    billingUnit: '/ week',
  },
  {
    id: 'creative-strategy',
    name: 'Creative Strategy',
    priceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR,
    priceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP,
    billingUnit: '/ week',
  },
  {
    id: 'sell-car',
    name: 'Sell Old Car by Ad',
    priceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR,
    priceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP,
    billingUnit: '/ week',
  },
  {
    id: 'astrology-ads',
    name: 'Astrology Ads',
    priceINR: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_INR,
    priceGBP: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_GBP,
    billingUnit: '/ 2 days (without website)',
  },
  {
    id: 'landing-page',
    name: 'Landing Page Creation',
    priceINR: BOOKING_CONFIG.WEBSITE_ADDON_INR,
    priceGBP: BOOKING_CONFIG.WEBSITE_ADDON_GBP,
    billingUnit: 'one-time',
    includesWebsite: true,
  },
  {
    id: 'numerology-growth-plan',
    name: 'Numerology Growth Plan',
    priceINR: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_INR,
    priceGBP: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_GBP,
    billingUnit: '/ 2 days (without website)',
    shortDesc: 'Personal roadmap built from your name and DOB, or Meta Ads for Numerology experts.',
  },
];

export interface GrowthPricingCard {
  id: string;
  name: string;
  tagline: string;
  priceINR: number;
  priceGBP: number;
  unitLabel: string;
  badgeText?: string;
  isHighlighted?: boolean;
  features: string[];
}

export const GROWTH_PRICING_CARDS: GrowthPricingCard[] = [
  {
    id: 'weekly-starter-ads',
    name: 'Weekly Starter Ad Plan',
    tagline: 'Flexible weekly plan for any business. Custom weeks or monthly scaling.',
    priceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR,
    priceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP,
    unitLabel: '/ week',
    badgeText: 'Flexible Weekly',
    features: [
      '₹599/week base Meta Ads management',
      'Custom Week & Month duration options',
      'Direct WhatsApp & Call lead setup',
      'Audience & local city targeting',
      'Optional Website Add-on (+₹5,000)',
    ],
  },
  {
    id: 'astrology-numerology-ads',
    name: 'Astrology & Numerology Ad Campaign',
    tagline: '2-day high-inquiry ad campaign for Astrologers & Numerologists (without website).',
    priceINR: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_INR,
    priceGBP: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_GBP,
    unitLabel: '/ 2 days (no site)',
    badgeText: '2-Day Ad Pack',
    features: [
      '₹566 per 2-day ad campaign (without website)',
      'Policy-compliant Astrology & Numerology ads',
      'Direct paid consultation WhatsApp leads',
      'Pan-India & NRI audience reach',
      'Add Website anytime for +₹5,000',
    ],
  },
  {
    id: 'jewellery-monthly-plan',
    name: 'Jewellery Business Monthly Plan (Site + Ads)',
    tagline: 'Complete 1-month jewellery showcase website & bridal buyer ad campaigns.',
    priceINR: BOOKING_CONFIG.JEWELLERY_MONTHLY_INR,
    priceGBP: BOOKING_CONFIG.JEWELLERY_MONTHLY_GBP,
    unitLabel: '/ month',
    isHighlighted: true,
    badgeText: 'Most Popular',
    features: [
      'Jewellery Website + Full Month Ads (₹15,000)',
      'Gold, Kundan & Diamond 4K reel campaigns',
      'High-income wedding buyer targeting',
      'VIP WhatsApp catalog & showroom visits',
      'Full Pixel & ROAS conversion tracking',
    ],
  },
  {
    id: 'coaching-monthly-plan',
    name: 'Coaching & EdTech Monthly Plan (Site + Ads)',
    tagline: 'Full monthly student admission campaigns + coaching website.',
    priceINR: BOOKING_CONFIG.COACHING_MONTHLY_INR,
    priceGBP: BOOKING_CONFIG.COACHING_MONTHLY_GBP,
    unitLabel: '/ month',
    badgeText: 'Full Institute Scale',
    features: [
      'Coaching Website + Full Month Ads (₹30,000)',
      '10th, 12th, NEET, JEE & batch lead ads',
      'Automated WhatsApp demo pass & syllabus',
      '30km radius + online batch targeting',
      'Dedicated strategist & daily reporting',
    ],
  },
];

export function formatCurrencyPrice(
  priceINR: number,
  priceGBP: number,
  currency: CurrencyCode
): string {
  if (currency === 'GBP') {
    return `£${priceGBP.toLocaleString('en-GB')}`;
  }
  return `₹${priceINR.toLocaleString('en-IN')}`;
}
