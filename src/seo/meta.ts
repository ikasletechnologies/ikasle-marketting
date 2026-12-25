/**
 * Per-route title, description and social-card data (IKAS-501).
 *
 * Pure data + functions with explicit .ts imports so it runs both in the app and
 * in Node build scripts. Kept free of blog content so the app shell stays small;
 * blog-post meta lives in ./pages.ts.
 */
import { NOT_FOUND_SECTION, PRIVATE_SECTIONS, ROUTES } from '../routes.ts';
import type { Job } from '../content/careers/jobs.ts';

export const SITE_NAME = 'IKASLĒ Marketing';
export const DEFAULT_OG_IMAGE = '/hero-sculpture.png';
/** Lets search engines show large images and full snippets. */
export const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export interface PageMeta {
  /** Short page name for breadcrumbs, when the title is longer. */
  name?: string;
  title: string;
  description: string;
  /** Canonical path, e.g. /services/seo-search-growth. */
  path: string;
  image: string;
  type: 'website' | 'article';
  noindex: boolean;
  publishedAt?: string;
  /** Blog category and tags, for article:* tags and BlogPosting data. */
  category?: string;
  tags?: string[];
  /** Set only for open job openings: adds JobPosting structured data. */
  job?: Job;
}

const PAGE_DESCRIPTIONS: Record<string, string> = {
  Home: 'Digital marketing agency in Coimbatore for Google Ads, social media, SEO and branding. IKASLĒ Marketing plans campaigns around real enquiries for your business.',
  About: 'Meet IKASLĒ Marketing, a Coimbatore marketing agency that combines strategy, creative work and digital marketing to help businesses grow.',
  Services: 'Marketing services from a Coimbatore agency: digital marketing, social media, SEO and branding. Choose one service or combine them in a single plan.',
  Clients: 'See the brands IKASLĒ Marketing works with, from catering and construction to events, gifting and agriculture, in Coimbatore and beyond.',
  Blogs: 'Practical guides to digital marketing, social media, SEO, Google Ads tracking and student admissions, written by the IKASLĒ Marketing team in Coimbatore.',
  Contact: 'Contact IKASLĒ Marketing in Peelamedu, Coimbatore. Call +91 78451 32962, message us on WhatsApp or send an enquiry about your marketing goals.',
  Careers: 'Marketing and design jobs in Coimbatore at IKASLĒ Marketing. Browse open roles in design, video, social media and performance marketing, and apply online.',
  'Privacy Policy': 'Read how IKASLĒ Marketing collects, uses, stores and protects the information you share through our website, forms and marketing services.',
  'Terms & Conditions': 'Read the terms that apply when you use the IKASLĒ Marketing website or work with us on digital marketing, social media, SEO and branding.',
  'Cookie Policy': 'Learn how IKASLĒ Marketing uses cookies and similar technologies on this website, what they do and how you can control them in your browser.',
  FAQ: 'Answers to common questions about IKASLĒ Marketing: our services, how to get started, how long results take and what our process looks like.',
  Sitemap: 'Browse every page on the IKASLĒ Marketing website, including digital marketing, social media, SEO and branding services, and our blog articles.',
  'Digital Marketing': 'Digital marketing services in Coimbatore: strategy, Google Ads, Meta Ads, content, email, landing pages and analytics, planned together to bring enquiries.',
  'Social Media Marketing': 'Social media marketing in Coimbatore: strategy, monthly content, posts, reels, community management and paid ads for Instagram, Facebook and LinkedIn.',
  'SEO & Search Growth': 'SEO services in Coimbatore: audits, keyword research, technical and on-page SEO, local SEO, Google Business Profile, content planning and clear reporting.',
  'Brand Growth & Creative': 'Branding services in Coimbatore: brand strategy, messaging, logo design, visual identity, guidelines, website design and launch support for your business.',
  'Digital Marketing Strategy': 'Digital marketing strategy services: marketing audit, audience and competitor research, channel plan, budget and KPIs in one practical roadmap.',
  'Audience & Competitor Research': 'Audience research and competitor analysis that reveal who your customers are, how they search and where your brand can stand out.',
  'Google Search Ads': 'Google Ads management built on high-intent keywords, strong ad copy and focused landing pages, so your budget turns into enquiries.',
  'Display & YouTube Advertising': 'Display banner and YouTube video ad campaigns that build awareness, reach new audiences and bring interested visitors back.',
  'Meta Advertising': 'Facebook and Instagram ads with precise targeting, scroll-stopping creative and full-funnel campaigns built to generate leads and sales.',
  'Content Marketing': 'Content marketing services: blogs, guides and case studies that attract the right audience, rank in search and build trust.',
  'Email Marketing': 'Email marketing services: newsletters, automated journeys and targeted campaigns that nurture leads and drive repeat business.',
  'Lead Generation & Nurturing': 'Lead generation campaigns with lead scoring, CRM integration and automated nurturing that turn enquiries into customers.',
  'Landing Pages & CRO': 'High-converting landing pages and conversion rate optimisation that remove friction and get more enquiries from your traffic.',
  'Analytics & Conversion Tracking': 'GA4, Google Tag Manager and conversion tracking set up properly, with dashboards that show which channels drive results.',
  'Social Media Strategy': 'Social media strategy services that define your goals, audience, platforms, content pillars and voice, so every post has a purpose.',
  'Profile Setup & Optimisation': 'Social media profile setup and optimisation for Instagram, Facebook, LinkedIn and YouTube, with clear bios and branded visuals.',
  'Social Media Management': 'End-to-end social media management: content planning, design, captions, scheduling, community replies and monthly reports.',
  'Content Planning': 'Monthly social media content calendars built around your goals, offers and key dates, so you always know what to post and when.',
  'Creative Posts & Carousels': 'Social media post, carousel and story design that follows your brand, explains ideas clearly and earns saves and shares.',
  'Reels & Short-Form Video': 'Instagram Reels and YouTube Shorts planned, scripted and edited with strong hooks that grow reach and keep people watching.',
  'Community Management': 'Social community management across comments, messages and groups that builds trust and protects your reputation.',
  'Social Media Advertising': 'Paid social advertising on Instagram, Facebook, LinkedIn and YouTube with precise targeting, creative testing and clear reporting.',
  'Influencer & Creator Campaigns': 'Influencer and creator marketing, from finding and vetting creators to briefing, campaign management and measuring results.',
  'Social Analytics & Reporting': 'Social media analytics and reporting with dashboards that track growth, engagement, content performance and leads.',
  'SEO Audit & Strategy': 'A complete SEO audit of technical health, content, keywords, backlinks and competitors, turned into a prioritised SEO strategy.',
  'Keyword & Search Intent Research': 'Keyword and search intent research that finds the terms your customers use and maps them to the right pages on your site.',
  'Technical SEO': 'Technical SEO services for crawlability, indexing, Core Web Vitals, site structure, redirects and structured data.',
  'On-Page SEO': 'On-page SEO that optimises titles, meta descriptions, headings, content, images and internal links on your key pages.',
  'Local SEO': 'Local SEO services that help your business appear in Google Maps, the local pack and “near me” searches, with location pages, listings and reviews.',
  'Google Business Profile': 'Google Business Profile setup, optimisation and management: categories, photos, posts, Q&A and review responses.',
  'SEO Content & Topic Planning': 'SEO content and topic planning that maps keyword clusters into pillar pages and articles to build topical authority.',
  'Off-Page SEO & Digital PR': 'Ethical link building and digital PR that earn relevant backlinks, brand mentions and media coverage, and strengthen your authority in search.',
  'E-Commerce SEO': 'E-commerce SEO for online stores: category and product page optimisation, site structure, filters and product schema.',
  'Search Analytics & Reporting': 'SEO reporting with Google Search Console, GA4 and rank tracking, showing visibility, traffic and conversions in one place.',
  'Brand Discovery & Audit': 'Brand discovery and brand audit services that review your identity, messaging, customer perception and competitors.',
  'Brand Strategy & Positioning': 'Brand strategy and positioning services that define your purpose, audience, value proposition and personality, so customers know why to choose you.',
  'Brand Messaging & Voice': 'Brand messaging, taglines and tone of voice that explain what you do, why it matters and how you are different.',
  'Logo & Visual Identity': 'Logo design and complete visual identity systems, including colour palette, typography, icons and imagery style, ready for print, web and social media.',
  'Brand Guidelines & Templates': 'Brand guidelines and ready-to-use templates for social media, presentations and documents that keep every asset on-brand.',
  'Marketing Collateral Design': 'Brochure, flyer, sales deck, banner and print design that explains your offer clearly and reflects your brand.',
  'Website & Landing Page Design': 'Website and landing page design with clear structure, mobile-first layouts and SEO-friendly foundations built to convert.',
  'Creative Campaigns & Storytelling': 'Creative campaigns and brand storytelling across social media, video, digital ads and print that people remember.',
  'Brand Experience & Consistency': 'Brand experience and consistency services that align your website, social media, service and spaces with your brand.',
  'Brand Launch & Refresh': 'Brand launch and rebranding support, from strategy and visual identity to rollout planning, launch campaigns and introducing the change to customers.',
  'Leads Dashboard': 'Internal student lead pipeline.',
  'Campaigns Dashboard': 'Internal campaign performance dashboard.',
  [NOT_FOUND_SECTION]: 'The page you are looking for could not be found.',
};

