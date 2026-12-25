# Schema markup (JSON-LD)

## Process

1. Read the page and any JSON-LD already there. Extend it instead of adding a duplicate.
2. Pick the type by what the page mainly is.
3. Fill values only from visible page content or facts the user gives. Omit unknown optional fields. If a needed value is missing, use an obvious `REPLACE_...` marker and list it for the user; never publish with one left in.
4. Parse the JSON to confirm it is valid, then ask the user to run the [Rich Results Test](https://search.google.com/test/rich-results) and [validator.schema.org](https://validator.schema.org) if you cannot.

| Page | Type |
|---|---|
| Homepage | `Organization` or a `LocalBusiness` subtype, plus `WebSite` |
| Blog post | `BlogPosting` or `Article` |
| Product | `Product` with `Offer` |
| Service page | `Service` with `provider` (no dedicated Google rich result) |
| Q&A section | `FAQPage` |
| Inner pages | `BreadcrumbList` |
| Job page | `JobPosting` |

## Traps

- Fake or unseen reviews and ratings can bring a manual action. A business's own reviews placed on its own `LocalBusiness` or `Organization` markup do not qualify for stars.
- Google has heavily restricted FAQ rich results since 2023 and has retired HowTo ones. FAQ markup is still valid schema, but do not sell it as a way to get extra search space. Check the current docs.
- Schema helps machines understand a page. It is not a direct ranking boost, nor proven to earn AI citations.
- Use absolute URLs, ISO 8601 dates with timezone, ISO 4217 currency (`INR`), and a stable `@id` to link entities.
- Escape `<` as `\u003c` when injecting JSON-LD from code, so content cannot close the script tag.
- Prefer server-rendered or prerendered output, so crawlers that skip JavaScript also see it.

## Templates

Wrap each in `<script type="application/ld+json">…</script>`.

Article:
```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "REPLACE_TITLE",
  "description": "REPLACE_SUMMARY",
  "image": ["https://example.com/image.jpg"],
  "datePublished": "2026-01-15T09:00:00+05:30",
  "dateModified": "2026-01-20T09:00:00+05:30",
  "author": {"@type": "Person", "name": "REPLACE_AUTHOR", "url": "https://example.com/team/author"},
  "publisher": {"@id": "https://example.com/#organization"},
  "mainEntityOfPage": "https://example.com/blog/post"
}
```

Define the `#organization` entity in the same page's JSON-LD, as `@id` links are not reliably followed across pages.

Product:
```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "REPLACE_NAME",
  "image": ["https://example.com/product.jpg"],
  "description": "REPLACE_DESCRIPTION",
  "sku": "REPLACE_SKU",
  "brand": {"@type": "Brand", "name": "REPLACE_BRAND"},
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/product",
    "price": "REPLACE_PRICE",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock"
  }
}
```

FAQ (questions and answers must be visible on the page):
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "REPLACE_QUESTION",
    "acceptedAnswer": {"@type": "Answer", "text": "REPLACE_ANSWER"}
  }]
}
```

Local business (use the closest subtype, such as `Dentist` or `Restaurant`):
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://example.com/#organization",
  "name": "REPLACE_NAME",
  "url": "https://example.com/",
  "image": "https://example.com/storefront.jpg",
  "telephone": "+91REPLACE_PHONE",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "REPLACE_STREET",
    "addressLocality": "REPLACE_CITY",
    "addressRegion": "Tamil Nadu",
    "postalCode": "REPLACE_PIN",
    "addressCountry": "IN"
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "09:00",
    "closes": "18:00"
  }],
  "sameAs": ["REPLACE_SOCIAL_PROFILE_URL"]
}
```
The hours, region and availability above are examples too. Replace them with real values.
