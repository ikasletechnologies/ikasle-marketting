/**
 * Search-focused copy for the home page, the Services page and the four category pages.
 * State only facts published elsewhere on the site (FAQ page, service pages, contact details):
 * no invented prices, results or client claims.
 */
export interface HubContent {
  /** Question heading followed by a short answer that makes sense on its own. */
  question: string;
  answer: string;
  guideTitle: string;
  /** [customer's goal, app section to start with, why] */
  guide: [goal: string, section: string, why: string][];
  steps?: [title: string, text: string][];
  /** Defaults to "<section> FAQs". */
  faqTitle?: string;
  faqs: [question: string, answer: string][];
}

const PRICING =
  'We do not sell fixed public packages. Each engagement is scoped and quoted after a consultation, based on your goals, the services you need and the amount of work involved.';

export const HUB_CONTENT: Record<string, HubContent> = {
  Home: {
    question: 'What Does IKASLĒ Marketing Do?',
    answer:
      'IKASLĒ Marketing is a digital marketing agency in Coimbatore, Tamil Nadu. We help businesses attract and convert customers through Google and Meta Ads, social media marketing, SEO, and branding. You can hire us for one service or for a connected plan covering strategy, creative work, campaigns and reporting.',
    guideTitle: 'How Can We Help Your Business?',
    guide: [
      ['Get more enquiries', 'Digital Marketing', 'Combines ads, landing pages, email and tracking in one plan.'],
      ['Build an active social presence', 'Social Media Marketing', 'Covers strategy, posts, reels, replies and paid social.'],
      ['Be found on Google', 'SEO & Search Growth', 'Improves your website, content and Google Business Profile.'],
      ['Look clear and professional', 'Brand Growth & Creative', 'Shapes your message, logo, visual identity and website.'],
    ],
    faqTitle: 'Common Questions',
    faqs: [
      ['Where is IKASLĒ Marketing located?', 'Our office is at 1639/A, 2nd Floor, Hopes, Peelamedu, Coimbatore, Tamil Nadu 641004. You can call us on +91 78451 32962.'],
      ['What types of businesses do you work with?', 'We work with new and established businesses in different industries, including catering, construction materials, events, corporate gifting, rentals and agriculture. We also help academies and education providers attract student enquiries.'],
      ['How do I start a project?', 'Send us your goals through the Contact page, or call us. We will discuss what you need, suggest a starting point and prepare a quote based on the scope.'],
    ],
  },

  Services: {
    question: 'What Marketing Services Does IKASLĒ Offer?',
    answer:
      'IKASLĒ Marketing is a Coimbatore-based agency offering four connected services: digital marketing, social media marketing, SEO and search growth, and brand growth and creative. Choose one service or combine several into a single plan. We work with new businesses, established companies, local businesses, online stores and education providers.',
    guideTitle: 'Which Service Should You Start With?',
    guide: [
      ['I need enquiries soon', 'Google Search Ads', 'Reaches people who are already searching for what you sell.'],
      ['I want nearby customers to find me', 'Local SEO', 'Improves how you appear in Google Maps and local searches.'],
      ['My website gets visits but few leads', 'Landing Pages & CRO', 'Removes the friction that stops visitors from enquiring.'],
      ['My social pages are inactive', 'Social Media Management', 'Covers planning, design, publishing and replies each month.'],
      ['My brand looks different everywhere', 'Brand Discovery & Audit', 'Shows what to keep, what to fix and what to do first.'],
      ['I am not sure what is working', 'Analytics & Conversion Tracking', 'Shows which channels bring enquiries before you spend more.'],
    ],
    steps: [
      ['Discover', 'We learn your goals, customers and starting point.'],
      ['Plan', 'We agree the services, priorities, timeline and how success is measured.'],
      ['Create', 'We build and launch the campaigns, content, pages or identity.'],
      ['Refine', 'We review the results with you and improve what comes next.'],
    ],
    faqTitle: 'Questions About Our Services',
    faqs: [
      ['Can I choose just one service?', 'Yes. You can start with a single service and add others later, or combine several into one plan from the beginning.'],
      ['How much do your marketing services cost?', PRICING],
      ['How soon will I see results?', 'It depends on the channel and your starting point. Paid ads and social media can show movement within weeks, while SEO usually takes a few months to build.'],
      ['Do you only work with businesses in Coimbatore?', 'No. Our office is in Hopes, Peelamedu, Coimbatore, and we also work with brands outside the city.'],
      ['Can you guarantee rankings, leads or sales?', 'No honest agency can. We set realistic targets, report openly on progress and keep improving what we do.'],
    ],
  },

  'Digital Marketing': {
    question: 'What Do Our Digital Marketing Services Include?',
    answer:
      'Our digital marketing services cover strategy, audience research, Google Ads, display and YouTube ads, Facebook and Instagram ads, content, email, lead generation, landing pages and analytics. From our Coimbatore office, we plan these channels together, so your ads, pages and follow-ups work towards the same enquiries and sales.',
    guideTitle: 'Which Digital Marketing Service Fits Your Goal?',
    guide: [
      ['Plan before spending', 'Digital Marketing Strategy', 'Sets your audience, channels, budget and KPIs in one roadmap.'],
      ['Reach people ready to buy', 'Google Search Ads', 'Shows your ads when people search for your product or service.'],
      ['Create demand', 'Meta Advertising', 'Introduces your offer to relevant people on Facebook and Instagram.'],
      ['Turn more visits into enquiries', 'Landing Pages & CRO', 'Gives each campaign a focused page and improves it with testing.'],
      ['Follow up with every lead', 'Lead Generation & Nurturing', 'Connects lead capture, scoring, CRM and timely follow-ups.'],
      ['Know what is working', 'Analytics & Conversion Tracking', 'Tracks forms, calls and WhatsApp clicks back to each channel.'],
    ],
    faqs: [
      ['Should I start with Google Ads or Meta Ads?', 'Start with Google Ads when people already search for what you sell. Start with Meta Ads when you need to show people something new or visual. Many businesses use both once tracking is in place.'],
      ['How much should I spend on digital marketing?', 'The right budget depends on your market, competition and the number of leads you need. We recommend a starting budget, then adjust it using real campaign data.'],
      ['Who owns the ad accounts and data?', 'You do. We work in your accounts with the access level you approve, so your campaign history stays with you.'],
      ['Can you work with our in-house team?', 'Yes. We can run the full plan, handle selected channels, or give your team a clear roadmap to follow.'],
    ],
  },

  'Social Media Marketing': {
    question: 'What Does Social Media Marketing Include?',
    answer:
      'Social media marketing covers strategy, profile setup, content calendars, post and reel production, community replies, paid social ads, creator campaigns and reporting. IKASLĒ Marketing in Coimbatore can manage the complete process for Instagram, Facebook, LinkedIn and YouTube, or support your team with only the parts you need.',
    guideTitle: 'Which Social Media Service Do You Need?',
    guide: [
      ['Decide what to post and where', 'Social Media Strategy', 'Defines your goals, platforms, content pillars and voice.'],
      ['Hand over day-to-day work', 'Social Media Management', 'Covers planning, design, captions, publishing and reports.'],
      ['Get a plan for our own team', 'Content Planning', 'Provides a monthly calendar with topics, dates and briefs.'],
      ['Reach more people with video', 'Reels & Short-Form Video', 'Plans, scripts and edits reels and YouTube Shorts.'],
      ['Reach a chosen audience faster', 'Social Media Advertising', 'Runs paid campaigns across Meta, LinkedIn and YouTube.'],
      ['Reply to every customer', 'Community Management', 'Handles comments and messages using agreed guidelines.'],
    ],
    faqs: [
      ['Which social media platform is best for my business?', 'It depends on where your customers spend time. Consumer brands often start with Instagram and Facebook, while B2B companies often start with LinkedIn. We usually recommend focusing on two or three platforms.'],
      ['What is the difference between social media management and advertising?', 'Management covers regular posts, replies and reports on your own profiles. Advertising pays to show selected content to a chosen audience. They can run separately or together.'],
      ['Do we approve posts before they go live?', 'Yes. You review the monthly calendar and creatives before anything is published.'],
      ['How much does social media marketing cost?', PRICING],
    ],
  },

  'SEO & Search Growth': {
    question: 'What Do Our SEO Services Include?',
    answer:
      'Our SEO services include audits, keyword research, technical and on-page SEO, local SEO, Google Business Profile optimisation, content planning, digital PR, e-commerce SEO and reporting. Based in Coimbatore, we help search engines understand your website and help the right customers find it, starting with the issues that matter most.',
    guideTitle: 'Which SEO Service Should Come First?',
    guide: [
      ['Find out why traffic is low', 'SEO Audit & Strategy', 'Finds the main problems and puts the fixes in order.'],
      ['Fix a slow or unindexed website', 'Technical SEO', 'Improves crawling, indexing, speed and structured data.'],
      ['Get found on Google Maps', 'Google Business Profile', 'Completes and maintains your listing on Search and Maps.'],
      ['Rank for nearby searches', 'Local SEO', 'Builds location pages, consistent listings and a review process.'],
      ['Choose the right topics', 'Keyword & Search Intent Research', 'Matches what customers search for to the right pages.'],
      ['Sell more from an online store', 'E-Commerce SEO', 'Improves category pages, product pages and filters.'],
    ],
    faqs: [
      ['How long does SEO take to work?', 'SEO usually takes a few months to build. The time depends on your website’s condition, your competitors and how quickly changes are made.'],
      ['Should I choose SEO or Google Ads?', 'Google Ads can bring visits as soon as campaigns are live, but they stop when you stop spending. SEO takes longer and builds visibility over time. Many businesses use ads while their SEO develops.'],
      ['Can SEO help my business appear in ChatGPT and Google AI Overviews?', 'It can improve your chances. AI search tools draw on web pages they can access and understand, so clear answers, accurate business details, structured data and mentions on trusted sites all help. No agency can guarantee a citation.'],
      ['Can you guarantee a number one ranking?', 'No. Search engines decide rankings and they change often. We focus on proven methods, clear priorities and honest reporting.'],
      ['How much do SEO services cost?', PRICING],
    ],
  },

  'Brand Growth & Creative': {
    question: 'What Do Our Branding Services Include?',
    answer:
      'Our branding services cover brand audits, strategy and positioning, messaging, logo and visual identity, guidelines, marketing collateral, website design, creative campaigns and brand launches. From Coimbatore, IKASLĒ Marketing helps new businesses create an identity and helps established companies refresh one that no longer fits.',
    guideTitle: 'Where Should Your Branding Project Start?',
    guide: [
      ['Launch a new business', 'Brand Strategy & Positioning', 'Defines who you serve and why they should choose you.'],
      ['Create a logo and visual style', 'Logo & Visual Identity', 'Builds your logo, colours, typography and imagery.'],
      ['Explain what we do clearly', 'Brand Messaging & Voice', 'Shapes your key messages, tagline and tone of voice.'],
      ['Refresh an older brand', 'Brand Launch & Refresh', 'Plans the change and introduces it to your customers.'],
      ['Keep every design consistent', 'Brand Guidelines & Templates', 'Gives your team clear rules and ready-to-use files.'],
      ['Improve our website', 'Website & Landing Page Design', 'Turns your brand into clear, mobile-first pages.'],
    ],
    faqs: [
      ['What is the difference between a logo and a brand identity?', 'A logo is one mark. A brand identity is the full system around it: colours, typography, imagery, layouts and rules that keep everything recognisable.'],
      ['Do I need brand strategy before a logo?', 'Ideally, yes. Strategy gives the designer a clear brief, so the logo reflects your audience and position instead of personal taste.'],
      ['Should we refresh our brand or rebrand completely?', 'A refresh updates how a sound brand looks and speaks. A full rebrand suits a change in direction, audience or name. A brand audit helps you decide.'],
      ['How much does branding cost?', PRICING],
    ],
  },
};
