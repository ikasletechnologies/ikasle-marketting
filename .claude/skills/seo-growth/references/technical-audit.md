# Technical audit

## 1. Run the crawler

Python 3 standard library only, no install. `<skill-dir>` is the folder holding SKILL.md.

```bash
python3 <skill-dir>/scripts/seo_audit.py https://example.com --max-pages 25 --out <output-dir>
```

It writes `audit.json` and `audit.md`. Options: `--max-links 150` (links tested), `--no-external`, `--psi` (Google PageSpeed Insights, mobile). `--psi` sends the URL to Google, so use it only for public sites. Keyless PageSpeed quota often runs out; set `PAGESPEED_API_KEY` if there is one.

Audit sites the user owns or has a business reason to check, and keep the page limit modest. If the script cannot run, fetch the homepage, `/robots.txt` and the sitemap by other means and work through the list below.

## 2. Verify before reporting

The script reads raw HTML and does not run JavaScript. So:

- **"Possible client-side rendering"**: open the page in a browser tool and compare. Google can render JavaScript, but many AI crawlers do not, so content missing from raw HTML still matters.
- **403, 429 or 999 links** are usually bot blocking, not broken links. The script lists them as "blocked". Do not call them broken.
- **Title and description length** are guides, not Google limits. Report the actual text and whether it is truncated or vague.
- **Noindex or canonical to another URL** can be deliberate (thank-you pages, filters). Judge by page purpose.

## 3. Check by hand

- Homepage: is it clear within one screen what is offered, to whom, where, and the next action?
- One indexable host: http, https, www and non-www should all redirect to one version. The script reports this.
- Unknown URLs return a real 404, not a 200 (soft 404). The script tests one.
- Sitemap holds only canonical, indexable, 200 URLs, and important pages appear in it.
- Important pages are reachable by normal `<a href>` links within about three clicks.
- Mobile layout, if a browser tool is available.

## 4. Speed

Core Web Vitals "good" thresholds at the 75th percentile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Keep field data (real users) separate from lab data (one Lighthouse run). INP needs field data; in lab runs, TBT is only a proxy. The script's response time is a single request from this machine, not page speed.

Usual fixes: compress and correctly size the hero image, avoid lazy-loading it, set image width and height, defer unused JavaScript, preload the main font, cache static files.

## 5. Not visible from outside

Actual index status, queries, impressions and manual actions need Search Console. Ask for an export (see `reporting.md`), or list them under "Not checked". Sitemap inclusion does not prove indexing, and `site:` searches are not exact counts.
