# Services pages: content analysis and keyword map

Checked 25 December 2026. Scope: `/services`, its 4 category pages and 40 service pages.

**Sources:** site source code and web searches for five Coimbatore service queries. The search tool is US-based, so it does not show what a customer in Coimbatore sees. There was no Search Console, GA4 or keyword-tool access, so search volume, rankings and traffic are **not checked**. Priorities are judgements.

## Findings

| Priority | Issue | Evidence | Status |
|---|---|---|---|
| Critical | Production domain does not resolve | `ikaslemarketing.com` returned "domain does not exist" on 25 December 2026 | Open: owner |
| High | Page text was missing from the raw HTML | The build wrote only head tags; many AI crawlers do not run JavaScript | Fixed: `scripts/prerender.mjs` now writes the full page for every public URL |
| High | Service pages were not joined by real links | Cards, breadcrumbs and related services were `<button>` elements | Fixed |
| High | Header and footer menus used buttons | `Header.tsx`, `Footer.tsx` | Fixed |
| High | Company history figures disagree | Home page: "25+ years of experience"; About page: "Seven years of moving brands forward" | Open: owner to confirm, along with "7K+ projects" and "4K+ clients" |
| High | The 5 main pages had vague H1s and thin copy | Example: "Smart strategy. Stronger impact." | Fixed |
| Medium | Titles were too vague | Example: "Content Planning" | Fixed |
| Medium | Two public email addresses | Contact page and chatbot use `ikaslemarketing@gmail.com`; footer, cookie policy and schema use `business@ikasle.in` | Open: owner |
| Medium | Schema and AI search were not explained | No mention of AI search on any SEO page | Fixed with FAQs; no separate page |
| Medium | No proof on service pages | No case studies, named results or testimonials | Open: owner to supply |

The 40 service pages already had keyword-led H1s, scope, deliverables, process and FAQs, so their copy was kept. Three SEO pages gained one FAQ each.

## Keyword map

Volume is "no data" for every row. Location is targeted only on the main pages, to avoid 40 near-identical city pages.

| Page | Primary keyword | Intent | Action | Priority |
|---|---|---|---|---|
| `/` | digital marketing agency in Coimbatore | Local, transactional | Improved | High |
| `/services` | marketing services in Coimbatore | Local, transactional | Improved | High |
| `/services/digital-marketing` | digital marketing services in Coimbatore | Local, transactional | Improved | High |
| `/services/social-media-marketing` | social media marketing in Coimbatore | Local, transactional | Improved | High |
| `/services/seo-search-growth` | SEO services in Coimbatore | Local, transactional | Improved | High |
| `/services/brand-growth-creative` | branding agency in Coimbatore, logo design in Coimbatore | Local, transactional | Improved | High |
| 40 service pages | The service name, such as "technical SEO services" | Transactional | Retained; most titles improved | Medium |
| New page | GEO / AEO or AI search optimisation services | Commercial | Create only if sold as its own service | Medium |

## Site-wide search tags

Every sitemap URL now has a unique title, a unique meta description of 90-165 characters, one H1, a canonical, Open Graph and Twitter tags, and alt text on images. `e2e/services-content.spec.ts` checks the titles, descriptions, H1s, alt attributes and internal links.

- Titles and descriptions: `src/seo/meta.ts` (pages), `src/content/blog/posts.ts` (`seoTitle`, `excerpt`), `src/seo/jobs.ts` (jobs).
- Hub copy and FAQs: `src/components/layout/services/hubContent.ts`.
- There is no meta keywords tag on purpose: Google does not use it.

## Pages that may compete

Suspected only. Confirm with Search Console query data before merging anything.

| Pages | Keep them distinct by |
|---|---|
| Meta Advertising / Social Media Advertising | Meta: Facebook and Instagram only. Social: several platforms, including LinkedIn |
| Content Marketing / SEO Content & Topic Planning | Marketing: writing and publishing. SEO: topic research and briefs |
| Landing Pages & CRO / Website & Landing Page Design | CRO: testing and conversions. Design: look and structure |
| Local SEO / Google Business Profile | Local SEO: website, listings, locations. GBP: the Google listing itself |

## Competitor gap

These pages appeared in search results. They were seen as results, not reviewed in full.

| Topic | Seen at | Our coverage | Action |
|---|---|---|---|
| AI-assisted SEO | [PG Softwares](https://pgsoftwares.com/?p=13556) | Weak | Decide whether to offer it separately |
| City-level SEO page | [Webbeez](https://www.webbeez.com/seo-services-coimbatore/), [upGrowth](https://www.upgrowth.in/cities/seo-services-in-coimbatore/) | Good after this update | Add local client proof |
| City-level branding page | [ColorWhistle](https://colorwhistle.com/coimbatore-agency/branding/), [Bud](https://www.budindia.com/branding-agency-in-coimbatore.php) | Good after this update | Add identity work samples |
| Agency directories | [GoodFirms](https://www.goodfirms.co/seo-agencies/coimbatore), [TechBehemoths](https://techbehemoths.com/companies/digital-marketing/coimbatore) | Not checked | Check for a listing; claim or create it |

## Needed from the business

1. Register or fix the domain, then set up Search Console and GA4.
2. Choose one public email address.
3. Supply 2-3 approved client stories: the problem, the work and a verifiable result.
4. Confirm whether AI search optimisation is a separate service.
