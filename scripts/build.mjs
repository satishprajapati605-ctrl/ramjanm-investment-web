import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const phoneDisplay = '+91 98210 08139';
const phoneLink = '+919821008139';
const waLink = 'https://wa.me/919821008139';
const email = 'ramjanmplic@gmail.com';
const address = 'Station Plaza, Bhandup Station Road, Bhandup West, Mumbai, Maharashtra 400078';
const BUSINESS_NAME = 'Ramjanm Investment & Consultancy';
const SITE_URL = (process.env.SITE_URL || 'https://www.ramjanminvestment.com').replace(/\/$/, '');
const GEO = { lat: 19.153, lng: 72.938 };

const HOME_FAQS = [
  ['Can you help with both investments and insurance?', 'Yes. The service brings financial planning, mutual fund distribution, LIC, life and term cover, health insurance, retirement and servicing support into one coordinated conversation.'],
  ['Do you recommend the same plan to everyone?', 'No. Recommendations should reflect your age, dependants, existing cover, income, time horizon, goals and ability to accept risk.'],
  ['Can you review policies and investments I already have?', 'Yes. A review can identify duplication, protection gaps, outdated nominations and whether your current arrangements still match your goals.'],
  ['Do you assist families during an insurance claim?', 'Yes. We can help organise documents and coordinate the process. Final claim approval always remains subject to the insurer\u2019s policy terms and assessment.'],
  ['Where is Ramjanm Investment & Consultancy located?', `The office is at ${address}, serving families in Mumbai, Maharashtra and across India through phone and WhatsApp consultations.`],
  ['Are the financial calculators on this website free?', 'Yes. SIP, goal, retirement, child education, term cover and risk profiler calculators are free to use in your browser with no sign-up required.'],
];

// Brand identity (from official style guide)
const BRAND = {
  navy: '#0D2B5E',
  navyDark: '#0a2249',
  gold: '#F2B705',
  goldSoft: '#FCD34D',
  gray: '#E6E9EF',
  white: '#FFFFFF',
};

// Typography: Cormorant Garamond (headlines) + Plus Jakarta Sans (body)
const FONT_PRIMARY = 'Cormorant Garamond';
const FONT_SECONDARY = 'Plus Jakarta Sans';
const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap';

const LOGO = 'assets/images/r-logo.png';
const LOGO_ON_DARK = 'assets/images/r-logo-w.png';
const FAVICON = 'assets/images/rj-f-icon.png';
const HOME_BANNER = 'assets/images/ramjanm-prajapati-banner.png';
const ABOUT_PHOTO = 'assets/images/ramjanm-prajapati-about.png';
const LOGO_CLASS = 'h-14 w-auto sm:h-16';

const pages = [
  ['index.html', 'home'],
  ['about.html', 'about'],
  ['services.html', 'services'],
  ['mutual-funds.html', 'mutual-funds'],
  ['insurance.html', 'insurance'],
  ['claims-support.html', 'claims'],
  ['calculators.html', 'calculators'],
  ['contact.html', 'contact'],
  ['privacy.html', 'privacy'],
  ['terms.html', 'terms'],
  ['404.html', '404'],
];

const nav = [
  ['Home', 'index.html', 'home'],
  ['About', 'about.html', 'about'],
  ['Services', 'services.html', 'services'],
  ['Mutual Funds', 'mutual-funds.html', 'mutual-funds'],
  ['Insurance', 'insurance.html', 'insurance'],
  ['Claims', 'claims-support.html', 'claims'],
  ['Calculators', 'calculators.html', 'calculators'],
];

const metaByKey = {
  home: ['Ramjanm Investment & Consultancy | Financial & Insurance Guidance', '40+ years of personal guidance across financial planning, mutual funds, LIC, life and term insurance, health insurance, retirement and claims support.'],
  about: ['About Ramjanm Prajapati | 40+ Years of Financial Guidance', 'Meet Ramjanm Prajapati, an experienced financial and insurance consultant and authorised LIC advisor serving families for over 40 years.'],
  services: ['Financial Planning Services | Ramjanm Investment & Consultancy', 'Financial planning for protection, retirement, children\u2019s goals, investments, tax awareness and ongoing reviews.'],
  'mutual-funds': ['Mutual Fund & SIP Guidance | Ramjanm Investment & Consultancy', 'Goal-based mutual fund distribution support for SIPs, lump-sum investments and portfolio reviews.'],
  insurance: ['Life, Term & Health Insurance Guidance | Ramjanm', 'Personal guidance across LIC, term insurance, life insurance, health insurance and mediclaim.'],
  claims: ['Insurance Claims & Policy Support | Ramjanm', 'Practical assistance with insurance claim documentation, policy servicing, nominations and coordination.'],
  calculators: ['Financial Calculators | SIP, Retirement, Term Cover | Ramjanm', 'Free SIP, goal, retirement, child education and term insurance (HLV) calculators plus a risk profiler. Plan instantly, then talk to an advisor.'],
  contact: ['Contact Ramjanm Investment & Consultancy | Mumbai', 'Book a personal conversation about financial planning, mutual funds, LIC, insurance, retirement or claims support.'],
  privacy: ['Privacy Notice | Ramjanm Investment & Consultancy', 'Privacy information for visitors and clients of Ramjanm Investment & Consultancy.'],
  terms: ['Terms & Disclosures | Ramjanm Investment & Consultancy', 'Important investment, mutual fund, insurance and regulatory disclosures.'],
  '404': ['Page Not Found | Ramjanm Investment & Consultancy', 'The requested page could not be found.'],
};

const pageUrl = (key) => `${SITE_URL}/${pages.find(([, k]) => k === key)?.[0] || 'index.html'}`;

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['FinancialService', 'InsuranceAgency', 'LocalBusiness'],
  '@id': `${SITE_URL}/#business`,
  name: BUSINESS_NAME,
  description: metaByKey.home[1],
  url: SITE_URL,
  telephone: phoneLink,
  email,
  image: `${SITE_URL}/${HOME_BANNER}`,
  logo: `${SITE_URL}/${LOGO}`,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Station Plaza, Bhandup Station Road, Bhandup West',
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    postalCode: '400078',
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: GEO.lat, longitude: GEO.lng },
  areaServed: [
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'AdministrativeArea', name: 'Maharashtra' },
    { '@type': 'Country', name: 'India' },
  ],
  founder: { '@type': 'Person', name: 'Ramjanm Prajapati', jobTitle: 'Financial and Insurance Consultant' },
  knowsAbout: ['Financial planning', 'Mutual funds', 'SIP', 'Life insurance', 'Term insurance', 'Health insurance', 'LIC', 'Retirement planning', 'Insurance claims'],
};

function breadcrumbSchema(key, label) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/index.html` },
      { '@type': 'ListItem', position: 2, name: label, item: pageUrl(key) },
    ],
  };
}

function faqPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

function webPageSchema(key, label) {
  const [title, description] = metaByKey[key];
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl(key)}#webpage`,
    url: pageUrl(key),
    name: title,
    description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#business` },
    inLanguage: 'en-IN',
  };
}

function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BUSINESS_NAME,
    description: metaByKey.home[1],
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE_URL}/#business` },
  };
}

const breadcrumbLabels = {
  about: 'About',
  services: 'Services',
  'mutual-funds': 'Mutual Funds',
  insurance: 'Insurance',
  claims: 'Claims Support',
  calculators: 'Calculators',
  contact: 'Contact',
  privacy: 'Privacy',
  terms: 'Terms',
};

function structuredData(key) {
  const blocks = [websiteSchema(), localBusinessSchema];
  if (key === 'home') {
    blocks.push(faqPageSchema(), webPageSchema(key, 'Home'));
  } else if (key === '404') {
    blocks.push({ '@context': 'https://schema.org', '@type': 'WebPage', name: metaByKey['404'][0], description: metaByKey['404'][1] });
  } else {
    blocks.push(webPageSchema(key, breadcrumbLabels[key] || key));
    if (breadcrumbLabels[key]) blocks.push(breadcrumbSchema(key, breadcrumbLabels[key]));
    if (key === 'contact') {
      blocks.push({ '@context': 'https://schema.org', '@type': 'ContactPage', name: metaByKey.contact[0], url: pageUrl('contact'), mainEntity: { '@id': `${SITE_URL}/#business` } });
    }
  }
  return blocks.map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join('\n  ');
}

function seoMeta(key) {
  const [title, description] = metaByKey[key];
  const url = pageUrl(key);
  const image = `${SITE_URL}/${HOME_BANNER}`;
  const robots = key === '404' ? 'noindex, follow' : 'index, follow';
  return `<link rel="canonical" href="${url}">
  <meta name="robots" content="${robots}">
  <meta name="author" content="Ramjanm Prajapati">
  <meta name="geo.region" content="IN-MH">
  <meta name="geo.placename" content="Mumbai, Maharashtra, India">
  <meta name="geo.position" content="${GEO.lat};${GEO.lng}">
  <meta name="ICBM" content="${GEO.lat}, ${GEO.lng}">
  <meta property="og:site_name" content="${BUSINESS_NAME}">
  <meta property="og:locale" content="en_IN">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:alt" content="Ramjanm Prajapati, financial and insurance consultant in Mumbai">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">`;
}

/* ------------------------------------------------------------------ */
/* Shared layout                                                       */
/* ------------------------------------------------------------------ */

function navbar(active) {
  const desktop = nav.map(([label, href, k]) =>
    `<a href="${href}" class="relative ${active === k ? 'text-teal' : 'text-ink/80'} hover:text-teal transition after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 ${active === k ? 'after:w-full' : 'after:w-0'} after:bg-gold hover:after:w-full after:transition-all">${label}</a>`).join('');
  const mobile = nav.map(([label, href, k]) =>
    `<a href="${href}" class="py-3 border-b border-ink/5 flex items-center justify-between ${active === k ? 'text-teal' : 'text-ink/80'} hover:text-teal transition">${label}<i class="fa-solid fa-angle-right text-sm"></i></a>`).join('');
  return `
  <div class="bg-ink text-white/90 text-sm">
    <div class="mx-auto max-w-7xl px-5 py-2 flex items-center justify-between gap-4">
      <span class="hidden sm:flex items-center gap-2"><i class="fa-solid fa-location-dot text-gold"></i> Financial guidance for <span class="text-gold font-medium">every</span> life stage</span>
      <div class="flex items-center gap-5 ml-auto">
        <a href="mailto:${email}" class="hidden md:flex items-center gap-2 hover:text-gold transition"><i class="fa-solid fa-envelope text-gold"></i> ${email}</a>
        <a href="tel:${phoneLink}" class="flex items-center gap-2 hover:text-gold transition"><i class="fa-solid fa-phone text-gold"></i><span class="hidden sm:inline">${phoneDisplay}</span><span class="sm:hidden">Call</span></a>
      </div>
    </div>
  </div>
  <nav data-navbar class="sticky top-0 z-50 py-3">
    <div class="mx-auto max-w-7xl px-5 flex items-center justify-between gap-6">
      <a href="index.html" class="flex items-center" aria-label="Ramjanm Investment and Consultancy home">
        <img src="${LOGO}" alt="Ramjanm Investment &amp; Consultancy" width="2048" height="682" class="${LOGO_CLASS}">
      </a>
      <div class="hidden lg:flex items-center gap-7 text-[15px] font-medium">${desktop}</div>
      <div class="flex items-center gap-3">
        <a href="contact.html" class="hidden sm:inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white shadow-card hover:bg-tealdark transition"><i class="fa-solid fa-calendar-check"></i> Book a consultation</a>
        <button data-menu-toggle aria-expanded="false" aria-label="Open menu" class="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white"><i class="fa-solid fa-bars text-lg"></i></button>
      </div>
    </div>
  </nav>
  <div data-menu-backdrop class="fixed inset-0 z-[60] bg-ink/50 opacity-0 pointer-events-none transition-opacity duration-300 lg:hidden"></div>
  <aside data-mobile-menu class="fixed top-0 right-0 z-[70] h-full w-[82%] max-w-sm translate-x-full bg-paper shadow-2xl transition-transform duration-300 ease-out lg:hidden">
    <div class="flex items-center justify-between px-6 py-5 border-b border-ink/10">
      <span class="font-serif text-lg font-semibold">Menu</span>
      <button data-menu-toggle aria-label="Close menu" class="h-10 w-10 rounded-full bg-ink/5 text-ink"><i class="fa-solid fa-xmark text-lg"></i></button>
    </div>
    <div class="flex flex-col px-6 py-4 text-lg font-medium">
      ${mobile}
      <a href="contact.html" class="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 font-semibold text-white"><i class="fa-solid fa-calendar-check"></i> Book a consultation</a>
      <a href="${waLink}" target="_blank" rel="noopener" class="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-teal px-5 py-3 font-semibold text-teal"><i class="fa-brands fa-whatsapp"></i> WhatsApp us</a>
    </div>
  </aside>`;
}

