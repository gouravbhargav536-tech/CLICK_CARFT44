/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { LanguageCode } from './types';
import { getTranslation } from './data/translations';
import { isRtlLanguage } from './data/languages';
import { CurrencyCode, CustomBookingDetails, BOOKABLE_SERVICES } from './config/bookingConfig';
import { PageRoute, SITE_ROUTES, SERVICE_PAGE_ROUTES, normalizePathname } from './config/routes';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DiwaliSpecialSection } from './components/DiwaliSpecialSection';
import { ClientMarquee } from './components/ClientMarquee';
import { ServicesSection } from './components/ServicesSection';
import { GrowthPricingSection } from './components/GrowthPricingSection';
import { CaseStudyShowcase } from './components/CaseStudyShowcase';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutMission } from './components/AboutMission';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FounderSection } from './components/FounderSection';
import { LeadForm } from './components/LeadForm';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { NetlifyDeployGuideModal } from './components/NetlifyDeployGuideModal';
import { BookingModal } from './components/BookingModal';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { LoaderScreen } from './components/LoaderScreen';
import { ServicesPage } from './pages/ServicesPage';
import { WhyUsPage } from './pages/WhyUsPage';
import { AboutPage } from './pages/AboutPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { FounderPage } from './pages/FounderPage';
import { ContactPage } from './pages/ContactPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';

