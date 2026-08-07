---
id: V65
title: "SEO Manager"
locale: en
status: baseline
owner: Search Growth
version: 1.0.0
counterpart: "../fa/V65-seo-manager.md"
---
# V65 — SEO Manager
## Purpose
Govern technically correct, localized search discoverability without promising rankings.
## Scope / non-goals
Includes metadata, canonicalization, robots directives, redirects, hreflang, sitemaps, structured data and audits. Excludes paid search and ranking guarantees.
## Roles
SEO Manager defines policy; Editor supplies content; Publisher releases; Developer owns templates; Analyst reads consent-safe search data; Admin controls access.
## Lifecycle
`draft → validated → approved → active → superseded`; redirects are `proposed → tested → active → retired`.
## Requirements
- **CMS-65-FR-001:** Every indexable URL MUST emit one absolute self-canonical in server-rendered HTML; canonical is a signal, not an access control.
- **CMS-65-FR-002:** Locale alternates MUST use valid language/region codes, be reciprocal and include `x-default` only for a real fallback page.
- **CMS-65-FR-003:** `robots.txt` MUST control crawling, while `noindex` uses robots meta or `X-Robots-Tag`; blocked URLs MUST NOT rely on `noindex`.
- **CMS-65-FR-004:** XML sitemaps MUST contain canonical indexable 200 URLs only, use accurate meaningful `lastmod`, and split before 50,000 URLs or 50 MB uncompressed.
- **CMS-65-FR-005:** Redirects MUST detect loops/chains and use permanent status only for intended durable moves; removed content uses `404` or `410`.
- **CMS-65-FR-006:** Structured data MUST match visible content and current supported schema guidance; invalid markup MUST block release where required.
## Business and data rules
- **CMS-65-BR-001:** Search/filter/account/cart/checkout/admin URLs default to non-indexable; curated facets require unique intent and explicit approval.
- Pagination uses crawlable `<a href>` links and self-canonicals; do not depend on `rel=next/prev`. Persist policy versions and audit overrides.
## APIs
Public metadata/sitemap/robots endpoints plus `/api/v1/admin/seo/policies`, `/redirects`, `/audits`; preview returns rendered head and validation findings; updates use `If-Match`.
## Security and privacy
Prevent open redirects, header injection and unauthorized site-wide changes; require step-up for bulk redirects. PII MUST never enter URLs, sitemaps or search analytics. Analytics consent governs first-party behavior data; Search Console aggregate data is access-limited, retained and export-audited.
## Observability
Monitor indexed-template eligibility, sitemap fetch/status, redirect loops, canonical/hreflang drift, structured-data errors, crawl 5xx and field Core Web Vitals (LCP, INP, CLS).
## Failure modes
Invalid rule fails closed before publish; sitemap generation serves last good version; redirect loop is rejected; audit provider outage marks data stale; renderer mismatch alerts.
## Tests
Golden rendered-head tests, crawler integration, status/redirect graph, sitemap limits, hreflang reciprocity, structured-data validation, RBAC and privacy tests.
## Measurable acceptance
- **CMS-65-AC-001:** 100% of sampled indexable pages return 200, one canonical and no `noindex`.
- **CMS-65-AC-002:** Sitemap/canonical/hreflang drift is detected within 30 minutes.
- **CMS-65-AC-003:** No redirect chain exceeds one hop in the release test corpus.