function footer() {
  return `
  <footer class="bg-ink text-white/80">
    <div class="mx-auto max-w-7xl px-5 py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
      <div class="lg:col-span-2 max-w-md">
        <a href="index.html" class="flex items-center"><img src="${LOGO_ON_DARK}" alt="Ramjanm Investment &amp; Consultancy" width="2048" height="682" class="${LOGO_CLASS}"></a>
        <p class="mt-5 text-white/65 leading-relaxed">Personal guidance across financial planning, mutual fund distribution, LIC, life and term insurance, health insurance, retirement planning and claims support.</p>
        <div class="mt-6 flex gap-3">
          <a href="${waLink}" target="_blank" rel="noopener" aria-label="WhatsApp" class="h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-gold/20 hover:text-gold transition"><i class="fa-brands fa-whatsapp"></i></a>
          <a href="mailto:${email}" aria-label="Email" class="h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-gold/20 hover:text-gold transition"><i class="fa-solid fa-envelope"></i></a>
          <a href="tel:${phoneLink}" aria-label="Call" class="h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-gold/20 hover:text-gold transition"><i class="fa-solid fa-phone"></i></a>
        </div>
      </div>
      <div>
        <h2 class="font-serif text-lg font-semibold text-white">Explore</h2>
        <div class="mt-4 flex flex-col gap-2.5 text-white/65">
          <a href="about.html" class="hover:text-gold transition">About Ramjanm</a>
          <a href="services.html" class="hover:text-gold transition">All services</a>
          <a href="mutual-funds.html" class="hover:text-gold transition">Mutual funds</a>
          <a href="insurance.html" class="hover:text-gold transition">Insurance</a>
          <a href="claims-support.html" class="hover:text-gold transition">Claims support</a>
          <a href="calculators.html" class="hover:text-gold transition">Free calculators</a>
        </div>
      </div>
      <div>
        <h2 class="font-serif text-lg font-semibold text-white">Contact</h2>
        <div class="mt-4 flex flex-col gap-2.5 text-white/65">
          <a href="tel:${phoneLink}" class="hover:text-gold transition">${phoneDisplay}</a>
          <a href="mailto:${email}" class="hover:text-gold transition">${email}</a>
          <span>${address}</span>
          <a href="contact.html" class="hover:text-gold transition">Contact &amp; directions</a>
        </div>
      </div>
    </div>
    <div class="bg-black/20">
      <div class="mx-auto max-w-7xl px-5 py-5 text-xs text-white/55 leading-relaxed"><strong class="text-white/80">Important:</strong> LIC Agent Code, AMFI ARN/EUIN and any other applicable registration details must be inserted and verified before publication. Mutual fund investments are subject to market risks. Read all scheme-related documents carefully. Insurance is the subject matter of solicitation. Product benefits, exclusions and eligibility are governed by the relevant policy documents.</div>
    </div>
    <div class="bg-gold/10 border-t border-gold/20">
      <div class="mx-auto max-w-7xl px-5 py-4 text-center text-xs font-semibold uppercase tracking-[.2em] text-gold">
        <span class="inline-flex items-center gap-3 flex-wrap justify-center"><i class="fa-solid fa-shield-halved"></i> Your trust <span class="text-gold/40">·</span> Our commitment <span class="text-gold/40">·</span> A secure tomorrow <i class="fa-solid fa-shield-halved"></i></span>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="mx-auto max-w-7xl px-5 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/55">
        <span>&copy; <span data-year></span> Ramjanm Investment &amp; Consultancy. All rights reserved.</span>
        <div class="flex gap-5"><a href="privacy.html" class="hover:text-gold transition">Privacy</a><a href="terms.html" class="hover:text-gold transition">Terms &amp; disclosures</a><a href="contact.html" class="hover:text-gold transition">Grievance contact</a></div>
      </div>
    </div>
  </footer>
  <a href="${waLink}?text=Hello%20Ramjanm%20Investment%20%26%20Consultancy%2C%20I%20would%20like%20financial%20guidance." target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" class="wa-pulse fixed z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white text-2xl shadow-soft hover:scale-105 transition"><i class="fa-brands fa-whatsapp"></i></a>`;
}

