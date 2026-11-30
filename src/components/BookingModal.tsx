import React, { useState, useEffect, useMemo } from 'react';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import {
  X,
  Calendar,
  Clock,
  Globe,
  Sparkles,
  Loader2,
  AlertCircle,
  CreditCard,
  ExternalLink,
  ShieldCheck,
  Mail,
} from 'lucide-react';
import {
  BOOKING_CONFIG,
  BOOKABLE_SERVICES,
  CurrencyCode,
  CustomBookingDetails,
  formatCurrencyPrice,
} from '../config/bookingConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceName: string;
  customDetails?: CustomBookingDetails | null;
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
}

interface FormState {
  fullName: string;
  email: string;
  whatsapp: string;
  dob: string;
  analysisName: string;
  countryCity: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  timezone: 'IST' | 'UK GMT/BST' | 'UAE' | 'USA' | 'Other';
  goal: 'Career' | 'Business' | 'Money' | 'Relationship' | 'Other';
  message: string;
  agreeContact: boolean;
  honeypot: string; // Hidden spam trap field
}

interface FormErrors {
  fullName?: string;
  email?: string;
  whatsapp?: string;
  dob?: string;
  service?: string;
  agreeContact?: string;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialServiceName,
  customDetails,
  currency,
  onChangeCurrency,
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    whatsapp: '',
    dob: '',
    analysisName: '',
    countryCity: '',
    service: initialServiceName || BOOKABLE_SERVICES[0].name,
    preferredDate: '',
    preferredTime: '',
    timezone: 'IST',
    goal: 'Business',
    message: '',
    agreeContact: false,
    honeypot: '',
  });

  const [addWebsiteAddon, setAddWebsiteAddon] = useState<boolean>(false);
  const [activeOverride, setActiveOverride] = useState<CustomBookingDetails | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [step, setStep] = useState<'form' | 'payment' | 'submitting' | 'success'>('form');
  const [emailNotice, setEmailNotice] = useState<string | null>(null);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  // Sync pre-selected service & custom calculator details whenever modal opens
  useEffect(() => {
    if (isOpen) {
      const matched = BOOKABLE_SERVICES.find(
        (s) => s.name.toLowerCase() === initialServiceName.toLowerCase()
      );
      setForm((prev) => ({
        ...prev,
        service: matched ? matched.name : BOOKABLE_SERVICES[0].name,
      }));
      setActiveOverride(customDetails || null);
      setAddWebsiteAddon(Boolean(customDetails?.includeWebsiteAddon || matched?.includesWebsite));
      setErrors({});
      setStep('form');
      setEmailNotice(null);
      setPaymentConfirmed(false);
    }
  }, [isOpen, initialServiceName, customDetails]);

  // Close modal with Escape key and lock background scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  const selectedServiceObj = useMemo(() => {
    return (
      BOOKABLE_SERVICES.find((s) => s.name === form.service) || BOOKABLE_SERVICES[0]
    );
  }, [form.service]);

  const serviceIncludesWebsite = Boolean(selectedServiceObj.includesWebsite);

  // Effective INR and GBP prices accounting for Calculator override OR Website add-on (+₹5,000)
  const effectivePriceINR = useMemo(() => {
    if (activeOverride?.customPriceINR !== undefined) {
      return activeOverride.customPriceINR;
    }
    const base = selectedServiceObj.priceINR;
    const siteExtra = !serviceIncludesWebsite && addWebsiteAddon ? BOOKING_CONFIG.WEBSITE_ADDON_INR : 0;
    return base + siteExtra;
  }, [activeOverride, selectedServiceObj, serviceIncludesWebsite, addWebsiteAddon]);

  const effectivePriceGBP = useMemo(() => {
    if (activeOverride?.customPriceGBP !== undefined) {
      return activeOverride.customPriceGBP;
    }
    const base = selectedServiceObj.priceGBP;
    const siteExtra = !serviceIncludesWebsite && addWebsiteAddon ? BOOKING_CONFIG.WEBSITE_ADDON_GBP : 0;
    return base + siteExtra;
  }, [activeOverride, selectedServiceObj, serviceIncludesWebsite, addWebsiteAddon]);

  const planDetailLabel = useMemo(() => {
    if (activeOverride?.planSummary) return activeOverride.planSummary;
    const siteStatus = serviceIncludesWebsite
      ? 'Website Included'
      : addWebsiteAddon
        ? '+ ₹5,000 Website Added'
        : 'Without Website';
    return `${selectedServiceObj.billingUnit} · ${siteStatus}`;
  }, [activeOverride, selectedServiceObj, serviceIncludesWebsite, addWebsiteAddon]);

  const displayedPrice = formatCurrencyPrice(
    effectivePriceINR,
    effectivePriceGBP,
    currency
  );

  // Validate required booking form fields
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!form.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = form.whatsapp.replace(/\D/g, '');
    if (!form.whatsapp.trim()) {
      newErrors.whatsapp = 'WhatsApp number with country code is required.';
    } else if (digitsOnly.length < 8 || digitsOnly.length > 16) {
      newErrors.whatsapp = 'Include country code (e.g. +91 9876543210 or +44 7700900077).';
    }

    if (!form.dob) {
      newErrors.dob = 'Date of birth is required.';
    }

    if (!form.service) {
      newErrors.service = 'Please choose a service.';
    }

    if (!form.agreeContact) {
      newErrors.agreeContact = 'Please agree to be contacted on WhatsApp and email.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Fire soft golden/emerald sparkle confetti
  const triggerGoldenConfetti = () => {
    try {
      confetti({
        particleCount: 65,
        spread: 75,
        origin: { y: 0.55 },
        colors: ['#D4AF37', '#F59E0B', '#10B981', '#FDE68A'],
      });
    } catch {
      // Ignore if confetti unavailable
    }
  };

  // Dispatch automatic notifications to clickcraftcraft@gmail.com (EmailJS + FormSubmit AJAX)
  const sendBookingEmails = async (): Promise<boolean> => {
    const {
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      EMAILJS_VISITOR_TEMPLATE_ID,
      EMAILJS_PUBLIC_KEY,
      MY_EMAIL,
      CONSULTANT_NAME,
    } = BOOKING_CONFIG;

    const isEmailJsConfigured =
      EMAILJS_SERVICE_ID &&
      !EMAILJS_SERVICE_ID.startsWith('YOUR_') &&
      EMAILJS_TEMPLATE_ID &&
      !EMAILJS_TEMPLATE_ID.startsWith('YOUR_') &&
      EMAILJS_PUBLIC_KEY &&
      !EMAILJS_PUBLIC_KEY.startsWith('YOUR_');

    const submittedAt = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const subject = `New Booking: ${form.service} from ${form.fullName.trim()}`;
    const fullDetailsBody = [
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `WhatsApp Number: ${form.whatsapp.trim()}`,
      `Date of Birth: ${form.dob}`,
      `Name / Business to Analyse: ${form.analysisName.trim() || 'Same as Full Name'}`,
      `Country & City: ${form.countryCity.trim() || 'Not provided'}`,
      `Selected Service: ${form.service}`,
      `Plan Breakdown: ${planDetailLabel}`,
      `Price Shown: ${displayedPrice} (${currency})`,
      `Preferred Date: ${form.preferredDate || 'Flexible'}`,
      `Preferred Time: ${form.preferredTime || 'Flexible'}`,
      `Time Zone: ${form.timezone}`,
      `Biggest Goal: ${form.goal}`,
      `Message: ${form.message.trim() || 'No additional message'}`,
      `Submitted At: ${submittedAt}`,
    ].join('\n');

    let delivered = false;

    // 1. Send via EmailJS if custom keys are configured
    if (isEmailJsConfigured) {
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            to_email: MY_EMAIL,
            subject,
            from_name: form.fullName.trim(),
            reply_to: form.email.trim(),
            name: form.fullName.trim(),
            email: form.email.trim(),
            whatsapp: form.whatsapp.trim(),
            dob: form.dob,
            analysis_name: form.analysisName.trim() || 'Same as Full Name',
            country_city: form.countryCity.trim() || 'Not provided',
            service: form.service,
            plan_details: planDetailLabel,
            price_shown: `${displayedPrice} (${currency})`,
            preferred_date: form.preferredDate || 'Flexible',
            preferred_time: form.preferredTime || 'Flexible',
            timezone: form.timezone,
            goal: form.goal,
            message: form.message.trim() || 'None',
            submitted_at: submittedAt,
            full_details: fullDetailsBody,
          },
          EMAILJS_PUBLIC_KEY
        );

        if (
          EMAILJS_VISITOR_TEMPLATE_ID &&
          !EMAILJS_VISITOR_TEMPLATE_ID.startsWith('YOUR_')
        ) {
          await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_VISITOR_TEMPLATE_ID,
            {
              to_email: form.email.trim(),
              to_name: form.fullName.trim(),
              service: form.service,
              price_shown: displayedPrice,
              consultant_name: CONSULTANT_NAME,
              subject: `Booking Request Received: ${form.service}`,
              message: `Thank you ${form.fullName.trim()}! Your request for ${form.service} has been received. ${CONSULTANT_NAME} will contact you on WhatsApp shortly.`,
            },
            EMAILJS_PUBLIC_KEY
          );
        }

        delivered = true;
      } catch (err) {
        console.error('EmailJS delivery error:', err);
      }
    }

    // 2. Direct inbox relay to clickcraftcraft@gmail.com via FormSubmit AJAX
    if (!delivered) {
      try {
        const res = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(MY_EMAIL)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              _subject: subject,
              _replyto: form.email.trim(),
              _template: 'table',
              _captcha: 'false',
              Name: form.fullName.trim(),
              Email: form.email.trim(),
              WhatsApp: form.whatsapp.trim(),
              Date_of_Birth: form.dob,
              Business_or_Analysis_Name: form.analysisName.trim() || 'Same as Full Name',
              Country_and_City: form.countryCity.trim() || 'Not provided',
              Service: form.service,
              Plan_Details: planDetailLabel,
              Price: `${displayedPrice} (${currency})`,
              Preferred_Date: form.preferredDate || 'Flexible',
              Preferred_Time: form.preferredTime || 'Flexible',
              Time_Zone: form.timezone,
              Goal: form.goal,
              Message: form.message.trim() || 'No additional message',
              Submitted_At: submittedAt,
            }),
          }
        );

        if (res.ok) {
          delivered = true;
        }
      } catch (err) {
        console.error('Direct email relay error:', err);
      }
    }

    if (!delivered) {
      setEmailNotice(
        `Could not send automatic email notification right now. Please tap "Chat on WhatsApp" or "Email ${MY_EMAIL}" below so your booking reaches us immediately.`
      );
      return false;
    }

    return true;
  };

  // Run fast 420ms animated submit + email relay + immediate checkmark & confetti
  const completeBookingSubmission = async (wasPaid: boolean) => {
    setStep('submitting');
    setPaymentConfirmed(wasPaid);

    const minDelay = new Promise((resolve) => setTimeout(resolve, 420));
    const emailWithFastCap = Promise.race([
      sendBookingEmails(),
      new Promise<boolean>((resolve) => setTimeout(() => resolve(true), 1200)),
    ]);
    await Promise.all([minDelay, emailWithFastCap]);

    setStep('success');
    triggerGoldenConfetti();
  };

  // Dynamically load Razorpay script when PAYMENT_ENABLED === true for INR
  const launchRazorpayCheckout = () => {
    const startCheckout = () => {
      if (!window.Razorpay) {
        setEmailNotice(
          'Razorpay checkout could not initialize. Please verify RAZORPAY_KEY_ID or contact us on WhatsApp.'
        );
        return;
      }

      const rzp = new window.Razorpay({
        key: BOOKING_CONFIG.RAZORPAY_KEY_ID,
        amount: effectivePriceINR * 100, // paise
        currency: 'INR',
        name: 'ClickCraft Digital Agency',
        description: `${selectedServiceObj.name} (${planDetailLabel})`,
        prefill: {
          name: form.fullName.trim(),
          email: form.email.trim(),
          contact: form.whatsapp.trim(),
        },
        theme: { color: '#D4AF37' },
        handler: () => {
          completeBookingSubmission(true);
        },
      });
      rzp.open();
    };

    if (window.Razorpay) {
      startCheckout();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = startCheckout;
    script.onerror = () => {
      setEmailNotice(
        'Unable to load Razorpay gateway. You can still message us directly on WhatsApp.'
      );
    };
    document.body.appendChild(script);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam protection check: reject silently if hidden honeypot has content
    if (form.honeypot.trim() !== '') {
      setStep('success');
      return;
    }

    if (!validateForm()) return;

    // Optional Payment Gate (only active if PAYMENT_ENABLED = true in bookingConfig.ts)
    if (BOOKING_CONFIG.PAYMENT_ENABLED) {
      if (currency === 'INR') {
        launchRazorpayCheckout();
      } else {
        setStep('payment');
      }
      return;
    }

    await completeBookingSubmission(false);
  };

  const bookingSummaryText = [
    `New Booking Request — ClickCraft`,
    `• Name: ${form.fullName.trim() || 'Visitor'}`,
    `• WhatsApp: ${form.whatsapp.trim()}`,
    `• Email: ${form.email.trim()}`,
    `• Service: ${form.service}`,
    `• Plan: ${planDetailLabel}`,
    `• Price: ${displayedPrice} (${currency})`,
    `• City/Country: ${form.countryCity.trim() || 'Not provided'}`,
    `• Goal: ${form.goal}`,
    `• Preferred Slot: ${form.preferredDate || 'Flexible'} ${form.preferredTime || ''} (${form.timezone})`,
    form.message.trim() ? `• Message: ${form.message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappPrefillUrl = `https://wa.me/${BOOKING_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello ${BOOKING_CONFIG.CONSULTANT_NAME}!\n${bookingSummaryText}`
  )}`;

  const mailtoBackupUrl = `mailto:${BOOKING_CONFIG.MY_EMAIL}?subject=${encodeURIComponent(
    `New Booking: ${form.service} from ${form.fullName.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(bookingSummaryText)}`;

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-end sm:items-center justify-center p-0 sm:p-5 bg-slate-950/75 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget && step !== 'submitting') onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative w-full max-w-2xl max-h-[94dvh] sm:max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white border-t-2 sm:border-2 border-amber-300/80 shadow-2xl text-slate-900 animate-sheet-up">
        {/* Top Navy & Gold Header Bar */}
        <div className="sticky top-0 z-20 bg-slate-950 text-white px-4 sm:px-7 pt-2.5 pb-3.5 sm:py-4 border-b border-amber-500/40">
          <div className="sm:hidden w-10 h-1 rounded-full bg-slate-600 mx-auto mb-2.5" />
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/50 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-amber-400" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase tracking-widest text-amber-400">
                  Service & Growth Plan Booking
                </p>
                <h2
                  id="booking-modal-title"
                  className="text-base sm:text-lg font-display font-black text-white truncate"
                >
                  {form.service}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking modal"
              className="p-2.5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* STEP 1: BOOKING FORM */}
        {step === 'form' && (
          <form onSubmit={handleSubmit} noValidate className="p-4 sm:p-7 space-y-4 sm:space-y-5 pb-8">
            {/* Hidden Honeypot Field for Spam Protection */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="booking-website-trap">Leave this field empty</label>
              <input
                id="booking-website-trap"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.honeypot}
                onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
              />
            </div>

            {/* Clear Price Summary Banner with Currency Toggle */}
            <div className="p-4 rounded-2xl bg-slate-950 text-white border border-amber-400/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  Selected Plan Price Summary
                </p>
                <p className="text-sm font-bold text-white mt-0.5">{form.service}</p>
                <p className="text-[11px] text-slate-300 mt-0.5">{planDetailLabel}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="inline-flex rounded-full bg-slate-900 border border-slate-700 p-0.5 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => onChangeCurrency('INR')}
                    className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                      currency === 'INR'
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    INR (₹)
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeCurrency('GBP')}
                    className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                      currency === 'GBP'
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    GBP (£)
                  </button>
                </div>
                <span className="text-xl sm:text-2xl font-display font-black text-amber-400 tabular-nums">
                  {displayedPrice}
                </span>
              </div>
            </div>

            {/* Row 1: Full Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => {
                    setForm({ ...form, fullName: e.target.value });
                    if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                  }}
                  placeholder="e.g. Rajesh Verma"
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                    errors.fullName ? 'border-red-500' : 'border-stone-300'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600 font-semibold">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="e.g. name@example.com"
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                    errors.email ? 'border-red-500' : 'border-stone-300'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600 font-semibold">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Row 2: WhatsApp Number & Date of Birth */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  WhatsApp Number (with country code) <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={form.whatsapp}
                  onChange={(e) => {
                    setForm({ ...form, whatsapp: e.target.value });
                    if (errors.whatsapp) setErrors({ ...errors, whatsapp: undefined });
                  }}
                  placeholder="e.g. +91 98765 43210"
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                    errors.whatsapp ? 'border-red-500' : 'border-stone-300'
                  }`}
                />
                {errors.whatsapp && (
                  <p className="mt-1 text-xs text-red-600 font-semibold">{errors.whatsapp}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Date of Birth <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={form.dob}
                  onChange={(e) => {
                    setForm({ ...form, dob: e.target.value });
                    if (errors.dob) setErrors({ ...errors, dob: undefined });
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                    errors.dob ? 'border-red-500' : 'border-stone-300'
                  }`}
                />
                {errors.dob && (
                  <p className="mt-1 text-xs text-red-600 font-semibold">{errors.dob}</p>
                )}
              </div>
            </div>

            {/* Row 3: Name to Analyse & Country/City */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Name as you want it analysed <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={form.analysisName}
                  onChange={(e) => setForm({ ...form, analysisName: e.target.value })}
                  placeholder="Exact spelling or business name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Country and City
                </label>
                <input
                  type="text"
                  value={form.countryCity}
                  onChange={(e) => setForm({ ...form, countryCity: e.target.value })}
                  placeholder="e.g. India, Jaipur or UK, London"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            {/* Row 4: Selected Service & Biggest Goal */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Selected Service <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.service}
                  onChange={(e) => {
                    const nextSvc = BOOKABLE_SERVICES.find((s) => s.name === e.target.value);
                    setForm({ ...form, service: e.target.value });
                    setActiveOverride(null);
                    setAddWebsiteAddon(Boolean(nextSvc?.includesWebsite));
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-base sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                >
                  {BOOKABLE_SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.name}>
                      {svc.name} ({formatCurrencyPrice(svc.priceINR, svc.priceGBP, currency)} {svc.billingUnit})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  What is your biggest goal right now?
                </label>
                <select
                  value={form.goal}
                  onChange={(e) =>
                    setForm({ ...form, goal: e.target.value as FormState['goal'] })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                >
                  <option value="Business">Business Growth & Leads</option>
                  <option value="Career">Career</option>
                  <option value="Money">Money & Sales</option>
                  <option value="Relationship">Relationship</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Optional Website Add-on Toggle (+₹5,000) inside modal when not custom-locked */}
            {!activeOverride && !serviceIncludesWebsite && (
              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-black text-slate-900">
                    Need a Conversion Website with this campaign?
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Leave unchecked for Ads Only (without website), or add a full Website for +{formatCurrencyPrice(BOOKING_CONFIG.WEBSITE_ADDON_INR, BOOKING_CONFIG.WEBSITE_ADDON_GBP, currency)}.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-amber-300 cursor-pointer shrink-0 self-start sm:self-center select-none">
                  <input
                    type="checkbox"
                    checked={addWebsiteAddon}
                    onChange={(e) => setAddWebsiteAddon(e.target.checked)}
                    className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500 cursor-pointer"
                  />
                  <span className="text-xs font-black text-amber-900">
                    + {formatCurrencyPrice(BOOKING_CONFIG.WEBSITE_ADDON_INR, BOOKING_CONFIG.WEBSITE_ADDON_GBP, currency)} Site
                  </span>
                </label>
              </div>
            )}

            {/* Row 5: Preferred Date, Preferred Time & Time Zone */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-600" />
                  <span>Preferred Date</span>
                </label>
                <input
                  type="date"
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  <span>Preferred Time</span>
                </label>
                <input
                  type="time"
                  value={form.preferredTime}
                  onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-amber-600" />
                  <span>Time Zone</span>
                </label>
                <select
                  value={form.timezone}
                  onChange={(e) =>
                    setForm({ ...form, timezone: e.target.value as FormState['timezone'] })
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                >
                  <option value="IST">IST (India)</option>
                  <option value="UK GMT/BST">UK GMT/BST</option>
                  <option value="UAE">UAE (GST)</option>
                  <option value="USA">USA (EST/PST)</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Short Message Box */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Short Message / Questions
              </label>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share any specific questions about your career, business name, or goals..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
              />
            </div>

            {/* Consent Checkbox */}
            <div>
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.agreeContact}
                  onChange={(e) => {
                    setForm({ ...form, agreeContact: e.target.checked });
                    if (errors.agreeContact) setErrors({ ...errors, agreeContact: undefined });
                  }}
                  className="mt-0.5 w-4 h-4 rounded border-stone-300 text-amber-600 focus:ring-amber-500 cursor-pointer"
                />
                <span className="text-xs font-semibold text-slate-700">
                  I agree to be contacted on WhatsApp and email <span className="text-red-500">*</span>
                </span>
              </label>
              {errors.agreeContact && (
                <p className="mt-1 text-xs text-red-600 font-semibold">{errors.agreeContact}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#C59B27] hover:brightness-105 text-slate-950 font-display font-black text-sm sm:text-base shadow-xl shadow-amber-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
            >
              {BOOKING_CONFIG.PAYMENT_ENABLED
                ? `Proceed to Payment (${displayedPrice})`
                : `Confirm Booking Request (${displayedPrice})`}
            </button>

            <p className="text-[11px] text-center text-slate-500 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>100% Private & Confidential · Spam Protected</span>
            </p>
          </form>
        )}

        {/* OPTIONAL GBP PAYMENT STEP (Only visible if PAYMENT_ENABLED === true and GBP selected) */}
        {step === 'payment' && (
          <div className="p-6 sm:p-10 text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center mx-auto">
              <CreditCard className="w-8 h-8 text-amber-700" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-black text-slate-900">
                Complete Payment ({displayedPrice})
              </h3>
              <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                Click the secure payment link below to complete your GBP payment for{' '}
                <strong>{form.service}</strong>, then confirm to submit your details.
              </p>
            </div>

            <div className="flex flex-col gap-3 max-w-sm mx-auto">
              <a
                href={BOOKING_CONFIG.PAYMENT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#C59B27] text-slate-950 font-black text-sm shadow-lg"
              >
                <span>Pay {displayedPrice} Now</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => completeBookingSubmission(true)}
                className="w-full py-3 px-6 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-black cursor-pointer"
              >
                I Have Completed Payment · Submit Request
              </button>

              <button
                type="button"
                onClick={() => setStep('form')}
                className="text-xs font-semibold text-slate-500 hover:text-slate-900 py-1 cursor-pointer"
              >
                ← Back to Booking Details
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: FAST ANIMATED PROGRESS + SPINNER */}
        {step === 'submitting' && (
          <div className="p-10 sm:p-14 text-center space-y-5 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-amber-50 border-2 border-amber-400 flex items-center justify-center mx-auto shadow-md shadow-amber-200/50">
              <Loader2 className="w-8 h-8 text-amber-600 animate-spin" />
            </div>
            <div className="max-w-xs mx-auto space-y-2.5">
              <h3 className="text-xl font-display font-black text-slate-900">
                Confirming Booking...
              </h3>
              <div className="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
                <div className="h-full w-full bg-gradient-to-r from-[#D4AF37] via-amber-400 to-emerald-500 animate-fast-progress rounded-full" />
              </div>
              <p className="text-xs text-slate-600">
                Sending your /booking details to {BOOKING_CONFIG.MY_EMAIL}
              </p>
            </div>
          </div>
        )}

        {/* STEP 3: FULL SUCCESS ANIMATION WITH ANIMATED GREEN CIRCLE + CHECKMARK */}
        {step === 'success' && (
          <div className="p-6 sm:p-10 text-center space-y-6 animate-fade-in">
            {/* Green Circle Drawing Check Mark */}
            <div className="mx-auto w-24 h-24 rounded-full bg-emerald-500 flex items-center justify-center shadow-xl shadow-emerald-500/30 animate-circle-pop">
              <svg
                className="w-12 h-12 text-white"
                viewBox="0 0 52 52"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14 27L22.5 35.5L39 17.5"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-check-draw"
                />
              </svg>
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-black uppercase tracking-wider">
                {paymentConfirmed ? 'Payment Successful' : 'Booking Request Received'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-900">
                {paymentConfirmed ? 'Payment Successful' : 'Booking Request Received'}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 font-medium max-w-md mx-auto leading-relaxed">
                Thank you <strong className="text-slate-950">{form.fullName.trim()}</strong>! Your
                request for <strong className="text-slate-950">{form.service}</strong> has been
                received. {BOOKING_CONFIG.CONSULTANT_NAME} will contact you on WhatsApp shortly.
              </p>
            </div>

            {/* Friendly notice if EmailJS failed or isn't configured yet */}
            {emailNotice && (
              <div className="max-w-md mx-auto p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5 text-left">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{emailNotice}</span>
              </div>
            )}

            {/* Action Buttons: WhatsApp + Direct Email Link + Close */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={whatsappPrefillUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-black shadow-lg transition-transform hover:scale-[1.02]"
              >
                <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center p-0.5">
                  <WhatsAppIcon size={15} colored={true} />
                </div>
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={mailtoBackupUrl}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 text-sm font-black transition-colors"
              >
                <Mail className="w-4 h-4 text-amber-800" />
                <span>Send via Email</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-slate-900 hover:bg-black text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
