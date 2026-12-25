# Local SEO and GEO / AEO

## Google Business Profile

Look for the public profile by web search or browser. Without access, ask for the Maps link or a screenshot and mark the rest "Not checked".

- Name is the real-world name, with no added keywords (that risks suspension)
- Most specific primary category, plus relevant secondary ones
- Address or service area, phone, hours and holiday hours
- Website link goes to the right page, with UTM tags if tracked
- Services, description, recent real photos
- Reviews: count, rating, recency, owner replies

Google describes local ranking as relevance, distance and prominence. Distance cannot be optimised. Ask all customers for honest reviews; do not buy, reward, or filter out unhappy reviewers.

## Citations

Take one master name, address and phone (NAP) from the user or the site's contact page, then compare:

| Source | Name | Address | Phone | Status (match/mismatch/missing/duplicate) | URL |

For India, start with Google, Bing Places, Apple Business Connect, Justdial, Sulekha, IndiaMART (B2B), Facebook and LinkedIn, then industry directories. Fix wrong and duplicate listings before adding new ones. "St" versus "Street" is not a real mismatch; a different phone number is.

Build location pages only for places really served, with unique proof: local projects, team, directions, area-specific FAQs.

## GEO / AEO: being cited in AI answers

### Access
Check robots.txt (the audit script reports this) and any CDN bot blocking:

| Token | Controls |
|---|---|
| `Googlebot` | Google Search, including AI Overviews |
| `Bingbot` | Bing and Copilot |
| `OAI-SearchBot` | ChatGPT search results |
| `PerplexityBot` | Perplexity search |
| `Claude-SearchBot` | Claude search |
| `GPTBot`, `ClaudeBot`, `Google-Extended` | Mostly model training, not search visibility |

Blocking training bots is a business choice, not an SEO error. Confirm tokens in each vendor's docs, as they change. A page generally must be indexed and allowed to show snippets to appear in AI Overviews, so `noindex` and `nosnippet` matter. `llms.txt` is optional and has no proven effect; do not present it as a priority.

### Content
- Answer the question directly in the first 40-60 words under a heading phrased as the customer would ask it
- Make each section understandable alone: name the subject, not "it" or "this"
- Offer something worth citing: original data, prices, processes, named expert views, comparisons
- Source factual claims, and show the author and update date
- Use tables for comparisons and lists for steps
- Keep key content in raw HTML
- State who the business is, what it does and where, consistently on the site and on other profiles
- Earn mentions on third-party sites, as AI answers often draw on them

### Measure
Choose 10-15 real buyer questions. If you have access to the engines, test them and log the date; otherwise give the user the prompt list to run:

| Question | Engine | Date | Brand mentioned? | Our URL cited? | Sources cited instead |

Answers vary by run, location and account, so treat one test as a sample and repeat monthly. The "cited instead" column shows which pages to beat or which sites to be mentioned on.

### Deliverable
For each priority page give before/after copy: the current passage, the rewrite, and why. Mark any fact in the rewrite the business must confirm.