function shell(key, content) {
  const [title, description] = metaByKey[key];
  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="${BRAND.navy}">
  <meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
  ${seoMeta(key)}
  <link rel="icon" href="${FAVICON}" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="${FONTS_URL}" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css">
  <link rel="stylesheet" href="https://unpkg.com/aos@2.3.4/dist/aos.css">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: { ink:'${BRAND.navy}', ink2:'${BRAND.navyDark}', teal:'${BRAND.navy}', tealdark:'${BRAND.navyDark}', gold:'${BRAND.gold}', goldsoft:'${BRAND.goldSoft}', cream:'${BRAND.gray}', paper:'${BRAND.white}', mist:'${BRAND.gray}' },
          fontFamily: { sans:['${FONT_SECONDARY}','ui-sans-serif','system-ui','sans-serif'], serif:['${FONT_PRIMARY}','Georgia','serif'] },
          boxShadow: { soft:'0 24px 60px rgba(13,43,94,.11)', card:'0 18px 45px rgba(13,43,94,.10)' },
        }
      }
    };
  </script>
  <style>
    html { scroll-behavior: smooth; overflow-x: hidden; }
    body { font-family: '${FONT_SECONDARY}', sans-serif; font-feature-settings: 'kern' 1, 'liga' 1; -webkit-font-smoothing: antialiased; overflow-x: hidden; max-width: 100vw; }
    img, video, svg { max-width: 100%; height: auto; }
    .sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }
    .font-serif { font-family: '${FONT_PRIMARY}', Georgia, serif; letter-spacing: -0.01em; }
    h1.font-serif, h2.font-serif, h3.font-serif { letter-spacing: -0.02em; }
    [data-navbar] { transition: background-color .3s ease, box-shadow .3s ease; }
    .nav-scrolled { background-color: rgba(255,255,255,.97); backdrop-filter: blur(10px); box-shadow: 0 10px 30px rgba(13,43,94,.08); }
    [data-faq-panel] { max-height: 0; overflow: hidden; transition: max-height .35s ease; }
    .hero-grid-bg { background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,.08) 1px, transparent 0); background-size: 26px 26px; }
    .swiper-pagination-bullet { background:${BRAND.navy}; opacity:.3; }
    .swiper-pagination-bullet-active { opacity:1; }
    .wa-pulse { animation: wa-pulse 2.4s infinite; bottom: max(1.5rem, env(safe-area-inset-bottom, 0px)); right: max(1.5rem, env(safe-area-inset-right, 0px)); }
    @keyframes wa-pulse { 0% { box-shadow:0 0 0 0 rgba(37,211,102,.5);} 70% { box-shadow:0 0 0 18px rgba(37,211,102,0);} 100% { box-shadow:0 0 0 0 rgba(37,211,102,0);} }
    .rich h2 { font-family:'${FONT_PRIMARY}',Georgia,serif; font-size:clamp(1.45rem,4vw,1.75rem); font-weight:600; color:${BRAND.navy}; margin-top:2.2rem; line-height:1.2; letter-spacing:-0.02em; scroll-margin-top:6rem; }
    .rich h3 { font-weight:600; font-size:1.12rem; color:${BRAND.navy}; margin-top:1.6rem; }
    .rich p { color:rgba(13,43,94,.72); margin-top:.8rem; line-height:1.78; }
    .rich ul { margin-top:1rem; display:flex; flex-direction:column; gap:.6rem; }
    .rich li { position:relative; padding-left:1.7rem; color:rgba(13,43,94,.72); line-height:1.6; }
    .rich li::before { content:"\\f00c"; font-family:"Font Awesome 6 Free"; font-weight:900; color:${BRAND.gold}; position:absolute; left:0; top:.2rem; font-size:.78rem; }
    .rich a.text-link { color:${BRAND.navy}; font-weight:600; }
    .notice { margin-top:2rem; border-left:4px solid ${BRAND.gold}; background:rgba(242,183,5,.12); border-radius:1rem; padding:1.25rem 1.4rem; color:rgba(13,43,94,.78); }
    input[type=range] { -webkit-appearance:none; appearance:none; width:100%; height:6px; border-radius:9999px; background:${BRAND.gray}; outline:none; touch-action:pan-y; }
    input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; appearance:none; width:24px; height:24px; border-radius:50%; background:${BRAND.navy}; border:3px solid #fff; box-shadow:0 2px 6px rgba(13,43,94,.25); cursor:pointer; }
    input[type=range]::-moz-range-thumb { width:24px; height:24px; border-radius:50%; background:${BRAND.navy}; border:3px solid #fff; cursor:pointer; }
    .calc-donut { position:relative; width:168px; height:168px; border-radius:50%; flex:none; margin-inline:auto; }
    .calc-donut::after { content:''; position:absolute; inset:20px; background:#fff; border-radius:50%; }
    .tool-tabs-scroll { -webkit-overflow-scrolling:touch; scrollbar-width:none; }
    .tool-tabs-scroll::-webkit-scrollbar { display:none; }
    .tool-tab { flex:none; white-space:nowrap; min-height:44px; }
    .tool-tab.is-active { background:${BRAND.navy}; color:#fff; }
    .tool-tab.is-active i { color:${BRAND.gold}; }
    .quiz-option { min-height:44px; }
    .quiz-option.is-selected { border-color:${BRAND.navy}; background:rgba(13,43,94,.06); }
    .quiz-option.is-selected .quiz-dot { background:${BRAND.navy}; border-color:${BRAND.navy}; }
    .brand-tagline { display:flex; align-items:center; gap:.75rem; }
    .brand-tagline::before, .brand-tagline::after { content:''; flex:1; height:2px; background:${BRAND.gold}; max-width:2.5rem; }
    input, select, textarea, button { touch-action: manipulation; }
    .form-input { font-size:16px; min-height:48px; }
    @media (max-width: 639px) {
      .calc-donut { width:140px; height:140px; }
      .calc-donut::after { inset:16px; }
    }
  </style>
  ${structuredData(key)}
</head>
<body class="bg-paper text-ink antialiased">
  <a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-3 focus:left-3 focus:bg-ink focus:text-white focus:px-4 focus:py-2 focus:rounded-lg">Skip to main content</a>
  ${navbar(key)}
  <main id="main-content">${content}</main>
  ${footer()}
  <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
  <script src="https://unpkg.com/aos@2.3.4/dist/aos.js"></script>
  <script src="assets/app.js" defer></script>
  ${['calculators', 'mutual-funds', 'insurance', 'services'].includes(key) ? '<script src="assets/calculators.js" defer></script>' : ''}
</body>
</html>`;
}

/* ------------------------------------------------------------------ */
/* Reusable pieces                                                     */
/* ------------------------------------------------------------------ */

function pageHeader(crumb, eyebrow, title, intro) {
  return `<section class="relative overflow-hidden bg-ink text-white">
    <div class="absolute inset-0 hero-grid-bg opacity-50"></div>
    <div class="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-teal/30 blur-3xl"></div>
    <div class="absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-gold/15 blur-3xl"></div>
    <div class="relative mx-auto max-w-7xl px-5 py-16 lg:py-20">
      <nav class="text-sm text-white/60 flex items-center gap-2" data-aos="fade-up"><a href="index.html" class="hover:text-gold transition">Home</a><i class="fa-solid fa-angle-right text-xs"></i><span class="text-white/90">${crumb}</span></nav>
      <p class="mt-6 text-sm font-semibold uppercase tracking-[.2em] text-gold" data-aos="fade-up">${eyebrow}</p>
      <h1 class="mt-3 font-serif text-4xl sm:text-5xl font-semibold max-w-3xl leading-tight" data-aos="fade-up">${title}</h1>
      <p class="mt-5 max-w-2xl text-lg text-white/75" data-aos="fade-up" data-aos-delay="100">${intro}</p>
    </div>
  </section>`;
}

function asideCard(title, intro, links, cta) {
  return `<aside class="lg:sticky lg:top-28 h-fit rounded-2xl border border-ink/10 bg-cream p-7 shadow-card" data-aos="fade-left">
    <h2 class="font-serif text-xl font-semibold">${title}</h2>
    <p class="mt-2 text-ink/65">${intro}</p>
    <div class="mt-5 flex flex-col gap-2">${links.map(([l, h]) => `<a href="${h}" class="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-ink/80 hover:text-teal hover:shadow-card transition"><span>${l}</span><i class="fa-solid fa-arrow-right text-sm text-teal"></i></a>`).join('')}</div>
    <a href="${cta[1]}" class="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 font-semibold text-white hover:bg-tealdark transition"><i class="fa-solid fa-comments"></i> ${cta[0]}</a>
  </aside>`;
}

const sectionEyebrow = (text, dark) => `<p class="text-sm font-semibold uppercase tracking-[.2em] ${dark ? 'text-gold' : 'text-teal'}">${text}</p>`;

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

function home() {
  const services = [
    ['fa-chart-pie', 'Financial planning', 'Bring income, protection, investments, tax awareness and life goals into one practical roadmap.', 'services.html#financial-planning'],
    ['fa-coins', 'Mutual funds & SIPs', 'Goal-based mutual fund distribution support for SIPs, lump-sum investments and portfolio reviews.', 'mutual-funds.html'],
    ['fa-shield-heart', 'Life & term insurance', 'Understand the protection your family may need and compare suitable policy structures clearly.', 'insurance.html#life'],
    ['fa-house-medical', 'Health & mediclaim', 'Plan for hospitalisation costs with health insurance guidance for individuals, families and parents.', 'insurance.html#health'],
    ['fa-umbrella-beach', 'Retirement planning', 'Estimate future income needs and build a disciplined strategy for greater confidence after work.', 'services.html#retirement'],
    ['fa-file-shield', 'Claims & policy support', 'Practical help with documentation, nominations, servicing and claim coordination when it matters.', 'claims-support.html'],
    ['fa-calculator', 'Free calculators', 'SIP, goal, retirement, child education, term cover and risk profiler tools — plan instantly in your browser.', 'calculators.html'],
  ];
  const stats = [
    ['fa-calendar-check', '40', '+', 'Years of personal guidance'],
    ['fa-layer-group', '6', '', 'Financial service areas'],
    ['fa-people-roof', '1000', '+', 'Families & individuals guided'],
    ['fa-handshake-angle', '100', '%', 'Relationship-led service'],
  ];
  const process = [
    ['fa-ear-listen', 'Listen', 'Understand your family, current finances, priorities and concerns.'],
    ['fa-magnifying-glass-chart', 'Assess', 'Review protection gaps, existing investments, commitments and time horizons.'],
    ['fa-lightbulb', 'Recommend', 'Explain suitable options, trade-offs, costs, risks and documentation clearly.'],
    ['fa-hands-holding-circle', 'Stay involved', 'Support reviews, servicing, nominations, claims and changing life needs.'],
  ];
  const features = [
    ['fa-comments', 'Plain language', 'Clear explanations of benefits, limitations, risk and suitability.'],
    ['fa-user-check', 'One point of contact', 'Support across multiple needs and important family transitions.'],
    ['fa-arrows-rotate', 'Plans that evolve', 'Periodic conversations as income, family and priorities change.'],
    ['fa-headset', 'Help when it matters', 'Practical assistance for policy changes, documentation and claims.'],
  ];
  const testimonials = [
    ['Ramjanm ji explained our options in plain language and never pushed a product. We finally understood our own policies.', 'A. Sharma', 'Family protection client'],
    ['He helped us organise documents during a difficult claim and patiently coordinated every step with the insurer.', 'M. Iyer', 'Claims assistance'],
    ['Our SIPs are now mapped to real goals instead of random funds. The yearly review keeps us on track.', 'R. & S. Khan', 'Mutual fund review'],
  ];
  const faqs = HOME_FAQS;

  return `
  <section class="relative overflow-hidden bg-ink text-white min-h-[22rem] sm:min-h-[30rem] lg:min-h-[34rem] flex items-center">
    <img src="${HOME_BANNER}" alt="" width="2027" height="776" fetchpriority="high" class="absolute inset-0 h-full w-full object-cover object-[20%_center] sm:object-left lg:object-[72%_center]">
    <div class="absolute inset-0 bg-gradient-to-r from-ink/96 via-ink/88 to-ink/55 sm:via-ink/75 sm:to-ink/15 lg:via-ink/55 lg:to-transparent"></div>
    <div class="relative mx-auto max-w-7xl px-4 sm:px-5 py-14 sm:py-16 lg:py-20 w-full">
      <div class="max-w-xl lg:max-w-2xl" data-aos="fade-right">
        <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-goldsoft ring-1 ring-white/15"><i class="fa-solid fa-award text-gold"></i> Four decades of trusted guidance</span>
        <h1 class="mt-6 font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] sm:leading-[1.07]">40+ years of helping families make <span class="text-gold">confident financial decisions.</span></h1>
        <p class="mt-5 sm:mt-6 max-w-xl text-base sm:text-lg text-white/75">From protection and health cover to mutual funds, retirement and long-term planning &mdash; Ramjanm Prajapati brings every important decision into one clear conversation.</p>
        <div class="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
          <a href="contact.html" class="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-ink shadow-soft hover:-translate-y-0.5 transition"><i class="fa-solid fa-comments"></i> Plan your first conversation</a>
          <a href="calculators.html" class="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition"><i class="fa-solid fa-calculator"></i> Try free calculators</a>
        </div>
        <div class="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
          <span class="flex items-center gap-2"><i class="fa-solid fa-circle-check text-teal"></i> Personal, relationship-led guidance</span>
          <span class="flex items-center gap-2"><i class="fa-solid fa-circle-check text-teal"></i> Serving families in Mumbai &amp; beyond</span>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-cream">
    <div class="mx-auto max-w-7xl px-5 py-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
      ${stats.map(([icon, num, suffix, label], i) => `<div data-aos="fade-up" data-aos-delay="${i * 100}" class="rounded-2xl bg-white p-6 text-center shadow-card">
        <i class="fa-solid ${icon} text-2xl text-teal"></i>
        <p class="mt-3 font-serif text-4xl font-semibold text-ink"><span data-counter="${num}" data-suffix="${suffix}">0${suffix}</span></p>
        <p class="mt-1 text-sm text-ink/60">${label}</p>
      </div>`).join('')}
    </div>
  </section>

  ${calculatorsHighlight()}

  <section id="services" class="py-20">
    <div class="mx-auto max-w-7xl px-5">
      <div class="flex flex-wrap items-end justify-between gap-6" data-aos="fade-up">
        <div class="max-w-xl">
          ${sectionEyebrow('Advice built around life')}
          <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">Every financial decision should work with the others.</h2>
        </div>
        <div class="flex gap-3">
          <button class="services-prev h-12 w-12 rounded-full border border-ink/15 text-ink hover:bg-ink hover:text-white transition" aria-label="Previous"><i class="fa-solid fa-arrow-left"></i></button>
          <button class="services-next h-12 w-12 rounded-full border border-ink/15 text-ink hover:bg-ink hover:text-white transition" aria-label="Next"><i class="fa-solid fa-arrow-right"></i></button>
        </div>
      </div>
      <div class="services-swiper swiper mt-10" data-aos="fade-up">
        <div class="swiper-wrapper pb-2">
          ${services.map(([icon, t, p, l]) => `<div class="swiper-slide h-auto">
            <article class="group h-full rounded-2xl border border-ink/10 bg-white p-7 shadow-card hover:-translate-y-1 hover:border-teal/40 transition">
              <span class="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-teal/10 text-teal text-xl group-hover:bg-teal group-hover:text-white transition"><i class="fa-solid ${icon}"></i></span>
              <h3 class="mt-5 font-serif text-xl font-semibold">${t}</h3>
              <p class="mt-2 text-ink/65 leading-relaxed">${p}</p>
              <a href="${l}" class="mt-5 inline-flex items-center gap-2 font-semibold text-teal hover:gap-3 transition-all">Learn more <i class="fa-solid fa-arrow-right text-sm"></i></a>
            </article>
          </div>`).join('')}
        </div>
        <div class="swiper-pagination !relative !bottom-0 mt-8"></div>
      </div>
    </div>
  </section>

  <section id="about" class="bg-cream py-20">
    <div class="mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-14 items-center">
      <div class="relative" data-aos="fade-right">
        <img src="${ABOUT_PHOTO}" alt="Ramjanm Prajapati, financial and insurance consultant" width="1254" height="1254" loading="lazy" class="rounded-[2rem] shadow-soft object-cover">
        <div class="absolute -bottom-6 right-6 rounded-2xl bg-teal px-6 py-5 text-white shadow-card text-center">
          <p class="font-serif text-3xl font-semibold">40+</p>
          <p class="text-xs text-white/80">years, one relationship at a time</p>
        </div>
      </div>
      <div data-aos="fade-left">
        ${sectionEyebrow('Meet your advisor')}
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">Experience is most valuable when it makes things simpler.</h2>
        <p class="mt-5 text-lg text-ink/70">For more than four decades, Ramjanm Prajapati has helped individuals and families understand financial choices in plain language and stay supported long after a policy or investment begins.</p>
        <ul class="mt-7 space-y-3">
          ${['Authorised LIC advisor with extensive insurance experience', 'Guidance across mutual funds, health, life and term insurance', 'Support for retirement, child goals and tax-aware planning', 'Policy servicing and claims assistance &mdash; not just a sale'].map((t) => `<li class="flex items-start gap-3"><i class="fa-solid fa-circle-check mt-1 text-teal"></i><span class="text-ink/75">${t}</span></li>`).join('')}
        </ul>
        <div class="mt-8 flex flex-wrap gap-4">
          <a href="about.html" class="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-white hover:bg-ink2 transition">Read Ramjanm\u2019s story</a>
          <a href="contact.html" class="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 font-semibold text-ink hover:bg-ink hover:text-white transition">Speak with Ramjanm</a>
        </div>
      </div>
    </div>
  </section>

  <section class="py-20">
    <div class="mx-auto max-w-7xl px-5">
      <div class="max-w-2xl" data-aos="fade-up">
        ${sectionEyebrow('A clear, considered process')}
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">Good advice begins before the product.</h2>
      </div>
      <div class="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${process.map(([icon, t, p], i) => `<div data-aos="fade-up" data-aos-delay="${i * 100}" class="relative rounded-2xl bg-white p-7 shadow-card border border-ink/5">
          <span class="absolute -top-4 right-6 font-serif text-5xl font-semibold text-ink/5">0${i + 1}</span>
          <span class="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gold/15 text-gold text-xl"><i class="fa-solid ${icon}"></i></span>
          <h3 class="mt-5 font-serif text-xl font-semibold">${t}</h3>
          <p class="mt-2 text-ink/65">${p}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="bg-ink text-white py-20">
    <div class="mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-14 items-center">
      <div data-aos="fade-right">
        ${sectionEyebrow('Why families stay', true)}
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">A relationship that continues after the paperwork.</h2>
        <p class="mt-5 text-lg text-white/70">Financial products last for years. The guidance around them should last too.</p>
        <div class="mt-8 grid sm:grid-cols-2 gap-5">
          ${features.map(([icon, t, p]) => `<div class="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
            <i class="fa-solid ${icon} text-2xl text-gold"></i>
            <h3 class="mt-4 font-serif text-lg font-semibold">${t}</h3>
            <p class="mt-1.5 text-sm text-white/65">${p}</p>
          </div>`).join('')}
        </div>
      </div>
      <div class="relative rounded-[2rem] bg-gradient-to-br from-teal to-tealdark p-9 shadow-soft" data-aos="fade-left">
        <i class="fa-solid fa-quote-left text-5xl text-white/25"></i>
        <p class="mt-4 font-serif text-2xl leading-snug">Products are only tools. The real work is helping you choose thoughtfully and stay prepared.</p>
        <p class="mt-8 text-3xl font-serif font-semibold text-goldsoft">&ldquo;Protect what matters today. Build thoughtfully for tomorrow.&rdquo;</p>
      </div>
    </div>
  </section>

  <section class="bg-cream py-20">
    <div class="mx-auto max-w-7xl px-5">
      <div class="text-center max-w-2xl mx-auto" data-aos="fade-up">
        ${sectionEyebrow('In their words')}
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">Trusted across generations of families.</h2>
      </div>
      <div class="testimonials-swiper swiper mt-12" data-aos="fade-up">
        <div class="swiper-wrapper pb-2">
          ${testimonials.map(([quote, name, role]) => `<div class="swiper-slide h-auto">
            <figure class="h-full rounded-2xl bg-white p-8 shadow-card flex flex-col">
              <div class="text-gold">${'<i class="fa-solid fa-star"></i>'.repeat(5)}</div>
              <blockquote class="mt-4 text-lg text-ink/80 leading-relaxed flex-1">&ldquo;${quote}&rdquo;</blockquote>
              <figcaption class="mt-6 flex items-center gap-3">
                <span class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-teal/10 text-teal"><i class="fa-solid fa-user"></i></span>
                <span><span class="block font-semibold text-ink">${name}</span><span class="block text-sm text-ink/55">${role}</span></span>
              </figcaption>
            </figure>
          </div>`).join('')}
        </div>
        <div class="swiper-pagination !relative !bottom-0 mt-8"></div>
      </div>
    </div>
  </section>

  <section id="faq" class="py-20">
    <div class="mx-auto max-w-3xl px-5">
      <div class="text-center" data-aos="fade-up">
        ${sectionEyebrow('Common questions')}
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">Start with clarity.</h2>
      </div>
      <div class="mt-10 space-y-4">
        ${faqs.map(([q, a], i) => `<div data-faq-item data-aos="fade-up" data-aos-delay="${i * 60}" class="rounded-2xl border border-ink/10 bg-white shadow-card overflow-hidden">
          <button data-faq-trigger aria-expanded="false" class="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
            <span class="font-semibold text-ink">${q}</span>
            <i data-faq-icon class="fa-solid fa-chevron-down text-teal transition-transform"></i>
          </button>
          <div data-faq-panel><p class="px-6 pb-5 text-ink/70 leading-relaxed">${a}</p></div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  ${ctaBand()}`;
}

function ctaBand() {
  return `<section class="py-16">
    <div class="mx-auto max-w-7xl px-5">
      <div class="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-ink to-ink2 px-8 py-14 text-white shadow-soft" data-aos="zoom-in">
        <div class="absolute -top-16 -right-10 h-64 w-64 rounded-full bg-gold/20 blur-3xl"></div>
        <div class="relative grid lg:grid-cols-2 gap-8 items-center">
          <div>
            ${sectionEyebrow('Start with a conversation', true)}
            <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">Clarity today can change what tomorrow feels like.</h2>
            <p class="mt-3 text-white/70">Tell us what you are planning for. We will help you understand the next sensible step.</p>
          </div>
          <div class="flex flex-wrap gap-4 lg:justify-end">
            <a href="contact.html" class="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-ink hover:-translate-y-0.5 transition"><i class="fa-solid fa-calendar-check"></i> Book a consultation</a>
            <a href="tel:${phoneLink}" class="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition"><i class="fa-solid fa-phone"></i> Call ${phoneDisplay}</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function calculatorsHighlight() {
  const tools = [
    ['fa-coins', 'SIP Calculator', 'See how a monthly mutual fund SIP can grow over time.', 'mutual-funds.html#calculators'],
    ['fa-bullseye', 'Goal / Crorepati SIP', 'Find the monthly SIP needed to reach your target.', 'mutual-funds.html#calculators'],
    ['fa-clipboard-question', 'Risk Profiler', 'Discover your investor style in five quick questions.', 'mutual-funds.html#calculators'],
    ['fa-shield-heart', 'Term Cover (HLV)', 'Estimate the life cover your family may need.', 'insurance.html#calculators'],
    ['fa-umbrella-beach', 'Retirement', 'Estimate the corpus and monthly investing for retirement.', 'services.html#calculators'],
    ['fa-graduation-cap', 'Child Education', 'Plan a monthly SIP for future education costs.', 'services.html#calculators'],
  ];
  return `<section id="calculators-highlight" class="relative overflow-hidden py-20 lg:py-24 bg-ink text-white">
    <div class="absolute inset-0 hero-grid-bg opacity-40"></div>
    <div class="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-teal/25 blur-3xl"></div>
    <div class="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-gold/15 blur-3xl"></div>
    <div class="relative mx-auto max-w-7xl px-5">
      <div class="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] gap-12 lg:gap-16 items-center">
        <div data-aos="fade-right">
          <span class="inline-flex items-center gap-2 rounded-full bg-gold/15 px-4 py-1.5 text-sm font-semibold text-gold ring-1 ring-gold/25"><i class="fa-solid fa-calculator"></i> Free planning tools</span>
          <h2 class="mt-6 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-tight">Plan with numbers first &mdash; <span class="text-gold">then talk it through.</span></h2>
          <p class="mt-5 text-lg text-white/75 max-w-xl">Use our free SIP, goal, retirement, child education, term cover and risk profiler calculators. Every estimate runs privately in your browser &mdash; no sign-up required.</p>
          <div class="mt-7 flex flex-wrap gap-3 text-sm">
            <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white/85"><i class="fa-solid fa-bolt text-gold"></i> Instant results</span>
            <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white/85"><i class="fa-solid fa-lock text-gold"></i> 100% private</span>
            <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white/85"><i class="fa-brands fa-whatsapp text-gold"></i> Share results on WhatsApp</span>
          </div>
          <div class="mt-8 flex flex-wrap gap-4">
            <a href="calculators.html" class="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-ink shadow-soft hover:-translate-y-0.5 transition"><i class="fa-solid fa-calculator"></i> Explore all calculators</a>
            <a href="mutual-funds.html#calculators" class="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition">Try SIP calculator <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>
        <div class="grid sm:grid-cols-2 gap-4" data-aos="fade-left">
          ${tools.map(([icon, title, desc, href], i) => `<a href="${href}" class="group rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 hover:bg-white/10 hover:ring-gold/40 hover:-translate-y-0.5 transition" data-aos="fade-up" data-aos-delay="${i * 50}">
            <span class="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold text-lg group-hover:bg-gold group-hover:text-ink transition"><i class="fa-solid ${icon}"></i></span>
            <h3 class="mt-4 font-serif text-lg font-semibold text-white">${title}</h3>
            <p class="mt-1.5 text-sm text-white/60 leading-relaxed">${desc}</p>
            <span class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold group-hover:gap-3 transition-all">Calculate now <i class="fa-solid fa-arrow-right text-xs"></i></span>
          </a>`).join('')}
        </div>
      </div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ */
/* Inner pages                                                         */
/* ------------------------------------------------------------------ */

function about() {
  const timeline = [
    ['The foundation', 'A career begins in life insurance', 'Building deep knowledge of family protection, long-duration policies and the importance of dependable service.'],
    ['Broader guidance', 'From policies to complete financial conversations', 'Expanding support to retirement, children\u2019s goals, health protection, mutual funds and tax-aware planning.'],
    ['Professional recognition', 'Industry milestones and MDRT recognition', 'Recognition reflects consistent service and professional commitment. Exact award years and credentials will be added after final verification.'],
    ['Today', '40+ years of continuity', 'A personal practice serving families across generations, with advice and support designed for the long term.'],
  ];
  const principles = [
    ['fa-eye', 'Clarity', 'Benefits are only meaningful when costs, conditions, exclusions and risks are also understood.'],
    ['fa-user', 'Suitability', 'Your responsibilities and goals come before any product category.'],
    ['fa-infinity', 'Continuity', 'Long-term plans deserve long-term service, periodic reviews and practical help.'],
    ['fa-scale-balanced', 'Responsibility', 'Final benefits, returns and claims always depend on official product terms and market conditions.'],
  ];
  return `${pageHeader('About', 'The person behind the practice', 'A lifetime of guidance. A practice built on relationships.', 'Ramjanm Prajapati has spent 40+ years helping families protect responsibilities, plan ahead and make financial decisions with greater confidence.')}
  <section class="py-20">
    <div class="mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-14 items-center">
      <div class="relative" data-aos="fade-right">
        <img src="${ABOUT_PHOTO}" alt="Ramjanm Prajapati, financial and insurance consultant" width="1254" height="1254" class="rounded-[2rem] shadow-soft object-cover">
        <div class="absolute -bottom-6 right-6 rounded-2xl bg-gold px-6 py-5 text-ink shadow-card text-center">
          <p class="font-serif text-3xl font-semibold">40+</p>
          <p class="text-xs">years in insurance & finance</p>
        </div>
      </div>
      <div data-aos="fade-left">
        ${sectionEyebrow('Advice grounded in experience')}
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">Experience, delivered personally.</h2>
        <p class="mt-5 text-lg text-ink/70">Ramjanm Investment &amp; Consultancy is built around a simple belief: families make better decisions when financial matters are explained patiently, honestly and in context.</p>
        <p class="mt-4 text-ink/70">As an authorised LIC advisor and experienced financial and insurance consultant, Ramjanm Prajapati supports clients across life insurance, term protection, health insurance, mutual funds, retirement planning and ongoing policy service.</p>
        <p class="mt-4 text-ink/70">The work does not end with paperwork. Reviews, nominations, renewals, family changes and claims are part of the same long-term relationship.</p>
        <a href="contact.html" class="mt-7 inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 font-semibold text-white hover:bg-tealdark transition"><i class="fa-solid fa-calendar-check"></i> Meet for a consultation</a>
      </div>
    </div>
  </section>
  <section class="bg-cream py-20">
    <div class="mx-auto max-w-5xl px-5">
      <div class="max-w-2xl" data-aos="fade-up">
        ${sectionEyebrow('The journey')}
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">Four decades, one consistent purpose.</h2>
      </div>
      <div class="mt-12 relative border-l-2 border-teal/20 pl-8 space-y-10">
        ${timeline.map(([tag, t, p], i) => `<div class="relative" data-aos="fade-up" data-aos-delay="${i * 80}">
          <span class="absolute -left-[42px] flex h-7 w-7 items-center justify-center rounded-full bg-teal text-white text-xs ring-4 ring-cream"><i class="fa-solid fa-check"></i></span>
          <span class="text-xs font-semibold uppercase tracking-[.18em] text-teal">${tag}</span>
          <h3 class="mt-1 font-serif text-xl font-semibold">${t}</h3>
          <p class="mt-2 text-ink/65">${p}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>
  <section class="py-20">
    <div class="mx-auto max-w-7xl px-5">
      <div class="max-w-2xl" data-aos="fade-up">
        ${sectionEyebrow('How we work')}
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">Principles that do not go out of date.</h2>
      </div>
      <div class="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${principles.map(([icon, t, p], i) => `<div data-aos="fade-up" data-aos-delay="${i * 90}" class="rounded-2xl bg-white p-7 shadow-card border border-ink/5">
          <span class="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-teal/10 text-teal text-xl"><i class="fa-solid ${icon}"></i></span>
          <h3 class="mt-5 font-serif text-xl font-semibold">${t}</h3>
          <p class="mt-2 text-ink/65">${p}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>
  ${calculatorsHighlight()}
  ${ctaBand()}`;
}

function services() {
  return `${pageHeader('Services', 'One relationship for every life stage', 'One financial relationship for every important life stage.', 'Protection, investments, retirement and ongoing service work better when they are considered together.')}
  <section class="py-20">
    <div class="mx-auto max-w-7xl px-5 grid lg:grid-cols-[minmax(0,1fr)_330px] gap-12 items-start">
      <div class="rich" data-aos="fade-up">
        <h2 id="financial-planning">Financial planning</h2>
        <p>Financial planning connects your present resources to future responsibilities. We review income, expenses, emergency reserves, existing policies, investments, debts and major goals to create a practical direction.</p>
        <h3>What the conversation can cover</h3>
        <ul><li>Household cash flow and emergency preparedness</li><li>Life and health protection gaps</li><li>Children\u2019s education and major family goals</li><li>Retirement income requirements</li><li>Existing investment and policy review</li><li>Tax-aware choices, with specialist tax advice where required</li></ul>
        <h2>Child and family goals</h2>
        <p>Education, marriage and family responsibilities often have fixed timelines. We help estimate the future requirement, identify the appropriate protection and build a disciplined saving or investment approach.</p>
        <h2 id="retirement">Retirement planning</h2>
        <p>Retirement planning is about future cash flow, not simply accumulating a large number. We help you think through expected expenses, inflation, healthcare, existing assets, pension sources and a suitable investment approach.</p>
        <h2>Tax-aware planning</h2>
        <p>Tax should be considered as part of a decision, not as the only reason to buy a product. We explain eligible financial-product features and recommend consulting a qualified tax professional for personal tax advice.</p>
        <h2>Periodic financial review</h2>
        <p>Income, family structure, regulations and products change. A periodic review helps keep nominations, protection, goals and investments aligned.</p>
        <div class="notice">Ramjanm Investment &amp; Consultancy does not promise guaranteed investment returns. Product selection and financial guidance are subject to suitability, applicable registrations and official documents.</div>
      </div>
      ${asideCard('Explore services', 'Choose a focused page or begin with a complete review.', [['Retirement & child calculators', '#calculators'], ['Mutual funds', 'mutual-funds.html'], ['Insurance planning', 'insurance.html'], ['Claims & policy support', 'claims-support.html'], ['Book a review', 'contact.html']], ['Start a conversation', 'contact.html'])}
    </div>
  </section>
  ${calculatorSection(['retire', 'child'], 'retire', 'Life-stage planning tools', 'Estimate the corpus and monthly investing needed for retirement, or plan for your child\u2019s education goal.')}
  ${ctaBand()}`;
}

function mutualFunds() {
  const steps = [
    ['fa-bullseye', 'Define the goal', 'Clarify the amount, timeline and importance of the goal.'],
    ['fa-gauge-high', 'Understand risk', 'Discuss market volatility, capacity for loss and liquidity needs.'],
    ['fa-cubes-stacked', 'Build the mix', 'Consider suitable categories and a manageable portfolio structure.'],
    ['fa-chart-line', 'Review calmly', 'Track progress and rebalance when goals \u2014 not headlines \u2014 require it.'],
  ];
  return `${pageHeader('Mutual Funds', 'A more thoughtful approach', 'Invest with a purpose \u2014 not with the noise.', 'Goal-led mutual fund distribution support for investors who want a disciplined process, clear explanations and ongoing reviews.')}
  <section class="py-20">
    <div class="mx-auto max-w-7xl px-5">
      <div class="max-w-2xl" data-aos="fade-up">
        ${sectionEyebrow('The fund comes after the goal')}
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">Time horizon and risk matter more than last year\u2019s top performer.</h2>
      </div>
      <div class="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${steps.map(([icon, t, p], i) => `<div data-aos="fade-up" data-aos-delay="${i * 90}" class="relative rounded-2xl bg-white p-7 shadow-card border border-ink/5">
          <span class="absolute -top-4 right-6 font-serif text-5xl font-semibold text-ink/5">0${i + 1}</span>
          <span class="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-teal/10 text-teal text-xl"><i class="fa-solid ${icon}"></i></span>
          <h3 class="mt-5 font-serif text-lg font-semibold">${t}</h3>
          <p class="mt-2 text-ink/65 text-sm">${p}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>
  <section class="bg-cream py-20">
    <div class="mx-auto max-w-7xl px-5 grid lg:grid-cols-[minmax(0,1fr)_330px] gap-12 items-start">
      <div class="rich" data-aos="fade-up">
        <h2>How we can help</h2>
        <h3>Systematic Investment Plans (SIPs)</h3>
        <p>A SIP can support disciplined investing through regular contributions. It does not guarantee returns or eliminate market risk, but it can make long-term investing easier to maintain.</p>
        <h3>Lump-sum investment guidance</h3>
        <p>For available capital, we discuss the purpose, required liquidity, investment horizon and whether phased deployment may be appropriate.</p>
        <h3>Portfolio review and consolidation</h3>
        <p>Too many schemes can create overlap and make a portfolio difficult to understand. A review can map holdings to goals and identify unnecessary complexity.</p>
        <h3>Goal-based allocation</h3>
        <p>Different goals may need different mixes of equity, debt or other permitted categories. Allocation should reflect the goal and investor \u2014 not a blanket formula.</p>
        <h3>Family and retirement goals</h3>
        <p>Mutual funds may form one part of a broader plan alongside emergency funds, insurance, pensions and other assets.</p>
        <h2>What we will always explain</h2>
        <ul><li>Market risk and the possibility of loss</li><li>Investment horizon and liquidity</li><li>Scheme category and role in the portfolio</li><li>Costs and applicable exit loads</li><li>Tax considerations that require current professional advice</li><li>Why past performance cannot guarantee future results</li></ul>
        <div class="notice"><strong>Mandatory disclosure:</strong> Mutual fund investments are subject to market risks. Read all scheme-related documents carefully. AMFI ARN and EUIN details must be inserted here after verification and before launch.</div>
      </div>
      ${asideCard('Is a portfolio review useful?', 'It may help if you have multiple SIPs, old funds, unclear goals or investments spread across family accounts.', [['SIP & goal calculators', '#calculators'], ['Complete financial planning', 'services.html'], ['Review protection', 'insurance.html'], ['Request a portfolio conversation', 'contact.html']], ['Discuss your goals', 'contact.html'])}
    </div>
  </section>
  ${calculatorSection(['sip', 'goal', 'quiz'], 'sip', 'Mutual fund planning tools', 'Estimate SIP growth, work out the monthly saving needed for a goal, or discover your investor risk profile \u2014 then discuss the numbers with Ramjanm.')}
  ${ctaBand()}`;
}

function insurance() {
  const cards = [
    ['fa-umbrella', 'Term insurance', 'Pure life protection intended to support dependants if the insured person dies during the policy term.', '#life'],
    ['fa-shield-heart', 'Life insurance', 'Guidance across eligible LIC protection, savings, endowment, child and pension-oriented solutions.', '#life'],
    ['fa-house-medical', 'Health & mediclaim', 'Hospitalisation protection for individuals, families and senior parents, subject to underwriting and policy terms.', '#health'],
  ];
  return `${pageHeader('Insurance', 'Protection planning', 'Protect the plan before you pursue the goal.', 'Life, term and health insurance guidance designed around responsibilities \u2014 not fear, pressure or one-size-fits-all cover.')}
  <section class="py-20">
    <div class="mx-auto max-w-7xl px-5">
      <div class="max-w-2xl" data-aos="fade-up">
        ${sectionEyebrow('Insurance should answer a real risk')}
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">What needs protection, for how long, and how.</h2>
      </div>
      <div class="mt-12 grid md:grid-cols-3 gap-6">
        ${cards.map(([icon, t, p, l], i) => `<article data-aos="fade-up" data-aos-delay="${i * 90}" class="group rounded-2xl border border-ink/10 bg-white p-7 shadow-card hover:-translate-y-1 hover:border-teal/40 transition">
          <span class="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-teal/10 text-teal text-xl group-hover:bg-teal group-hover:text-white transition"><i class="fa-solid ${icon}"></i></span>
          <h3 class="mt-5 font-serif text-xl font-semibold">${t}</h3>
          <p class="mt-2 text-ink/65">${p}</p>
          <a href="${l}" class="mt-4 inline-flex items-center gap-2 font-semibold text-teal hover:gap-3 transition-all">Learn more <i class="fa-solid fa-arrow-right text-sm"></i></a>
        </article>`).join('')}
      </div>
    </div>
  </section>
  <section class="bg-cream py-20">
    <div class="mx-auto max-w-7xl px-5 grid lg:grid-cols-[minmax(0,1fr)_330px] gap-12 items-start">
      <div class="rich" data-aos="fade-up">
        <h2 id="life">Life and term protection</h2>
        <p>The right cover begins with responsibilities: dependants, loans, income replacement, children\u2019s goals and the years for which support may be needed.</p>
        <h3>We help you consider</h3>
        <ul><li>Who depends on your income</li><li>Existing life cover and employer benefits</li><li>Outstanding liabilities and major goals</li><li>Appropriate cover duration</li><li>Premium affordability and continuity</li><li>Nomination, disclosure and medical requirements</li></ul>
        <h2 id="health">Health insurance and mediclaim</h2>
        <p>Medical costs can disrupt even a strong financial plan. We help compare the important features \u2014 not only the premium.</p>
        <h3>Features to understand</h3>
        <ul><li>Sum insured and restoration benefits</li><li>Waiting periods and pre-existing disease conditions</li><li>Room-rent restrictions, co-payments and deductibles</li><li>Network hospitals and claim process</li><li>Individual, family-floater and senior-citizen structures</li><li>Exclusions, sub-limits and renewal conditions</li></ul>
        <h2>Policy review and servicing</h2>
        <p>Existing policies should be reviewed before replacing them. We can help organise policy records, check nominations and coordinate eligible service requests with the relevant insurer.</p>
        <div class="notice">Insurance policy issuance, premium, exclusions and claim decisions remain subject to the insurer\u2019s underwriting and policy terms. No claim approval can be guaranteed.</div>
      </div>
      ${asideCard('Already have policies?', 'Bring your current policy schedules to the consultation. A review can identify gaps, duplication or servicing needs.', [['Term cover calculator', '#calculators'], ['Claims assistance', 'claims-support.html'], ['Retirement planning', 'services.html#retirement'], ['Request a protection review', 'contact.html']], ['Review my protection', 'contact.html'])}
    </div>
  </section>
  ${calculatorSection(['hlv'], 'hlv', 'How much life cover do you need?', 'Use the Human Life Value (HLV) calculator to estimate the term cover your family may need \u2014 then review the result in a personal consultation.')}
  ${ctaBand()}`;
}

function claims() {
  const steps = [
    ['fa-circle-info', 'Understand', 'Identify the policy, event, claimant and insurer requirements.'],
    ['fa-folder-open', 'Organise', 'Prepare available forms, identity, policy and supporting documents.'],
    ['fa-comments', 'Coordinate', 'Help communicate with the relevant branch, insurer or service channel.'],
    ['fa-list-check', 'Follow through', 'Track requests and respond to additional documentation needs.'],
  ];
  return `${pageHeader('Claims Support', 'Practical assistance', 'Support when paperwork is the last thing your family needs.', 'We help policyholders and nominees understand the documentation and coordination involved in insurance servicing and claims.')}
  <section class="py-20">
    <div class="mx-auto max-w-7xl px-5">
      <div class="max-w-2xl" data-aos="fade-up">
        ${sectionEyebrow('A calm, organised path')}
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">Claim decisions are the insurer\u2019s. Preparation is ours to help with.</h2>
      </div>
      <div class="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${steps.map(([icon, t, p], i) => `<div data-aos="fade-up" data-aos-delay="${i * 90}" class="relative rounded-2xl bg-white p-7 shadow-card border border-ink/5">
          <span class="absolute -top-4 right-6 font-serif text-5xl font-semibold text-ink/5">0${i + 1}</span>
          <span class="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gold/15 text-gold text-xl"><i class="fa-solid ${icon}"></i></span>
          <h3 class="mt-5 font-serif text-lg font-semibold">${t}</h3>
          <p class="mt-2 text-ink/65 text-sm">${p}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>
  <section class="bg-cream py-20">
    <div class="mx-auto max-w-7xl px-5 grid lg:grid-cols-[minmax(0,1fr)_330px] gap-12 items-start">
      <div class="rich" data-aos="fade-up">
        <h2>Areas where we can assist</h2>
        <ul><li>Life insurance death-claim documentation</li><li>Maturity and survival benefit servicing</li><li>Health-insurance claim process guidance</li><li>Nominee and policy-record checks</li><li>Address, contact and bank-detail service requests</li><li>Premium, revival and policy-status coordination</li></ul>
        <h2>Prepare before a claim</h2>
        <p>Good policy records make difficult moments easier. Families should know where policy documents are stored, who the nominees are, which premiums are due and whom to contact.</p>
        <h3>Keep these records accessible</h3>
        <ul><li>Policy schedule and policy number</li><li>Nominee and family contact details</li><li>Premium receipts and bank details</li><li>Medical records relevant to health claims</li><li>Identity and relationship documents</li></ul>
        <div class="notice">Claims are assessed and approved exclusively by the insurer according to policy terms, disclosures, exclusions and applicable law. Assistance does not guarantee admission or payment of a claim.</div>
      </div>
      <aside class="lg:sticky lg:top-28 h-fit rounded-2xl border border-ink/10 bg-white p-7 shadow-card" data-aos="fade-left">
        <h2 class="font-serif text-xl font-semibold">Need claim assistance?</h2>
        <p class="mt-2 text-ink/65">Call before sending original documents. We will help you identify the appropriate process.</p>
        <div class="mt-5 flex flex-col gap-2 text-sm">
          <a href="tel:${phoneLink}" class="flex items-center gap-3 rounded-xl bg-cream px-4 py-3 text-ink/80 hover:text-teal transition"><i class="fa-solid fa-phone text-teal"></i> ${phoneDisplay}</a>
          <a href="mailto:${email}" class="flex items-center gap-3 rounded-xl bg-cream px-4 py-3 text-ink/80 hover:text-teal transition"><i class="fa-solid fa-envelope text-teal"></i> ${email}</a>
        </div>
        <a href="${waLink}?text=Hello%2C%20I%20need%20help%20with%20an%20insurance%20claim." target="_blank" rel="noopener noreferrer" class="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 py-3 font-semibold text-white hover:opacity-90 transition"><i class="fa-brands fa-whatsapp text-lg"></i> Ask on WhatsApp</a>
      </aside>
    </div>
  </section>
  ${ctaBand()}`;
}

function contact() {
  const options = ['Complete financial review', 'Mutual funds and SIPs', 'Life or term insurance', 'Health insurance / mediclaim', 'Retirement planning', 'Child financial planning', 'Policy service or claim'];
  const inputCls = 'form-input mt-1.5 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 outline-none focus:border-teal focus:ring-2 focus:ring-teal/20 transition';
  return `${pageHeader('Contact', 'Speak with us', 'Begin with your questions. Leave with a clearer next step.', 'Book a personal conversation about protection, investments, retirement, existing policies or a claim.')}
  <section class="py-12 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-5 grid lg:grid-cols-2 gap-8 sm:gap-12 items-start">
      <div data-aos="fade-right">
        <h2 class="font-serif text-2xl sm:text-3xl font-semibold">Personal guidance starts here.</h2>
        <p class="mt-4 text-base sm:text-lg text-ink/70">Appointments are recommended so we can give your questions the time they deserve.</p>
        <div class="mt-8 space-y-4">
          <a href="tel:${phoneLink}" class="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 sm:p-5 shadow-card hover:border-teal/40 transition"><span class="inline-flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-teal/10 text-teal text-lg"><i class="fa-solid fa-phone"></i></span><span class="min-w-0"><span class="block text-sm text-ink/55">Phone</span><strong class="text-ink break-all">${phoneDisplay}</strong></span></a>
          <a href="mailto:${email}" class="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 sm:p-5 shadow-card hover:border-teal/40 transition"><span class="inline-flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-teal/10 text-teal text-lg"><i class="fa-solid fa-envelope"></i></span><span class="min-w-0"><span class="block text-sm text-ink/55">Email</span><strong class="text-ink break-all">${email}</strong></span></a>
          <div class="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-4 sm:p-5 shadow-card"><span class="inline-flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-teal/10 text-teal text-lg"><i class="fa-solid fa-location-dot"></i></span><span class="min-w-0"><span class="block text-sm text-ink/55">Office</span><strong class="text-ink font-medium">${address}</strong></span></div>
          <a href="https://maps.google.com/?q=${encodeURIComponent(address)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 sm:p-5 shadow-card hover:border-teal/40 transition"><span class="inline-flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-teal/10 text-teal text-lg"><i class="fa-solid fa-map-location-dot"></i></span><span><span class="block text-sm text-ink/55">Directions</span><strong class="text-teal">Open in Google Maps &rarr;</strong></span></a>
        </div>
      </div>
      <form class="rounded-[1.6rem] border border-ink/10 bg-white p-5 sm:p-8 shadow-soft" data-enquiry-form data-aos="fade-left" novalidate>
        <h2 class="font-serif text-2xl font-semibold">Request a conversation</h2>
        <p class="mt-2 text-ink/60">Your message will open in WhatsApp for you to review before sending.</p>
        <div class="mt-6 grid sm:grid-cols-2 gap-5">
          <div><label for="name" class="text-sm font-medium text-ink/80">Full name *</label><input id="name" name="name" type="text" autocomplete="name" required aria-required="true" class="${inputCls}"></div>
          <div><label for="phone" class="text-sm font-medium text-ink/80">Phone number *</label><input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required aria-required="true" placeholder="e.g. 9821008139" pattern="[0-9+\\s-]{10,15}" class="${inputCls}"></div>
          <div class="sm:col-span-2"><label for="interest" class="text-sm font-medium text-ink/80">What would you like help with? *</label><select id="interest" name="interest" required aria-required="true" class="${inputCls}"><option value="">Select a topic</option>${options.map((o) => `<option value="${o}">${o}</option>`).join('')}</select></div>
          <div class="sm:col-span-2"><label for="message" class="text-sm font-medium text-ink/80">Anything useful to know?</label><textarea id="message" name="message" rows="4" placeholder="Tell us briefly about your question or goal." class="${inputCls}"></textarea></div>
          <label class="sm:col-span-2 flex items-start gap-3 text-sm text-ink/65"><input type="checkbox" name="consent" value="yes" required aria-required="true" class="mt-1 h-5 w-5 accent-teal"><span>I agree that Ramjanm Investment &amp; Consultancy may contact me regarding this enquiry. I understand that my message will be sent through WhatsApp.</span></label>
          <div class="sm:col-span-2">
            <button type="submit" class="inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 font-semibold text-white hover:bg-tealdark transition"><i class="fa-brands fa-whatsapp text-lg"></i> Continue to WhatsApp</button>
            <p class="mt-3 text-sm text-teal" role="status" aria-live="polite" data-form-status></p>
            <p class="mt-2 text-xs text-ink/50">Prefer to call directly? <a href="tel:${phoneLink}" class="font-semibold text-teal hover:underline">${phoneDisplay}</a></p>
          </div>
        </div>
      </form>
    </div>
  </section>`;
}

function legalPage(crumb, eyebrow, title, intro, body) {
  return `${pageHeader(crumb, eyebrow, title, intro)}
  <section class="py-20">
    <div class="mx-auto max-w-3xl px-5 rich" data-aos="fade-up">${body}</div>
  </section>`;
}

function privacy() {
  return legalPage('Privacy', 'Privacy notice', 'How we handle your information', 'How Ramjanm Investment &amp; Consultancy handles information provided through this website.',
    `<div class="notice">This policy must be reviewed with the business\u2019s final data-handling process and legal adviser before launch.</div>
    <h2>Information we may collect</h2><p>When you contact us, we may receive your name, phone number, email address, area of interest and the information you choose to include in your message. Do not submit policy numbers, medical records, identity documents, bank information or other sensitive information through the general enquiry form.</p>
    <h2>How information is used</h2><p>Information is used to respond to your enquiry, arrange a consultation and provide requested service. It is not sold. Information may be shared with an insurer, mutual fund platform or another service provider only when required for a service you request and with appropriate authority.</p>
    <h2>WhatsApp and external services</h2><p>The enquiry form opens WhatsApp and allows you to review the message before sending. WhatsApp and map links are governed by their respective privacy practices.</p>
    <h2>Retention and security</h2><p>Information should be retained only for legitimate service, regulatory and record-keeping needs, with reasonable administrative and technical safeguards.</p>
    <h2>Your choices</h2><p>You may contact us to request correction of contact information or ask about the information held in connection with your enquiry, subject to applicable legal and record-keeping requirements.</p>
    <h2>Contact</h2><p>Email <a class="text-link" href="mailto:${email}">${email}</a> for privacy questions.</p>`);
}

function terms() {
  return legalPage('Terms & disclosures', 'Important disclosures', 'Important terms and disclosures', 'Please understand the scope and limitations of information presented on this website.',
    `<h2>General information</h2><p>This website provides general information about financial planning, insurance and mutual fund distribution services. It is not a substitute for personal legal, tax or accounting advice.</p>
    <h2>No guarantee</h2><p>No investment return, policy benefit, claim outcome or tax result is guaranteed unless explicitly stated in an official product document by the responsible institution. Past performance does not guarantee future results.</p>
    <h2>Mutual funds</h2><p>Mutual fund investments are subject to market risks. Read all scheme-related documents carefully. Recommendations or distribution services must be provided only under valid applicable registrations.</p>
    <h2>Insurance</h2><p>Insurance is the subject matter of solicitation. Eligibility, premium, coverage, waiting periods, exclusions, underwriting and claims are governed by the relevant insurer and policy documents.</p>
    <h2>Product information</h2><p>Product features and regulations change. Visitors should refer to current official insurer, AMC, AMFI, SEBI and IRDAI sources. No outdated or withdrawn product should be offered through this website.</p>
    <h2>Registrations</h2><p>LIC Agent Code, AMFI ARN/EUIN and any other applicable registration information must be verified and displayed before the website is published. The title &ldquo;financial adviser&rdquo; must only be used in a way permitted by the registrations actually held.</p>
    <h2>External links</h2><p>External websites are provided for convenience. Ramjanm Investment &amp; Consultancy is not responsible for their availability or content.</p>`);
}

function notFound() {
  return `<section class="relative overflow-hidden bg-ink text-white">
    <div class="absolute inset-0 hero-grid-bg opacity-50"></div>
    <div class="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-teal/30 blur-3xl"></div>
    <div class="relative mx-auto max-w-3xl px-5 py-28 text-center">
      <p class="font-serif text-7xl font-semibold text-gold" data-aos="zoom-in">404</p>
      <h1 class="mt-4 font-serif text-3xl sm:text-4xl font-semibold" data-aos="fade-up">This page could not be found.</h1>
      <p class="mt-4 text-lg text-white/70" data-aos="fade-up" data-aos-delay="100">The page may have moved. Use the navigation or return home.</p>
      <a href="index.html" class="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-ink hover:-translate-y-0.5 transition" data-aos="fade-up" data-aos-delay="150"><i class="fa-solid fa-house"></i> Return home</a>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ */
/* Calculators hub                                                     */
/* ------------------------------------------------------------------ */

function slider(id, label, min, max, step, value, format) {
  return `<div>
    <div class="flex items-center justify-between gap-3">
      <label for="${id}" class="text-sm font-medium text-ink/75">${label}</label>
      <span data-out="${id}" class="text-sm font-semibold text-teal"></span>
    </div>
    <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}" data-format="${format}" class="mt-3 w-full">
  </div>`;
}

function resultStat(outId, label, accent) {
  return `<div class="flex items-center justify-between border-b border-ink/10 py-2.5 last:border-0">
    <span class="text-sm text-ink/60">${label}</span>
    <span data-out="${outId}" class="font-semibold ${accent ? 'text-teal text-lg' : 'text-ink'}"></span>
  </div>`;
}

function donutResult(panel, headline, donutLegend, stats) {
  return `<div class="rounded-2xl bg-cream p-6 lg:p-7 shadow-card">
    <p class="text-sm font-semibold uppercase tracking-[.18em] text-teal">${headline}</p>
    <div class="mt-5 flex flex-col sm:flex-row items-center gap-7">
      <div class="calc-donut" data-out="${panel}-donut"></div>
      <div class="flex-1 w-full">${stats}</div>
    </div>
    <div class="mt-4 flex flex-wrap gap-4 text-xs text-ink/60">${donutLegend}</div>
  </div>`;
}

const legendDot = (color, label) => `<span class="flex items-center gap-2"><span class="h-3 w-3 rounded-full" style="background:${color}"></span>${label}</span>`;
function waButton(tool, text) {
  return `<a href="https://wa.me/919821008139" target="_blank" rel="noopener noreferrer" data-wa="${tool}" class="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 py-3.5 font-semibold text-white hover:opacity-90 transition"><i class="fa-brands fa-whatsapp text-lg"></i> ${text}</a>`;
}

const calcDisclaimer = `<p class="mt-4 text-xs text-ink/50 leading-relaxed"><i class="fa-solid fa-circle-info text-gold"></i> Illustrative estimate only, based on the assumptions shown. It is not a guarantee of returns, cover or outcomes, and is not investment, tax or insurance advice. Mutual funds are subject to market risks; insurance is the subject matter of solicitation. Please confirm specifics in a personal consultation.</p>`;

const CALC_TOOLS = [
  ['sip', 'SIP Calculator', 'fa-coins'],
  ['goal', 'Goal / Crorepati SIP', 'fa-bullseye'],
  ['hlv', 'Term Cover (HLV)', 'fa-shield-heart'],
  ['retire', 'Retirement', 'fa-umbrella-beach'],
  ['child', 'Child Education', 'fa-graduation-cap'],
  ['quiz', 'Risk Profiler', 'fa-clipboard-question'],
];

function calcTabBar(toolIds, activeId) {
  const items = CALC_TOOLS.filter(([id]) => toolIds.includes(id));
  return `<div class="mt-8 sm:mt-10 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto tool-tabs-scroll" data-aos="fade-up">
    <div class="flex gap-2.5 justify-start sm:justify-center min-w-max sm:min-w-0 sm:flex-wrap pb-1">
    ${items.map(([id, label, icon]) => `<button type="button" data-tool-tab="${id}" class="tool-tab inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 sm:px-5 py-2.5 text-sm font-semibold text-ink/75 hover:border-teal transition ${id === activeId ? 'is-active' : ''}"><i class="fa-solid ${icon}"></i> ${label}</button>`).join('')}
    </div>
  </div>`;
}

function calcPanel(id, hidden, inner) {
  return `<div data-tool-panel="${id}" class="${hidden ? 'hidden ' : ''}mx-auto mt-10 max-w-5xl rounded-[1.8rem] border border-ink/10 bg-white p-6 lg:p-9 shadow-soft">${inner}</div>`;
}

const calcPanelHead = (icon, title, sub) => `<div class="flex items-start gap-4">
  <span class="inline-flex h-14 w-14 flex-none items-center justify-center rounded-xl bg-teal/10 text-teal text-xl"><i class="fa-solid ${icon}"></i></span>
  <div><h2 class="font-serif text-2xl font-semibold">${title}</h2><p class="mt-1 text-ink/60">${sub}</p></div>
</div>`;

function buildSipPanel(hidden = false) {
  return calcPanel('sip', hidden, `${calcPanelHead('fa-coins', 'SIP Calculator', 'See how a monthly mutual fund SIP can grow over time.')}
    <div class="mt-7 grid lg:grid-cols-2 gap-8 items-start">
      <div class="space-y-6">
        ${slider('sip-amount', 'Monthly investment', 500, 200000, 500, 10000, 'money')}
        ${slider('sip-return', 'Expected return (p.a.)', 1, 20, 0.5, 12, 'percent')}
        ${slider('sip-years', 'Time period', 1, 40, 1, 15, 'years')}
        ${calcDisclaimer}
      </div>
      <div>
        ${donutResult('sip', 'Projected value', `${legendDot(BRAND.navy, 'Invested')} ${legendDot(BRAND.gold, 'Est. gains')}`,
          `${resultStat('sip-maturity', 'Maturity value', true)}${resultStat('sip-invested', 'Total invested')}${resultStat('sip-gains', 'Estimated gains')}`)}
        ${waButton('sip', 'Send my SIP plan to Ramjanm')}
      </div>
    </div>`);
}

function buildGoalPanel(hidden = true) {
  return calcPanel('goal', hidden, `${calcPanelHead('fa-bullseye', 'Goal / Crorepati SIP', 'Find the monthly SIP needed to reach a target amount.')}
    <div class="mt-7 grid lg:grid-cols-2 gap-8 items-start">
      <div class="space-y-6">
        ${slider('goal-target', 'Target amount', 100000, 100000000, 100000, 10000000, 'money')}
        ${slider('goal-return', 'Expected return (p.a.)', 1, 20, 0.5, 12, 'percent')}
        ${slider('goal-years', 'Time to reach goal', 1, 40, 1, 20, 'years')}
        ${calcDisclaimer}
      </div>
      <div>
        ${donutResult('goal', 'To reach your goal', `${legendDot(BRAND.navy, 'You invest')} ${legendDot(BRAND.gold, 'Est. gains')}`,
          `${resultStat('goal-sip', 'Monthly SIP needed', true)}${resultStat('goal-invested', 'Total you invest')}${resultStat('goal-gains', 'Estimated gains')}`)}
        ${waButton('goal', 'Plan this goal with Ramjanm')}
      </div>
    </div>`);
}

function buildHlvPanel(hidden = true) {
  return calcPanel('hlv', hidden, `${calcPanelHead('fa-shield-heart', 'Term Cover Calculator (HLV)', 'Estimate the life cover your family may need to replace your income.')}
    <div class="mt-7 grid lg:grid-cols-2 gap-8 items-start">
      <div class="space-y-6">
        ${slider('hlv-income', 'Your annual income', 100000, 50000000, 50000, 1200000, 'money')}
        ${slider('hlv-age', 'Current age', 18, 60, 1, 32, 'age')}
        ${slider('hlv-retire', 'Planned retirement age', 40, 70, 1, 60, 'age')}
        ${slider('hlv-cover', 'Existing life cover', 0, 50000000, 100000, 0, 'money')}
        ${slider('hlv-loans', 'Outstanding loans', 0, 50000000, 100000, 0, 'money')}
        ${calcDisclaimer}
      </div>
      <div>
        <div class="rounded-2xl bg-cream p-6 lg:p-7 shadow-card">
          <p class="text-sm font-semibold uppercase tracking-[.18em] text-teal">Suggested additional cover</p>
          <p data-out="hlv-gap" class="mt-3 font-serif text-4xl font-semibold text-ink"></p>
          <div class="mt-4">
            ${resultStat('hlv-hlv', 'Income replacement value')}
            ${resultStat('hlv-loans-out', 'Add: outstanding loans')}
            ${resultStat('hlv-cover-out', 'Less: existing cover')}
          </div>
          <p class="mt-4 text-xs text-ink/50">Assumes ~8% investment return and ~6% inflation over your remaining working years (income-replacement method).</p>
        </div>
        ${calcDisclaimer}
        ${waButton('hlv', 'Discuss my cover with Ramjanm')}
      </div>
    </div>`);
}

function buildRetirePanel(hidden = true) {
  return calcPanel('retire', hidden, `${calcPanelHead('fa-umbrella-beach', 'Retirement Calculator', 'Estimate the corpus and monthly investing needed for retirement.')}
    <div class="mt-7 grid lg:grid-cols-2 gap-8 items-start">
      <div class="space-y-6">
        ${slider('retire-age', 'Current age', 20, 60, 1, 35, 'age')}
        ${slider('retire-retage', 'Retirement age', 40, 70, 1, 60, 'age')}
        ${slider('retire-expense', 'Current monthly expenses', 5000, 500000, 1000, 40000, 'money')}
        ${slider('retire-life', 'Life expectancy', 65, 100, 1, 85, 'age')}
        ${calcDisclaimer}
      </div>
      <div>
        <div class="rounded-2xl bg-cream p-6 lg:p-7 shadow-card">
          <p class="text-sm font-semibold uppercase tracking-[.18em] text-teal">Your retirement plan</p>
          <p data-out="retire-corpus" class="mt-3 font-serif text-4xl font-semibold text-ink"></p>
          <p class="text-sm text-ink/55">estimated corpus needed at retirement</p>
          <div class="mt-4">
            ${resultStat('retire-sip', 'Monthly investment needed', true)}
            ${resultStat('retire-future-expense', 'Monthly expense at retirement')}
          </div>
          <p class="mt-4 text-xs text-ink/50">Assumes 6% inflation, ~11% pre-retirement and ~7% post-retirement returns.</p>
        </div>
        ${waButton('retire', 'Build my retirement plan')}
      </div>
    </div>`);
}

function buildChildPanel(hidden = true) {
  return calcPanel('child', hidden, `${calcPanelHead('fa-graduation-cap', 'Child Education Calculator', 'Plan for a future education goal with a monthly SIP.')}
    <div class="mt-7 grid lg:grid-cols-2 gap-8 items-start">
      <div class="space-y-6">
        ${slider('child-age', 'Child\u2019s current age', 0, 17, 1, 3, 'age')}
        ${slider('child-need', 'Age when funds are needed', 15, 25, 1, 18, 'age')}
        ${slider('child-cost', 'Cost in today\u2019s value', 100000, 20000000, 50000, 2500000, 'money')}
        ${calcDisclaimer}
      </div>
      <div>
        <div class="rounded-2xl bg-cream p-6 lg:p-7 shadow-card">
          <p class="text-sm font-semibold uppercase tracking-[.18em] text-teal">To fund this goal</p>
          <p data-out="child-sip" class="mt-3 font-serif text-4xl font-semibold text-ink"></p>
          <p class="text-sm text-ink/55">suggested monthly SIP</p>
          <div class="mt-4">
            ${resultStat('child-future', 'Future cost of education')}
            ${resultStat('child-years', 'Years to invest')}
          </div>
          <p class="mt-4 text-xs text-ink/50">Assumes ~8% education inflation and ~11% expected investment return.</p>
        </div>
        ${waButton('child', 'Plan my child\u2019s future')}
      </div>
    </div>`);
}

function buildQuizPanel(hidden = true) {
  const quizQuestions = [
    ['When your investment drops 20% in a few months, you:', [['Sell to avoid further loss', 1], ['Wait and watch nervously', 2], ['Invest more while prices are low', 3]]],
    ['How long before you need this money?', [['Less than 3 years', 1], ['3 to 7 years', 2], ['More than 7 years', 3]]],
    ['Which statement fits you best?', [['Protecting my capital matters most', 1], ['I want a balance of safety and growth', 2], ['I want maximum growth and accept ups and downs', 3]]],
    ['Your experience with market investments is:', [['New / very little', 1], ['Some experience', 2], ['Experienced and comfortable', 3]]],
    ['A bonus of \u20B95 lakh arrives. You would:', [['Keep it in FD / savings', 1], ['Split between safe and market options', 2], ['Invest most in equity for growth', 3]]],
  ];
  return calcPanel('quiz', hidden, `${calcPanelHead('fa-clipboard-question', 'Investor Risk Profiler', 'Answer 5 quick questions to discover your investor style.')}
    <form class="mt-7 space-y-7" data-quiz>
      ${quizQuestions.map(([q, opts], qi) => `<fieldset data-quiz-q="${qi}">
        <legend class="font-semibold text-ink">${qi + 1}. ${q}</legend>
        <div class="mt-3 grid sm:grid-cols-3 gap-3">
          ${opts.map(([label, score]) => `<button type="button" class="quiz-option flex items-center gap-3 rounded-xl border border-ink/15 bg-white px-4 py-3 text-left text-sm text-ink/75 hover:border-teal transition" data-score="${score}"><span class="quiz-dot h-4 w-4 flex-none rounded-full border-2 border-ink/25"></span><span>${label}</span></button>`).join('')}
        </div>
      </fieldset>`).join('')}
      <button type="button" data-quiz-submit class="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 font-semibold text-white hover:bg-tealdark transition"><i class="fa-solid fa-wand-magic-sparkles"></i> See my investor profile</button>
    </form>
    <div data-quiz-result class="hidden mt-7 rounded-2xl bg-cream p-7 shadow-card">
      <p class="text-sm font-semibold uppercase tracking-[.18em] text-teal">Your investor profile</p>
      <p data-out="quiz-type" class="mt-2 font-serif text-3xl font-semibold text-ink"></p>
      <p data-out="quiz-desc" class="mt-2 text-ink/70"></p>
      <p data-out="quiz-mix" class="mt-4 font-medium text-ink"></p>
      ${calcDisclaimer}
      ${waButton('quiz', 'Get advice for my profile')}
    </div>`);
}

const CALC_BUILDERS = {
  sip: buildSipPanel,
  goal: buildGoalPanel,
  hlv: buildHlvPanel,
  retire: buildRetirePanel,
  child: buildChildPanel,
  quiz: buildQuizPanel,
};

function calculatorPanels(toolIds, activeId) {
  const useTabs = toolIds.length > 1;
  return toolIds.map((id) => CALC_BUILDERS[id](useTabs && id !== activeId)).join('');
}

function calculatorSection(toolIds, activeId, title, intro) {
  const useTabs = toolIds.length > 1;
  return `<section class="py-16 lg:py-20 bg-mist/40" id="calculators">
    <div class="mx-auto max-w-6xl px-5">
      <div class="max-w-2xl mx-auto text-center" data-aos="fade-up">
        ${sectionEyebrow('Try the calculator')}
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold">${title}</h2>
        <p class="mt-3 text-ink/65">${intro}</p>
      </div>
      ${useTabs ? calcTabBar(toolIds, activeId) : ''}
      ${calculatorPanels(toolIds, activeId)}
    </div>
  </section>`;
}

function calculators() {
  const toolIds = CALC_TOOLS.map(([id]) => id);
  const tabBar = calcTabBar(toolIds, 'sip');

  return `${pageHeader('Calculators', 'Plan with confidence', 'Free financial calculators &amp; planning tools.', 'Estimate your SIP growth, goal, retirement corpus, child\u2019s education and ideal term cover \u2014 then talk it through with Ramjanm. All calculations happen privately in your browser.')}
  <section class="py-16 lg:py-20 bg-mist/40">
    <div class="mx-auto max-w-6xl px-5">
      ${tabBar}
      ${calculatorPanels(toolIds, 'sip')}
    </div>
  </section>
  ${ctaBand()}`;
}

const contentByKey = { home, about, services, 'mutual-funds': mutualFunds, insurance, claims, calculators, contact, privacy, terms, '404': notFound };

for (const [file, key] of pages) {
  writeFileSync(resolve(root, file), shell(key, contentByKey[key]()), 'utf8');
}

writeFileSync(resolve(root, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, 'utf8');

const sitemapUrls = pages
  .filter(([, key]) => key !== '404')
  .map(([file, key]) => `  <url>\n    <loc>${SITE_URL}/${file}</loc>\n    <changefreq>${key === 'home' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${key === 'home' ? '1.0' : key === 'contact' || key === 'calculators' ? '0.9' : '0.8'}</priority>\n  </url>`)
  .join('\n');
writeFileSync(resolve(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`, 'utf8');
writeFileSync(resolve(root, 'README.md'), `# Ramjanm Investment & Consultancy\n\nA static website built with a small Node generator. Pages use Tailwind CSS, Font Awesome, Swiper and AOS via CDN, so there is no CSS/JS build step. Host this folder directly on your web server or XAMPP.\n\n## Build\n\nRun \`npm run build\` after editing \`scripts/build.mjs\`. Generated HTML files are written to the project root. Interactions live in \`assets/app.js\`.\n\n## Required before launch\n\n- Insert and verify LIC Agent Code and applicable IRDAI details.\n- Insert and verify AMFI ARN/EUIN if mutual fund distribution is offered.\n- Confirm whether any SEBI Investment Adviser registration is held before using regulated titles.\n- Confirm the exact years and dates of MDRT and Chairman’s Club recognition.\n- Replace the placeholder homepage testimonials and the "1000+ families" statistic with verified content (obtain consent before publishing testimonials).\n- Have insurance and mutual-fund product copy reviewed for current compliance.\n- Confirm that ${phoneDisplay} is the correct WhatsApp number.\n- Review privacy, retention and grievance procedures with the business.\n`, 'utf8');

console.log(`Built ${pages.length} pages.`);
