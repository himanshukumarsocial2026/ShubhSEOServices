export interface Service {
  slug: string; name: string; summary: string; intro: string;
  points: string[]; faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: 'on-page-seo', name: 'On-page SEO',
    summary: 'Titles, content and structure that tell Google exactly what each page is about.',
    intro: 'On-page SEO is everything you control on the page itself. We make each page clear to search engines and persuasive to the person reading it.',
    points: ['Keyword research matched to what your customers actually search', 'Title tags, meta descriptions and heading structure', 'Content improvements and internal linking', 'Image optimisation and schema markup'],
    faqs: [{ q: 'How long does on-page SEO take to show results?', a: 'Most sites see early movement in 6 to 12 weeks, depending on competition and how much needs fixing.' }],
  },
  {
    slug: 'off-page-seo', name: 'Off-page SEO and link building',
    summary: 'Quality links and mentions that build your site’s authority.',
    intro: 'Search engines trust sites that other good sites point to. We earn those links with relevant, white-hat outreach, not bulk directories.',
    points: ['Backlink audit and competitor gap analysis', 'Relevant guest posts and digital PR', 'Business listings and citations', 'Toxic link clean-up'],
    faqs: [{ q: 'Do you buy links?', a: 'No. Paid link schemes put your rankings at risk. We focus on links that hold up over time.' }],
  },
  {
    slug: 'technical-seo', name: 'Technical SEO',
    summary: 'A fast, crawlable site that search engines can read without friction.',
    intro: 'If Google cannot crawl or render your pages properly, great content will not rank. We fix the foundations.',
    points: ['Site speed and Core Web Vitals', 'Crawl and indexing issues, sitemaps, robots.txt', 'Mobile usability and structured data', 'Redirects, canonicals and duplicate content'],
    faqs: [{ q: 'Will you need access to my website code?', a: 'For fixes, yes. We can also give your developer a prioritised checklist to implement.' }],
  },
  {
    slug: 'local-seo', name: 'Local SEO',
    summary: 'Get found by nearby customers on Google Search and Maps.',
    intro: 'If you serve customers in a specific area, local SEO puts your business in front of people ready to visit or call.',
    points: ['Google Business Profile setup and optimisation', 'Local citations and consistent business details', 'Review strategy and reputation management', 'Location pages for each area you serve'],
    faqs: [{ q: 'Do I need a physical shop for local SEO?', a: 'Not always. Service-area businesses can rank locally too, with the right profile setup.' }],
  },
  {
    slug: 'ecommerce-seo', name: 'Ecommerce SEO',
    summary: 'Category and product pages that rank and sell.',
    intro: 'Online stores have hundreds of pages competing for attention. We make sure the right ones rank for buying searches.',
    points: ['Category and product page optimisation', 'Product schema for rich results', 'Faceted navigation and duplicate-content control', 'Content that supports buying decisions'],
    faqs: [{ q: 'Which platforms do you work with?', a: 'Shopify, WooCommerce, Magento and custom-built stores.' }],
  },
];
