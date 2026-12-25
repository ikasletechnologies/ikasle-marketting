# Specialist audits

Read only the section that applies: Ecommerce, International, Migration, Backlinks. Run the normal technical audit first.

## Ecommerce

- Categories target broad buying queries; products target specific ones. Each important category needs useful copy and crawlable product links.
- **Filters and sorting**: which parameter URLs are crawlable? Let filters with real demand be indexable pages, and keep the rest from creating endless URLs.
- **Pagination**: each page has its own URL, a self-canonical and `<a href>` links. Do not canonicalise page 2 onward to page 1.
- **Variants**: one consistent canonical approach for size and colour.
- **Stock**: temporarily unavailable products stay live, marked `OutOfStock`. Discontinued ones redirect only to a close replacement; otherwise return 404 or 410.
- Price, availability, shipping and returns match across page, schema and Merchant Center feed.
- Manufacturer copy shared with other shops is a weakness. Prioritise original copy for the best sellers.
- Pages generated at scale need unique, useful data on each. Check a sample before rollout.

## International and multilingual

First confirm the business can serve that market: delivery, currency, support, language. Swapping country names in the same copy creates doorway pages.

- Use one URL per language or region. Subdirectories (`/ta/`, `/en-us/`) are usually simplest to run.
- `hreflang`: valid codes (`ta-IN`, `en-GB`, not `en-UK`), each page references itself, every link is returned by its pair, and all targets are canonical 200 URLs. Add `x-default` for a fallback or language chooser.
- Each language version has a self-canonical, not one pointing to the English page.
- Translate the main content, title and description, not only the menu, and have a fluent speaker review it.
- Do not force redirects by IP. Googlebot mostly crawls from the US and may never see the other versions. Offer a banner instead.

## Migration (domain, CMS, URL or design change)

**Before**
- Back up the site and export the Search Console baseline.
- List old URLs from the crawl, sitemap, analytics and backlinks.
- Map each valuable old URL to its closest new one:

| Old URL | New URL | Action (301/keep/410) | Clicks | Backlinks | Tested? |

- Compare titles, canonicals, content, schema and internal links on staging. Block staging with a password; robots.txt alone does not reliably keep it out of the index.

**Launch**, with the owner's approval and a rollback plan
- Remove staging `noindex` and robots blocks. Leaving them in is a common and costly mistake.
- Use direct 301s to the matching page: no chains, and no mass redirect to the homepage.
- Update internal links, canonicals, hreflang and sitemap to the new URLs.
- For a domain move, verify both domains and use Change of Address in Search Console.

**After**
- Test every mapped redirect. Watch 404s, indexing and priority queries daily for the first week, then weekly.
- Keep redirects for at least a year, and renew the old domain. Some movement in rankings is normal at first.

## Backlinks

Needs a real export from Search Console, Ahrefs, Semrush or similar. Without one, mark it "Not checked".

- Reclaim links pointing to 404 pages with a redirect or a restored page.
- Look for relevant mentions: suppliers, partners, associations, local press, customer case studies.
- Do not suggest bought links, private blog networks or link swaps at scale.
- Disavow only for a manual action or clear paid-link history, and with the owner's approval. "Toxic" scores from tools are not a sufficient reason.
