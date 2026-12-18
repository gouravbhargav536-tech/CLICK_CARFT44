import { BOOKING_CONFIG } from '../config/bookingConfig';
import { PageRoute } from '../config/routes';

export interface ServiceDetailContent {
  route: PageRoute;
  bookableServiceName: string;
  kicker: string;
  headline: string;
  subtitle: string;
  priceHighlight: string;
  priceUnit: string;
  priceINR: number;
  priceGBP: number;
  includesWebsite: boolean;
  whatsappMessage: string;
  metrics: {
    value: string;
    label: string;
  }[];
  problems: {
    title: string;
    detail: string;
  }[];
  solutions: {
    title: string;
    detail: string;
  }[];
  process: {
    step: string;
    title: string;
    detail: string;
  }[];
  deliverables: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SERVICE_DETAIL_PAGES: Record<string, ServiceDetailContent> = {
  '/meta-ads-growth': {
    route: '/meta-ads-growth',
    bookableServiceName: 'Weekly Starter Ad Plan',
    kicker: 'Facebook & Instagram Performance Ads',
    headline: 'Meta Ads Growth — Sirf Likes Nahi, Real Customers Lao',
    subtitle:
      'Apne local business ya online brand ke liye rozana WhatsApp enquiries, direct calls aur paying buyers generate karo — bina fake clicks pe paisa barbaad kiye.',
    priceHighlight: '₹599',
    priceUnit: '/ week se shuru',
    priceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR,
    priceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP,
    includesWebsite: false,
    whatsappMessage:
      'Hi Amerjeet! Mujhe Meta Ads Growth service (₹599/week) ke baare mein jaankari chahiye. Mere business ke liye customers kaise milenge?',
    metrics: [
      { value: '₹599/wk', label: 'Flexible Starting Plan' },
      { value: '3x–5x', label: 'Average Inquiry Growth' },
      { value: '24–48 hrs', label: 'Ad Launch Time' },
      { value: '100%', label: 'Direct WhatsApp Leads' },
    ],
    problems: [
      {
        title: 'Boost Post se paisa waste hona',
        detail: 'Seedha "Boost Post" dabane se sirf random likes aate hain, asli buyer ya phone call nahi.',
      },
      {
        title: 'Galat city ya age group ko ad dikhna',
        detail: 'Bina proper radius aur interest targeting ke aapka budget un logon pe kharch hota hai jo kharidte nahi.',
      },
      {
        title: 'Report aur clarity ka na hona',
        detail: 'Kai agencies sirf impressions dikhati hain, par kitne genuine customer aaye — ye koi nahi batata.',
      },
    ],
    solutions: [
      {
        title: 'Click-to-WhatsApp & Call Funnels',
        detail: 'Ads seedha Meta Ads Manager se setup hoti hain jisse interested buyer 1 click me aapko WhatsApp ya call kare.',
      },
      {
        title: 'City, Pin-Code & Buyer Targeting',
        detail: 'Jhunjhunu, Jaipur, Sikar ya pure India — sirf wahi log aapka ad dekhte hain jo aapki service ke real buyers hain.',
      },
      {
        title: 'Weekly Testing & Optimization',
        detail: 'Har hafte best ad creative aur audience ko scale kiya jata hai aur weak ads band kar diye jate hain.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Business & Offer Samajhna',
        detail: 'WhatsApp ya call par 10 minute me aapka product, city aur budget final karte hain.',
      },
      {
        step: '02',
        title: 'Ad Copy & Creative Taiyaar',
        detail: 'Simple Hindi-English hooks aur eye-catching poster/reel script banate hain jo scroll roke.',
      },
      {
        step: '03',
        title: 'Campaign Live & Lead Flow',
        detail: 'Ads launch hoti hain aur seedha aapke WhatsApp (+91) par verified customer messages aane lagte hain.',
      },
      {
        step: '04',
        title: 'Scale & Weekly Report',
        detail: 'Jo ad saste me zyada customer de raha hai use boost karte hain aur saaf-suthri report dete hain.',
      },
    ],
    deliverables: [
      'Complete Meta Ads Manager setup (no Boost Post shortcuts)',
      'Custom audience, pin-code & language targeting',
      'Hindi-English high-converting ad copy & call-to-action',
      'Click-to-WhatsApp auto-greeting message setup',
      'Weekly performance summary aur budget control',
      'Optional landing page website add-on (+₹5,000)',
    ],
    faqs: [
      {
        question: 'Kya Meta Ads chhote local business ke liye sahi hai?',
        answer: 'Bilkul! ₹599/week management plan se aap chhote budget me test shuru karke daily enquiries dekh sakte hain.',
      },
      {
        question: 'Leads mujhe kahan milengi?',
        answer: 'Saari leads seedha aapke WhatsApp number ya calling phone par real-time aati hain.',
      },
      {
        question: 'Ad budget kitna rakhna padega?',
        answer: 'Local business ke liye aap ₹200–₹300/day se start kar sakte hain aur results dekh kar dheere-dheere badha sakte hain.',
      },
    ],
  },

  '/sell-old-car-ads': {
    route: '/sell-old-car-ads',
    bookableServiceName: 'Sell Old Car by Ad',
    kicker: 'Zero Broker Commission Car Selling',
    headline: 'Sell Old Car Ads — Apni Purani Gaadi Seedha Buyer Ko Becho',
    subtitle:
      'Dalaal ya online low-ball offers se pareshan hain? Hum aapke area ke genuine car buyers ko aapki gaadi ke photos aur rate dikhakar jaldi deals close karwate hain.',
    priceHighlight: '₹599',
    priceUnit: '/ week campaign',
    priceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR,
    priceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP,
    includesWebsite: false,
    whatsappMessage:
      'Hi Amerjeet! Mujhe apni purani car bechne ke liye Sell Old Car Ad Campaign chalwana hai. Details batayein.',
    metrics: [
      { value: '0%', label: 'Broker Commission' },
      { value: '5–10 Days', label: 'Fast Buyer Inquiries' },
      { value: '100%', label: 'Local Verified Buyers' },
      { value: '₹599/wk', label: 'Simple Ad Management' },
    ],
    problems: [
      {
        title: 'Dealer bahut kam rate lagate hain',
        detail: 'Used car brokers beech me ₹25,000–₹60,000 tak margin kaat lete hain.',
      },
      {
        title: 'Free listing sites par fake calls',
        detail: 'OLX/free sites par spam messages aur time-pass callers se aapka time waste hota hai.',
      },
      {
        title: 'Aas-paas ke asli buyers tak pahunch nahi',
        detail: 'Jo family ya buyer aapke hi shahar me Swift, Creta ya Bolero dhoond raha hai, use aapki gaadi dikhti hi nahi.',
      },
    ],
    solutions: [
      {
        title: 'Local Radius High-Intent Car Ads',
        detail: 'Jhunjhunu, Sikar, Churu, Jaipur ya 50km radius ke active gaadi buyers ko direct WhatsApp ad dikhate hain.',
      },
      {
        title: 'Price & Feature Highlight Creatives',
        detail: 'Model, year, km running, single owner aur expected price clearly show karke sirf serious buyers ko filter karte hain.',
      },
      {
        title: 'Direct Owner-to-Buyer WhatsApp Deal',
        detail: 'Koi beech ka commission nahi — seedha call par test drive fix karo aur sahi daam pao.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Car Photos & Details Bhejo',
        detail: 'WhatsApp par 5–6 saaf photos, model year, km, fuel type aur price bhej do.',
      },
      {
        step: '02',
        title: 'High-Trust Ad Setup',
        detail: 'Hindi/Rajasthani/English me saaf ad design karke local car buyers ki audience set karte hain.',
      },
      {
        step: '03',
        title: 'Direct Serious Calls',
        detail: 'Sirf un logon ke messages aate hain jo aapki price range me gaadi lena chahte hain.',
      },
      {
        step: '04',
        title: 'Test Drive & Best Price Deal',
        detail: 'Zero brokerage me aap apni gaadi direct final buyer ko handover kar dete ho.',
      },
    ],
    deliverables: [
      'Complete used-car ad copywriting (Hindi, Rajasthani ya English)',
      'Carousel/photo layout jo gaadi ki condition clearly dikhaye',
      '15km se 100km radius hyper-local buyer targeting',
      'WhatsApp auto-question filter (Budget & Test Drive time)',
      'Used car dealers ke liye multi-car weekly catalog ads',
    ],
    faqs: [
      {
        question: 'Kya ek single personal car ke liye bhi ad chal sakta hai?',
        answer: 'Haan! Chahe aap apni 1 personal car bech rahe hon ya used-car showroom chalate hon, dono ke liye plans available hain.',
      },
      {
        question: 'Kya bikne par koi commission dena hoga?',
        answer: 'Bilkul nahi. 0% broker commission — sirf chhota weekly ad management charge (₹599/week) aur aapka Meta ad spend.',
      },
      {
        question: 'Ad start hone me kitna time lagta hai?',
        answer: 'Photos aur details milne ke 24 ghante ke andar aapka ad live ho jata hai.',
      },
    ],
  },

  '/astrology-client-funnels': {
    route: '/astrology-client-funnels',
    bookableServiceName: 'Astrology & Numerology Ad Campaign',
    kicker: 'Policy-Safe Consultation Ads',
    headline: 'Astrology Client Funnels — Rozana Paid Kundali & Consultation Leads',
    subtitle:
      'Astrologers, Numerologists aur Vastu experts ke liye bina account ban hue Meta Ads se Pan-India aur NRI paid consultation clients lao — bina website ke bhi.',
    priceHighlight: '₹566',
    priceUnit: '/ 2 days (without site)',
    priceINR: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_INR,
    priceGBP: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_GBP,
    includesWebsite: false,
    whatsappMessage:
      'Hi Amerjeet! Mujhe Astrology & Numerology Client Funnel (₹566 / 2 days without website) start karwana hai.',
    metrics: [
      { value: '₹566', label: 'Per 2-Day Ad Pack' },
      { value: 'No Site', label: 'Website Zaroori Nahi' },
      { value: 'India + NRI', label: 'Pan-India & Global Reach' },
      { value: 'Safe Copy', label: 'Meta Policy Compliant' },
    ],
    problems: [
      {
        title: 'Ad account ban ya reject hona',
        detail: 'Galat words (100% guarantee, fear-based text) use karne se Meta turant Astrology ads reject kar deta hai.',
      },
      {
        title: 'Free advice maangne wale users',
        detail: 'Agar message filter na ho to WhatsApp par sirf free sawal puchne wale logon ki bheed lag jati hai.',
      },
      {
        title: 'Mehengi website banwane ki majboori',
        detail: 'Kai agencies start karne se pehle hi mehenga site package bechti hain — jabki aap seedha WhatsApp se bookings le sakte ho.',
      },
    ],
    solutions: [
      {
        title: '100% Meta Policy-Compliant Hooks',
        detail: 'Positive, trust-based aur educational language me ads banate hain jo easily approve hoti hain aur safe chalti hain.',
      },
      {
        title: '2-Day Fast Testing Pack (₹566)',
        detail: 'Chhote ₹566 / 2-day pack se bina website ke turant response check karo aur phir weekly ya monthly scale karo.',
      },
      {
        title: 'Qualified WhatsApp Booking Flow',
        detail: 'Auto-reply message me aapki fees aur consultation timing pehle hi clear hoti hai — taaki sirf serious clients reply karein.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Expertise & Fees Define Karna',
        detail: 'Kundali, Numerology, Vastu ya Tarot — aapki specialty aur consultation fee clear karte hain.',
      },
      {
        step: '02',
        title: 'Policy-Safe Creative & Copy',
        detail: 'Aise ad captions aur visuals jo Instagram/Facebook par bharosa banayein aur ban se bachein.',
      },
      {
        step: '03',
        title: 'India + UK / UAE / USA Targeting',
        detail: 'Hindi aur English speaking high-value audiences ko target karke daily WhatsApp enquiries laate hain.',
      },
      {
        step: '04',
        title: 'Optional Website Upgrade',
        detail: 'Jab booking volume badh jaye, to aap sirf ₹5,000 me apni consultation website add karwa sakte hain.',
      },
    ],
    deliverables: [
      '₹566 per 2-day ad campaign (without website)',
      'Policy-compliant ad wording & safe targeting',
      'Direct WhatsApp pre-filled booking message (Name + DOB)',
      'Pan-India aur NRI audience sets (UK, UAE, USA, Canada)',
      'Clear option to add a full consultation website (+₹5,000)',
    ],
    faqs: [
      {
        question: 'Kya bina website ke Astrology ads chal sakte hain?',
        answer: 'Haan! Hamara ₹566 / 2-day plan bina website ke seedha WhatsApp inquiries laane ke liye hi banaya gaya hai.',
      },
      {
        question: 'Kya NRI clients (UK/UAE/USA) bhi mil sakte hain?',
        answer: 'Haan, hum alag NRI audience set run karke global consultations target kar sakte hain.',
      },
      {
        question: 'Agar baad me website chahiye to kitna charge hoga?',
        answer: 'Website / landing page add-on sirf ₹5,000 one-time hai jisme mobile-friendly design aur WhatsApp booking button included hota hai.',
      },
    ],
  },

  '/high-speed-landing-pages': {
    route: '/high-speed-landing-pages',
    bookableServiceName: 'Website / Landing Page Creation',
    kicker: 'Mobile-First Conversion Websites',
    headline: 'High-Speed Landing Pages — Fast Khulne Wali, Lead Laane Wali Site',
    subtitle:
      'Agar aapki website slow hai ya sirf dikhawa hai, to ad se aaye customer turant back kar dete hain. Hum ₹5,000 me clean, super-fast aur WhatsApp-ready site banate hain.',
    priceHighlight: '₹5,000',
    priceUnit: 'one-time complete site',
    priceINR: BOOKING_CONFIG.WEBSITE_ADDON_INR,
    priceGBP: BOOKING_CONFIG.WEBSITE_ADDON_GBP,
    includesWebsite: true,
    whatsappMessage:
      'Hi Amerjeet! Mujhe apne business ke liye High-Speed Landing Page / Website (₹5,000 one-time) banwani hai.',
    metrics: [
      { value: '₹5,000', label: 'One-Time Starting Price' },
      { value: '< 1.5s', label: 'Fast Mobile Load Time' },
      { value: '100%', label: 'Mobile Friendly Layout' },
      { value: '1-Click', label: 'WhatsApp & Form Leads' },
    ],
    problems: [
      {
        title: 'Slow websites pe customer bhaag jate hain',
        detail: 'Mobile data par agar page 4–5 second me na khule, to ad ka 60% click waste ho jata hai.',
      },
      {
        title: 'Confusing design aur missing CTA',
        detail: 'Visitor ko samajh hi nahi aata ki call kahan karein, WhatsApp kahan dabayein ya price kya hai.',
      },
      {
        title: 'Ads ke saath Pixel & tracking nahi hoti',
        detail: 'Bina proper event tracking ke Facebook/Google ko pata hi nahi chalta ki kaunsa visitor buyer bana.',
      },
    ],
    solutions: [
      {
        title: 'Mobile-First Clean UI Design',
        detail: '90% users phone pe site kholte hain — isliye har section, button aur form thumb-friendly aur crystal clear hota hai.',
      },
      {
        title: 'Direct WhatsApp + Lead Form Combo',
        detail: 'Har service card ke saath quick booking popup, auto-email alert aur 1-click WhatsApp button milta hai.',
      },
      {
        title: 'SEO, Sitemap & Pixel Ready Build',
        detail: 'Fast loading Vite/HTML build, Google Search Console sitemap, aur Meta Pixel integration ke liye ready structure.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Content & Offer Collect Karna',
        detail: 'Aapke business ka naam, phone/WhatsApp, photos aur main services note karte hain.',
      },
      {
        step: '02',
        title: 'Fast Mobile & Desktop Layout',
        detail: 'Clean orange-white ya aapke brand colour me high-trust conversion layout design karte hain.',
      },
      {
        step: '03',
        title: 'Forms, WhatsApp & Speed Testing',
        detail: 'Mobile responsiveness, contact form email alerts aur page load speed check karte hain.',
      },
      {
        step: '04',
        title: 'Live Deployment & Support',
        detail: 'Netlify ya aapke domain par site live karke Ads se connect kar dete hain.',
      },
    ],
    deliverables: [
      'Complete mobile-friendly landing page or business site',
      '1-click WhatsApp chat & direct call buttons',
      'Booking popup & lead capture form email integration',
      'Basic SEO meta tags, sitemap.xml & robots.txt ready',
      'Available standalone (₹5,000) or inside Jewellery (₹15,000/mo) & Coaching (₹30,000/mo) plans',
    ],
    faqs: [
      {
        question: 'Kya ₹5,000 me full mobile-friendly website mil jayegi?',
        answer: 'Haan, conversion landing page / starter business website ₹5,000 one-time me ban jati hai jisme WhatsApp aur lead form included hota hai.',
      },
      {
        question: 'Website banne me kitne din lagte hain?',
        answer: 'Details aur photos milne ke baad aam taur par 3 se 5 working days me site live ho jati hai.',
      },
      {
        question: 'Kya Jewellery ya Coaching plan me website alag se leni hogi?',
        answer: 'Nahi! Jewellery Monthly Plan (₹15,000/mo) aur Coaching Monthly Plan (₹30,000/mo) me website already included hoti hai.',
      },
    ],
  },

  '/roi-conversion-analytics': {
    route: '/roi-conversion-analytics',
    bookableServiceName: 'Business Analytics',
    kicker: 'Transparent Numbers & Profit Tracking',
    headline: 'ROI & Conversion Analytics — Dekho Har ₹1 Kitna Return De Raha Hai',
    subtitle:
      'Sirf likes aur reach ke chakkar me mat raho. Exact Cost Per Lead (CPL), conversion rate, Pixel events aur sales tracking se smart decisions lo.',
    priceHighlight: '₹599',
    priceUnit: '/ week setup & tracking',
    priceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR,
    priceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP,
    includesWebsite: false,
    whatsappMessage:
      'Hi Amerjeet! Mujhe apne ads ke liye ROI & Conversion Analytics aur Pixel tracking setup karwana hai.',
    metrics: [
      { value: '100%', label: 'Cost Per Lead Clarity' },
      { value: 'CAPI', label: 'Pixel & Event Ready' },
      { value: 'Weekly', label: 'Simple Hindi-English Report' },
      { value: 'Zero', label: 'Hidden Ad Spend Tricks' },
    ],
    problems: [
      {
        title: 'Pata hi nahi kaunsa ad kama ke de raha hai',
        detail: '5 alag ads chal rahi hain, par kaunsi ad se customer ne payment ki — iska track hi nahi hota.',
      },
      {
        title: 'Broken Pixel aur duplicate leads',
        detail: 'Galat event setup hone se Meta algorithm confuse ho jata hai aur lead cost mehngi ho jati hai.',
      },
      {
        title: 'Confusing agency jargon reports',
        detail: 'CTR, CPM aur technical charts se owner ko asli jawab nahi milta: "Mujhe kitne customer mile?"',
      },
    ],
    solutions: [
      {
        title: 'Meta Pixel & Conversion Tracking',
        detail: 'Button clicks, WhatsApp chats, form submits aur booking confirmations sabko accurately track karte hain.',
      },
      {
        title: 'Simple Plain-Language Reports',
        detail: 'Kitna kharcha hua, kitne calls/messages aaye, aur per-lead cost kya rahi — seedha aur saaf hisaab.',
      },
      {
        title: 'Budget Cut & Scale Decisions',
        detail: 'Mehnge ya weak creatives ko band karke paisa sirf high-ROAS ads par lagate hain.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Current Ad Account Audit',
        detail: 'Purane campaigns check karke dekhte hain kahan paisa leak ho raha hai.',
      },
      {
        step: '02',
        title: 'Tracking & Event Setup',
        detail: 'Website aur WhatsApp funnel par key conversion events configure karte hain.',
      },
      {
        step: '03',
        title: 'Clean KPI Sheet',
        detail: 'Ad spend, Leads, Cost-per-Lead aur Estimated Revenue ka simple weekly summary banate hain.',
      },
      {
        step: '04',
        title: 'Ongoing Optimization',
        detail: 'Har hafte data dekh kar audience aur creative improve karte hain taaki profit badhe.',
      },
    ],
    deliverables: [
      'Meta Pixel / Form / WhatsApp click tracking setup',
      'Weekly Cost-Per-Lead (CPL) & Return (ROAS) report',
      'Winning vs. losing ad creative breakdown',
      'Simple Hinglish video/WhatsApp summary explanation',
      'Actionable next-week scaling plan',
    ],
    faqs: [
      {
        question: 'Kya mujhe technical knowledge chahiye?',
        answer: 'Bilkul nahi! Hum saare numbers simple Hindi-English me samjhate hain: kitna laga, kitni enquiries aayi, aur aage kya karna hai.',
      },
      {
        question: 'Kya aap mere pehle se chal rahe ads ko audit kar sakte hain?',
        answer: 'Haan, aap WhatsApp par details share kijiye — hum bata denge ki aapka ad budget kahan bach sakta hai.',
      },
      {
        question: 'Reports kab milti hain?',
        answer: 'Har hafte aapke WhatsApp par crisp performance summary bheji jati hai.',
      },
    ],
  },
};
