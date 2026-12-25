# Client reporting, baseline and roadmap

Use for full audits, client deliverables, roadmaps and monthly reviews. For a quick check, the short template in SKILL.md is enough.

## Baseline (needs owner access)

Ask for exports; do not ask for passwords. Keep client analytics out of third-party tools unless the owner agrees.

- **Search Console**: clicks, impressions, CTR and average position by query, page, country and device. Average position is not a live rank.
- **GA4**: organic landing pages, key events (leads, calls, sales) and conversion rate. Confirm the events fire correctly first.
- **Speed**: field Core Web Vitals, if the site has enough traffic.

Record date range, filters and source. Compare equal periods, and note seasonality, tracking changes and branded versus non-branded queries. Without access, write "No baseline" and make getting it the first roadmap task.

## Full report sections

Include only those that apply:
1. Executive summary
2. Goals and scope
3. Data sources, dates, crawl coverage and limits
4. Services or products confirmed on the site
5. Issue register
6. Keyword map and competitor gap
7. Local, schema, speed and AI search
8. Roadmap
9. KPIs and baseline
10. Not checked

## Issue register

| ID | Category | URL or template | Status | Evidence | Priority | Confidence | Effort | Owner | Exact fix | Acceptance test | Depends on |

- **Status**: Confirmed (direct evidence), Suspected (indirect), Not checked (no access). A suspected issue becomes a task to investigate, not a stated defect.
- **Priority**: use Critical/High/Medium/Low from SKILL.md. Order by impact, confidence, business value, then effort.
- **Acceptance test**: something anyone can repeat, such as "`/services` returns 200 and its canonical is itself". Without one, nobody can tell when the fix is done.
- One template fault on 40 pages is one issue with 40 affected URLs.

If a client insists on a score, show the weights, what was tested and what was not.

## Six-month roadmap

A starting shape. Reorder it to fit the evidence and the team's capacity.

| Month | Focus |
|---|---|
| 1 | Baseline, tracking, crawl and indexing blockers |
| 2 | Main service or product pages, internal links, GBP and NAP consistency |
| 3 | First content cluster, speed, schema |
| 4 | Expand clusters that show progress, earn relevant mentions |
| 5 | Refresh content, improve conversion; new markets only if justified |
| 6 | Review results, merge weak or overlapping pages, plan the next cycle |

Each task needs an owner, deliverable, dependency, acceptance test and KPI. Dates are for work completed, never for rankings reached.

## KPIs and monthly review

| KPI | Source | Baseline (dates) | Target direction | Review |

Useful KPIs: qualified organic leads or revenue, non-branded clicks, clicks to priority pages, valid indexed pages, field Core Web Vitals, GBP calls and direction requests, AI citations from the tracking table in `local-geo.md`.

Each month cover: what was released, what changed, other possible causes (season, Google updates, ads), and what to keep, stop or test next.