export default function App() {
  const [currentLang, setCurrentLang] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('clickcraft_lang') as LanguageCode;
      if (saved) return saved;
    } catch {
      // Fallback
    }
    return 'en';
  });

  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePathname(window.location.pathname);
  });

  const [preselectedService, setPreselectedService] = useState<string>('Boost Your Contact');
  const [isDeployModalOpen, setIsDeployModalOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Booking Modal & Currency Toggle State (INR / GBP)
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingServiceName, setBookingServiceName] = useState<string>(
    BOOKABLE_SERVICES[0].name
  );
  const [bookingCustomDetails, setBookingCustomDetails] =
    useState<CustomBookingDetails | null>(null);

  const returnRouteRef = useRef<PageRoute>('/');

  // Initialize Lenis Smooth Inertial Scrolling on desktop (keep native fast scroll on mobile touch)
  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    let lenis: Lenis | null = null;
    let rafId: number;

    try {
      lenis = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };

      rafId = requestAnimationFrame(raf);
    } catch {
      // Graceful fallback to native scroll
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  // Support client-side routes, /booking path and #booking hash directly
  useEffect(() => {
    const syncRoute = () => {
      const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
      const hash = window.location.hash.toLowerCase();

      if (path === '/booking' || hash === '#booking') {
        setIsBookingModalOpen(true);
      } else {
        setIsBookingModalOpen(false);
        const matched = normalizePathname(path);
        setCurrentRoute(matched);
        returnRouteRef.current = matched;
      }
    };

    syncRoute();
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  // Update document title on route changes
  useEffect(() => {
    if (SITE_ROUTES[currentRoute]) {
      document.title = SITE_ROUTES[currentRoute].title;
    }
  }, [currentRoute]);

  // Sync RTL and lang attributes on the html tag whenever language changes
  useEffect(() => {
    try {
      localStorage.setItem('clickcraft_lang', currentLang);
    } catch {
      // localStorage exception fallback
    }

    const isRtl = isRtlLanguage(currentLang);
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', currentLang);
  }, [currentLang]);

  const t = getTranslation(currentLang);

  const handleNavigate = (path: PageRoute) => {
    setIsBookingModalOpen(false);
    setCurrentRoute(path);
    returnRouteRef.current = path;

    try {
      if (window.location.pathname !== path) {
        window.history.pushState({ route: path }, '', path);
      }
    } catch {
      // Safe fallback in restricted frames
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectServiceForForm = (serviceKey: string) => {
    setPreselectedService(serviceKey);
    if (currentRoute === '/') {
      const formElement = document.getElementById('contact');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    handleNavigate('/contact');
  };

  const handleOpenBookingModal = (
    serviceName: string = BOOKABLE_SERVICES[0].name,
    customDetails?: CustomBookingDetails
  ) => {
    if (!window.location.pathname.toLowerCase().endsWith('/booking')) {
      returnRouteRef.current = currentRoute;
    }
    setBookingServiceName(serviceName);
    setBookingCustomDetails(customDetails || null);
    setIsBookingModalOpen(true);
    try {
      if (!window.location.pathname.toLowerCase().endsWith('/booking')) {
        window.history.pushState({ booking: true }, '', '/booking');
      }
    } catch {
      // Safe fallback in restricted frames
    }
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
    const restorePath = returnRouteRef.current || '/';
    try {
      if (window.location.pathname.toLowerCase().endsWith('/booking')) {
        window.history.replaceState({ route: restorePath }, '', restorePath);
      }
    } catch {
      // Safe fallback
    }
  };

  const renderPageContent = () => {
    if (currentRoute === '/services') {
      return (
        <ServicesPage
          t={t}
          currency={currency}
          onChangeCurrency={setCurrency}
          onNavigate={handleNavigate}
          onSelectServiceForForm={handleSelectServiceForForm}
          onBookService={handleOpenBookingModal}
        />
      );
    }

    if (currentRoute === '/why-us') {
      return (
        <WhyUsPage
          t={t}
          onNavigate={handleNavigate}
          onBookService={handleOpenBookingModal}
        />
      );
    }

    if (currentRoute === '/about') {
      return (
        <AboutPage
          onNavigate={handleNavigate}
          onBookService={handleOpenBookingModal}
        />
      );
    }

    if (currentRoute === '/reviews') {
      return (
        <ReviewsPage
          t={t}
          onNavigate={handleNavigate}
          onBookService={handleOpenBookingModal}
        />
      );
    }

    if (currentRoute === '/founder') {
      return (
        <FounderPage
          onNavigate={handleNavigate}
          onBookService={handleOpenBookingModal}
        />
      );
    }

    if (currentRoute === '/contact') {
      return (
        <ContactPage
          t={t}
          preselectedService={preselectedService}
          onNavigate={handleNavigate}
          onBookService={handleOpenBookingModal}
        />
      );
    }

    if (SERVICE_PAGE_ROUTES.includes(currentRoute)) {
      return (
        <ServiceDetailPage
          route={currentRoute}
          currency={currency}
          onNavigate={handleNavigate}
          onBookService={handleOpenBookingModal}
        />
      );
    }

    // Default Home Page (/)
    return (
      <>
        {/* 1. Hero Section matching reference image */}
        <Hero t={t} />

        {/* 1.5 Featured Growth Packages */}
        <DiwaliSpecialSection t={t} onBookService={handleOpenBookingModal} />

        {/* 2. Scaled Brands & Verified Track Marquee */}
        <ClientMarquee />

        {/* 3. All Agency Services + Transparent Pricing + Book Now */}
        <ServicesSection
          t={t}
          currency={currency}
          onSelectServiceForForm={handleSelectServiceForForm}
          onBookService={handleOpenBookingModal}
        />

        {/* 3.2 All-Services Pricing & Custom Week/Month/Website Calculator */}
        <GrowthPricingSection
          currency={currency}
          onChangeCurrency={setCurrency}
          onBookService={handleOpenBookingModal}
        />

        {/* 3.5 Proven Campaign Results & Live Case Studies (EdTech, Jewellery, Bangles) */}
        <CaseStudyShowcase t={t} />

        {/* 4. Why Choose Us with Interactive Before/After Comparison Slider */}
        <WhyChooseUs t={t} />

        {/* 5. About & Mission Section (Jhunjhunu Roots & Founder Vision) */}
        <AboutMission t={t} />

        {/* 6. Client Reviews with 3D Depth Testimonials Carousel */}
        <TestimonialsSection t={t} />

        {/* 7. Founder Section (Amerjeet Kumar Spotlight & Direct Connect) */}
        <FounderSection t={t} />

        {/* 8. Lead Capture Form with Confetti & Direct WhatsApp Launch */}
        <LeadForm
          t={t}
          preselectedService={preselectedService}
        />
      </>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-orange-500 selection:text-white relative overflow-x-clip">
      {/* 1. Fast Preloader Screen on White */}
      {!isLoaded && <LoaderScreen onLoaded={() => setIsLoaded(true)} />}

      {/* 2. Top Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* 3. Custom Magnetic Cursor */}
      <CustomCursor />

      {/* 4. Navigation Top Bar */}
      <Navbar
        t={t}
        currentLang={currentLang}
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onSelectLanguage={setCurrentLang}
        onOpenDeployGuide={() => setIsDeployModalOpen(true)}
        onOpenBooking={() => handleOpenBookingModal(BOOKABLE_SERVICES[0].name)}
      />

      {/* Main Content (Home or any of the 11 dedicated pages) */}
      <main className="flex-1 bg-white">{renderPageContent()}</main>

      {/* Floating Call & WhatsApp Buttons */}
      <FloatingActions t={t} />

      {/* Footer */}
      <Footer
        t={t}
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenDeployGuide={() => setIsDeployModalOpen(true)}
      />

      {/* Booking Modal Popup (/booking) with EmailJS + FormSubmit, Price Summary & Fast Animated Checkmark */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        initialServiceName={bookingServiceName}
        customDetails={bookingCustomDetails}
        currency={currency}
        onChangeCurrency={setCurrency}
      />

      {/* Netlify Deploy Guide Modal */}
      <NetlifyDeployGuideModal
        isOpen={isDeployModalOpen}
        onClose={() => setIsDeployModalOpen(false)}
      />
    </div>
  );
}