const SERVICE_GROUPS: [prefix: string, group: string][] = [
  ['/services/digital-marketing/', 'Digital Marketing'],
  ['/services/social-media-marketing/', 'Social Media Marketing'],
  ['/services/seo-search-growth/', 'SEO & Search Growth'],
  ['/services/brand-growth-creative/', 'Brand Growth & Creative'],
];

function describe(section: string, path: string): string {
  const known = PAGE_DESCRIPTIONS[section];
  if (known) return known;
  const group = SERVICE_GROUPS.find(([prefix]) => path.startsWith(prefix))?.[1];
  if (group) {
    return `${section} from IKASLĒ Marketing, part of our ${group} services. Clear scope, practical deliverables and honest reporting to help your brand grow.`;
  }
  return PAGE_DESCRIPTIONS.Home;
}

/** Search titles, where the section name alone is too vague. Others use the section name. */
const PAGE_TITLES: Record<string, string> = {
  Home: 'Digital Marketing Agency in Coimbatore',
  About: 'About Our Marketing Agency in Coimbatore',
  Clients: 'Our Clients & Brands We Work With',
  Blogs: 'Digital Marketing Blog & Guides',
  Contact: 'Contact Our Coimbatore Marketing Team',
  Careers: 'Marketing & Design Jobs in Coimbatore',
  FAQ: 'Frequently Asked Questions',
  Services: 'Marketing & Branding Services in Coimbatore',
  'Digital Marketing': 'Digital Marketing Services in Coimbatore',
  'Social Media Marketing': 'Social Media Marketing in Coimbatore',
  'SEO & Search Growth': 'SEO Services in Coimbatore',
  'Brand Growth & Creative': 'Branding & Logo Design in Coimbatore',
  'Digital Marketing Strategy': 'Digital Marketing Strategy Services',
  'Google Search Ads': 'Google Ads Management Services',
  'Display & YouTube Advertising': 'Display & YouTube Advertising Services',
  'Meta Advertising': 'Facebook & Instagram Ads Management',
  'Content Marketing': 'Content Marketing Services',
  'Email Marketing': 'Email Marketing Services',
  'Lead Generation & Nurturing': 'Lead Generation Services',
  'Landing Pages & CRO': 'Landing Page & CRO Services',
  'Analytics & Conversion Tracking': 'GA4 & Conversion Tracking Setup',
  'Social Media Strategy': 'Social Media Strategy Services',
  'Profile Setup & Optimisation': 'Social Media Profile Setup',
  'Social Media Management': 'Social Media Management Services',
  'Content Planning': 'Social Media Content Planning',
  'Creative Posts & Carousels': 'Social Media Post & Carousel Design',
  'Reels & Short-Form Video': 'Reels & Short-Form Video Production',
  'Community Management': 'Social Media Community Management',
  'Social Media Advertising': 'Paid Social Media Advertising',
  'Influencer & Creator Campaigns': 'Influencer Marketing Services',
  'Social Analytics & Reporting': 'Social Media Analytics & Reporting',
  'SEO Audit & Strategy': 'SEO Audit & Strategy Services',
  'Keyword & Search Intent Research': 'Keyword Research Services',
  'Technical SEO': 'Technical SEO Services',
  'On-Page SEO': 'On-Page SEO Services',
  'Local SEO': 'Local SEO Services',
  'Google Business Profile': 'Google Business Profile Optimisation',
  'SEO Content & Topic Planning': 'SEO Content Planning Services',
  'Off-Page SEO & Digital PR': 'Link Building & Digital PR Services',
  'E-Commerce SEO': 'E-Commerce SEO Services',
  'Search Analytics & Reporting': 'SEO Analytics & Reporting',
  'Brand Discovery & Audit': 'Brand Audit & Discovery Services',
  'Brand Strategy & Positioning': 'Brand Strategy & Positioning Services',
  'Brand Messaging & Voice': 'Brand Messaging & Tone of Voice',
  'Logo & Visual Identity': 'Logo Design & Visual Identity',
  'Marketing Collateral Design': 'Brochure & Marketing Collateral Design',
  'Brand Launch & Refresh': 'Brand Launch & Rebranding Services',
};

export const titleFor = (name: string) => `${name} | ${SITE_NAME}`;

export function getSectionMeta(section: string): PageMeta {
  const path = ROUTES[section] ?? '/';
  return {
    title: titleFor(section === NOT_FOUND_SECTION ? 'Page not found' : (PAGE_TITLES[section] ?? section)),
    name: section,
    description: describe(section, path),
    path,
    image: DEFAULT_OG_IMAGE,
    type: 'website',
    noindex: PRIVATE_SECTIONS.has(section) || section === NOT_FOUND_SECTION,
  };
}
