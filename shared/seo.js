export const SITE_URL = 'https://mondevisa.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/mondevisa-logo.png`;
import { getCountryEditorial } from './countrySeoContent.js';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'MondeVisa',
  url: `${SITE_URL}/`,
  logo: DEFAULT_OG_IMAGE,
  email: 'info@mondevisa.com',
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'MondeVisa',
  url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#organization` },
};

function staticWebPageSchema(title, description, path) {
  const url = absoluteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    name: title,
    description,
    url,
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };
}

const homeTitle = 'Visa Guidance & Application Support | MondeVisa';
const homeDescription = 'Explore visa destinations and get personal guidance for travel, study, work, and other visa journeys with MondeVisa.';
const homeStructuredData = [organizationSchema, websiteSchema, staticWebPageSchema(homeTitle, homeDescription, '/')];

const fixedPages = {
  '/': {
    title: homeTitle,
    description: homeDescription,
    path: '/',
    structuredData: homeStructuredData,
  },
  '/countries': {
    title: 'Visa Destinations & Country Guides | MondeVisa',
    description: 'Explore destinations around the world and learn about places, travel plans, and visa guidance with MondeVisa.',
    path: '/countries',
    structuredData: [staticWebPageSchema('Visa Destinations & Country Guides | MondeVisa', 'Explore destinations around the world and learn about places, travel plans, and visa guidance with MondeVisa.', '/countries')],
  },
  '/privacy-policy': {
    title: 'Privacy Policy | MondeVisa',
    description: 'Read how MondeVisa collects, uses, stores, and protects account and visa enquiry information.',
    path: '/privacy-policy',
    structuredData: [staticWebPageSchema('Privacy Policy | MondeVisa', 'Read how MondeVisa collects, uses, stores, and protects account and visa enquiry information.', '/privacy-policy')],
  },
  '/terms': {
    title: 'Terms & Conditions | MondeVisa',
    description: 'Review the terms for using MondeVisa visa guidance, destination information, accounts, and enquiry services.',
    path: '/terms',
    structuredData: [staticWebPageSchema('Terms & Conditions | MondeVisa', 'Review the terms for using MondeVisa visa guidance, destination information, accounts, and enquiry services.', '/terms')],
  },
  '/login': {
    title: 'Log In | MondeVisa',
    description: 'Log in to your MondeVisa account to review your visa enquiry and account details.',
    path: '/login',
    noindex: true,
  },
  '/signup': {
    title: 'Create an Account | MondeVisa',
    description: 'Create a MondeVisa account to start and manage a visa enquiry.',
    path: '/signup',
    noindex: true,
  },
  '/dashboard': {
    title: 'Your Account | MondeVisa',
    description: 'Private MondeVisa account area.',
    path: '/dashboard',
    noindex: true,
  },
  '/admin': {
    title: 'Admin Portal | MondeVisa',
    description: 'Private MondeVisa administration area.',
    path: '/admin',
    noindex: true,
  },
};

export function absoluteUrl(path) {
  return new URL(path || '/', `${SITE_URL}/`).toString();
}

export function getStaticSeo(pathname) {
  return fixedPages[pathname] || {
    title: 'Page Not Found | MondeVisa',
    description: 'The requested MondeVisa page could not be found.',
    path: pathname || '/',
    noindex: true,
  };
}

export function getCountrySeo(country, canonicalPath) {
  const name = country.countryName || 'Destination';
  const editorial = getCountryEditorial(country);
  const description = editorial?.description || `Explore travel highlights in ${name} and check current entry information through the relevant official immigration authority.`;
  const path = canonicalPath || `/countries/${encodeURIComponent(country._id || country.countryCode)}`;
  const url = absoluteUrl(path);
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      name: `${name} travel and visa guidance | MondeVisa`,
      description,
      url,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@type': 'Country', name },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Destinations', item: absoluteUrl('/countries') },
        { '@type': 'ListItem', position: 3, name, item: url },
      ],
    },
  ];

  return {
    title: `${editorial?.title || `${name} travel and visa guidance`} | MondeVisa`,
    description,
    path,
    structuredData,
  };
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

export function renderSeoTags(seo) {
  const url = absoluteUrl(seo.path);
  const robots = seo.noindex ? 'noindex, nofollow' : 'index, follow';
  const structured = seo.structuredData
    ? `<script id="seo-structured-data" type="application/ld+json">${JSON.stringify(seo.structuredData).replace(/</g, () => '\\u003c')}</script>`
    : '';

  return [
    `<title id="seo-title">${escapeHtml(seo.title)}</title>`,
    `<meta id="seo-description" name="description" content="${escapeHtml(seo.description)}"/>`,
    `<meta id="seo-robots" name="robots" content="${robots}"/>`,
    `<link id="seo-canonical" rel="canonical" href="${escapeHtml(url)}"/>`,
    '<meta id="seo-og-type" property="og:type" content="website"/>',
    `<meta id="seo-og-site-name" property="og:site_name" content="MondeVisa"/>`,
    `<meta id="seo-og-title" property="og:title" content="${escapeHtml(seo.title)}"/>`,
    `<meta id="seo-og-description" property="og:description" content="${escapeHtml(seo.description)}"/>`,
    `<meta id="seo-og-url" property="og:url" content="${escapeHtml(url)}"/>`,
    `<meta id="seo-og-image" property="og:image" content="${DEFAULT_OG_IMAGE}"/>`,
    '<meta id="seo-twitter-card" name="twitter:card" content="summary_large_image"/>',
    `<meta id="seo-twitter-title" name="twitter:title" content="${escapeHtml(seo.title)}"/>`,
    `<meta id="seo-twitter-description" name="twitter:description" content="${escapeHtml(seo.description)}"/>`,
    `<meta id="seo-twitter-image" name="twitter:image" content="${DEFAULT_OG_IMAGE}"/>`,
    structured,
  ].filter(Boolean).join('\n');
}

export const PUBLIC_STATIC_PATHS = ['/', '/countries', '/privacy-policy', '/terms'];
