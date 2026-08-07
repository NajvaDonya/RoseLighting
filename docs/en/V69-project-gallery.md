---
id: V69
title: "Project Gallery"
locale: en
status: baseline
owner: Brand Content
version: 1.0.0
counterpart: "../fa/V69-project-gallery.md"
---
# V69 — Project Gallery
## Purpose
Showcase approved projects with performant media and verifiable usage rights.
## Scope / non-goals
Includes project stories, media, products, locations at safe granularity, filters and SEO; excludes customer-private project workspaces.
## Roles
Contributor submits; Rights Owner consents; Editor curates; Publisher releases; Visitor browses; Administrator governs taxonomy.
## Lifecycle
`draft → rights_review → editorial_review → approved → published → expired|archived`; rights revocation triggers withdrawal.
## Requirements
- **CMS-69-FR-001:** Projects MUST record locale, owner, rights evidence, expiry and stable identity.
- **CMS-69-FR-002:** Media MUST reference scanned library assets with alt text, focal point and responsive variants.
- **CMS-69-FR-003:** Exact private addresses and identifying metadata MUST NOT be public by default.
- **CMS-69-FR-004:** Product links MUST resolve current availability without rewriting the publication snapshot.
- **CMS-69-FR-005:** Filters MUST be crawl-governed, deterministic and encoded in accessible URLs where public.
- **CMS-69-FR-006:** Rights revocation MUST remove delivery and invalidate caches within the configured SLA.
## Business and data rules
- **CMS-69-BR-001:** Publication requires valid rights for every asset and named-project attribution.
- Store immutable release, safe location level, rights source and linked-product IDs; expired rights override schedule.
## APIs
`GET /api/v1/projects`, `/projects/{slug}`; admin CRUD/rights/review/publish endpoints; rights webhook/command is idempotent.
## Security and privacy
RBAC, upload controls and audit apply. Faces, names, interiors and geolocation are PII requiring documented purpose/consent and retention. Analytics requires applicable consent and uses pseudonymous IDs; deletion/revocation propagates to search/CDN/export.
## Observability
Track rights expiry, withdrawal SLA, broken product links, media errors, cache purge and gallery latency.
## Failure modes
Missing rights blocks publish; asset outage shows accessible fallback; revocation queue retries; stale product is labeled/unlinked; invalid filter returns `400`.
## Tests
Rights/lifecycle, privacy redaction, RBAC, media/RTL/a11y, filter/SEO, revocation propagation and cache tests.
## Measurable acceptance
- **CMS-69-AC-001:** 100% of published media has unexpired rights evidence.
- **CMS-69-AC-002:** Revoked assets stop public delivery within 15 minutes at p95.
- **CMS-69-AC-003:** Gallery pages meet agreed p75 LCP/INP/CLS budgets on field data.
