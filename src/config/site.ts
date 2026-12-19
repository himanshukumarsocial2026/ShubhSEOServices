// Edit everything about the business here. Pages read from this file.
export const site = {
  name: 'Shubh SEO Services',
  tagline: 'Search Engine Optimization',
  description:
    'Shubh SEO Services helps businesses rank higher on Google, get found in AI search, and turn visitors into enquiries.',
  phone: '[PHONE]',            // e.g. '+91 98765 43210'
  whatsapp: '91XXXXXXXXXX',    // digits only, with country code
  email: '[EMAIL]',
  address: '[CITY, STATE, INDIA]',
  hours: '[Mon to Sat, 10 am to 7 pm IST]',
  gaId: '',                    // e.g. 'G-XXXXXXXXXX'. Leave empty to disable analytics.
  social: {
    linkedin: '', instagram: '', facebook: '', youtube: '',
  } as Record<string, string>,
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/services/', label: 'Services' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact/', label: 'Contact' },
];
