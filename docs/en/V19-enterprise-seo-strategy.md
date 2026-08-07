---
id: V19
title: "Enterprise SEO Strategy"
locale: en
status: baseline
owner: Growth & Web
version: 1.0.0
counterpart: "../fa/V19-enterprise-seo-strategy.md"
---
# V19 — Enterprise SEO Strategy

## Purpose and outcomes
Make valuable public Persian/English content discoverable without index bloat, duplicate intent, private-data exposure, or fragile crawler assumptions.

## Scope and actors
**In:** product, category, brand, collection, blog, project, landing templates; canonicals, hreflang, sitemaps, structured data, pagination, redirects, rendering, and curated filters. **Out:** search, cart, checkout, account, admin, preview, and arbitrary filter combinations, which are non-indexable. Editors curate intent; engineers render; SEO owners approve indexability; crawlers consume crawlable HTML.

## Functional requirements
- **QLT-19-FR-001:** Canonical public routes MUST be `/products/{slug}`, `/categories/{slug}`, `/brands/{slug}`, `/collections/{slug}`, `/blog/{slug}`, and `/projects/{slug}` with self-canonical, status, locale alternate, and sitemap policy.
- **QLT-19-FR-002:** Filter pages MUST be indexable only when explicitly curated with unique search intent, stable URL, original title/content, inventory threshold, self-canonical, internal links, and owner review; arbitrary parameters MUST canonicalize or noindex according to policy.
- **QLT-19-FR-003:** Pagination MUST expose crawlable `<a href>` links and self-canonical page URLs. It MUST NOT depend on `rel="next"`/`rel="prev"` because Google no longer uses those hints for indexing.
- **QLT-19-FR-004:** Structured data MUST match visible authoritative content and omit unavailable/unknown claims.

## Business rules
- **QLT-19-BR-001:** Redirects preserve one canonical hop; deleted content returns 410 or mapped replacement by intent, never blanket-home redirects.
- **QLT-19-BR-002:** Locale alternates are reciprocal; unavailable translations are not fabricated.

## Data/API/security/observability
SEO fields are versioned CMS/catalog data with validation and audit. SSR returns meaningful content without client execution. Private/query/session identifiers never enter sitemap, canonical, analytics URL, or cache. Monitor indexed-vs-submitted, crawl errors, canonical mismatch, soft 404, rich-result validity, template Core Web Vitals, and organic conversion by approved dimensions.

## Failure modes
Zero inventory follows explicit retain/noindex policy; duplicate filter intent consolidates; malformed schema is omitted rather than misleading; pagination gaps alert; accidental noindex/canonical changes block deployment.

## Verification
Rendered HTML tests, crawler link traversal, sitemap/canonical/hreflang graph checks, schema validators, robots/noindex tests, redirect chains, log sampling, Search Console review, and Core Web Vitals field data.

## Measurable acceptance criteria
- **QLT-19-AC-001:** 100% sampled indexable URLs have 200 status, self-canonical, reciprocal valid hreflang where translation exists, and no blocked resource needed for primary content.
- **QLT-19-AC-002:** 100% indexable filter URLs appear in the curated registry; random uncurated combinations are non-indexable in automated tests.
- **QLT-19-AC-003:** Every paginated item is reachable through crawlable links from page one in the tested graph; no test relies on `rel=next/prev`.
- **QLT-19-AC-004:** Eligible key templates meet p75 field LCP ≤2.5s, INP ≤200ms, and CLS ≤0.1, segmented by template/device over 28 days.

## Dependencies and traceability
Depends on V06–V07, V09, V12–V13, V18. FR-001→template/sitemap tests; FR-002→curation registry; FR-003→crawler graph; FR-004→schema validation.
