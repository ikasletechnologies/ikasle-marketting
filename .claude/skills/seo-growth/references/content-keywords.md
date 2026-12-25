# Content and keyword research

## 1. Collect seeds

If Search Console data is available, start from the baseline in `reporting.md`.

Read the site's service, product and blog pages. List what it sells, who buys, where, and the words customers use. Add Search Console queries if the user can export them: queries at positions 5-20 are often the quickest wins.

Use web search for each main seed. Record related questions, the page types that rank, and recurring competitors. For Indian audiences consider Tamil, Tanglish and city variants ("digital marketing agency in Madurai"), but keep only those with evidence of use.

## 2. Classify intent

| Intent | Signals | Best page |
|---|---|---|
| Informational | what, how, why, guide | Blog or guide |
| Commercial | best, vs, review, cost | Comparison or pricing guide |
| Transactional | hire, buy, quote, service | Service or product page |
| Local | near me, city names | Location page and GBP |
| Navigational | brand names | Homepage or brand page |

Trust the search results over the wording: if service pages rank, a blog post is the wrong format.

## 3. Cluster

Put keywords in one cluster when the same page can satisfy them, which shows as largely the same URLs ranking. Give each cluster one primary keyword and one target URL. Two URLs aimed at one cluster compete with each other, so check existing pages first and prefer improving one to adding another.

| Cluster | Service | Market | Primary keyword | Supporting keywords | Intent | Target URL | Action | Priority | Volume (source) |

Give every cluster one action:

- **Retain**: the page already fits the intent and performs well
- **Improve**: right page, but weak content, title or proof
- **Merge**: two or more pages serve the same intent; keep the strongest and 301 the rest to it
- **Create**: a real offering with no suitable page

Confirm cannibalisation with Search Console query and page data before merging; repeated keywords alone do not prove it. Without that data, mark the merge as suspected.

Leave volume as "no data" without a source. Rank priority by business value, then fit with intent, then realistic competition.

## 4. Competitor gap

Pick 3-5 sites that actually rank for the seeds; these can differ from the business rivals the user names. Compare their sitemaps, services and blog topics:

| Topic | Competitor URL | Our coverage (none/weak/good) | What they miss | Action |

"What they miss" is the point of this table: real pricing, local examples, original data, screenshots, clearer steps. Do not copy or lightly rewrite competitor text.

## 5. Content brief

For a full page rewrite, also deliver the finished body copy, FAQs, image ideas with alt text, canonical and indexing setting, and an acceptance test. Mark missing proof with `REPLACE_...` and list those markers for the user.

```markdown
# Brief: <working title>
- Primary keyword / supporting keywords:
- Intent and reader:
- Target URL slug:
- Title tag and meta description:
- Angle: why this beats the current results
- Direct answer (40-60 words, placed near the top):

## Outline
H1, then H2/H3, each with one line on what it must cover

## Must include
Facts to source, first-hand examples, images, data only this business has

## Internal links
From <page> with anchor "<text>", to <page>

## Questions to answer
## Schema type
## Call to action
```

Set length by what the topic needs, not a word-count target. Do not use keyword-density targets. Mark any claim or statistic that needs a source, and name a real author or reviewer where expertise matters. Large batches of near-identical city or AI-written pages risk Google's scaled content abuse policy; suggest fewer, distinct pages.

## 6. Service page checklist

Use when auditing or rewriting service, category or hub pages.

- **H1 names the service.** A slogan alone ("Smart strategy. Stronger impact.") tells neither searchers nor AI tools what the page sells.
- **Title is clear out of context.** "Content Planning" is vague in search results; "Social Media Content Planning" is not.
- **Direct answer** of 40-60 words: what is offered, for whom and where.
- **Hub pages help people choose**, for example with a table of goal, service to start with and reason. A grid of names is thin content.
- **Buying questions are answered**: cost, time to results, what is included, who does the work, what is not guaranteed. If prices are not public, explain how a quote is worked out.
- **Real `<a href>` links** join hub, service and related pages. In React and similar apps, look for `<button onClick>` navigation, which crawlers do not follow.
- **Location only where it is true and useful**, usually on the main pages. Do not add the city to every service page.
- **Similar services have a stated difference**, or they compete with each other.
- **Proof**: real work, named clients with permission, verifiable results. List it as missing if there is none.
- **Facts agree across the site**: email, phone, address and service names in the footer, contact page, schema and chatbot.
- **Visible FAQs and FAQ schema come from the same data**, so they cannot drift apart.

When the source code is available, find which file supplies the live copy before editing, as old components may no longer be used. Keep a keyword map in the project and update it with each change.
