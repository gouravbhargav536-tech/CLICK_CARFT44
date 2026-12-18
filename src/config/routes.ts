export type PageRoute =
  | '/'
  | '/services'
  | '/why-us'
  | '/about'
  | '/reviews'
  | '/founder'
  | '/contact'
  | '/meta-ads-growth'
  | '/sell-old-car-ads'
  | '/astrology-client-funnels'
  | '/high-speed-landing-pages'
  | '/roi-conversion-analytics';

export interface RouteMeta {
  path: PageRoute;
  label: string;
  title: string;
  group: 'main' | 'service';
}

export const SITE_ROUTES: Record<PageRoute, RouteMeta> = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'ClickCraft Digital Agency | Meta Ads & Business Growth',
    group: 'main',
  },
  '/services': {
    path: '/services',
    label: 'Services',
    title: 'Services & Plans | ClickCraft Digital Agency',
    group: 'main',
  },
  '/why-us': {
    path: '/why-us',
    label: 'Why Us',
    title: 'Why Us | ClickCraft Digital Agency',
    group: 'main',
  },
  '/about': {
    path: '/about',
    label: 'About',
    title: 'About Us | ClickCraft Digital Agency',
    group: 'main',
  },
  '/reviews': {
    path: '/reviews',
    label: 'Reviews',
    title: 'Client Reviews | ClickCraft Digital Agency',
    group: 'main',
  },
  '/founder': {
    path: '/founder',
    label: 'Founder',
    title: 'Amerjeet Kumar — Founder | ClickCraft Digital Agency',
    group: 'main',
  },
  '/contact': {
    path: '/contact',
    label: 'Contact',
    title: 'Contact Us | ClickCraft Digital Agency',
    group: 'main',
  },
  '/meta-ads-growth': {
    path: '/meta-ads-growth',
    label: 'Meta Ads Growth',
    title: 'Meta Ads Growth | ClickCraft Digital Agency',
    group: 'service',
  },
  '/sell-old-car-ads': {
    path: '/sell-old-car-ads',
    label: 'Sell Old Car Ads',
    title: 'Sell Old Car Ads | ClickCraft Digital Agency',
    group: 'service',
  },
  '/astrology-client-funnels': {
    path: '/astrology-client-funnels',
    label: 'Astrology Client Funnels',
    title: 'Astrology Client Funnels | ClickCraft Digital Agency',
    group: 'service',
  },
  '/high-speed-landing-pages': {
    path: '/high-speed-landing-pages',
    label: 'High-Speed Landing Pages',
    title: 'High-Speed Landing Pages | ClickCraft Digital Agency',
    group: 'service',
  },
  '/roi-conversion-analytics': {
    path: '/roi-conversion-analytics',
    label: 'ROI & Conversion Analytics',
    title: 'ROI & Conversion Analytics | ClickCraft Digital Agency',
    group: 'service',
  },
};

export const QUICK_LINK_ROUTES: PageRoute[] = [
  '/services',
  '/why-us',
  '/about',
  '/reviews',
  '/founder',
  '/contact',
];

export const SERVICE_PAGE_ROUTES: PageRoute[] = [
  '/meta-ads-growth',
  '/sell-old-car-ads',
  '/astrology-client-funnels',
  '/high-speed-landing-pages',
  '/roi-conversion-analytics',
];

export function normalizePathname(rawPathname: string): PageRoute {
  const cleaned = rawPathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (cleaned === '/booking') {
    return '/';
  }
  if (cleaned in SITE_ROUTES) {
    return cleaned as PageRoute;
  }
  return '/';
}
