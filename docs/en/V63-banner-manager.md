---
id: V63
title: "Banner Manager"
locale: en
status: baseline
owner: Merchandising
version: 1.0.0
counterpart: "../fa/V63-banner-manager.md"
---
# V63 — Banner Manager
## Purpose
Govern localized promotional placements across channels.
## Scope / non-goals
Includes creatives, slots, targeting, priority, schedules and click destinations; excludes ad-network bidding and behavioral profiles.
## Roles
Merchandiser drafts; Designer supplies assets; Editor approves; Publisher schedules; Analyst views consented performance; Admin configures slots.
## Lifecycle
`draft → review → approved → scheduled → active → expired|paused → archived`; activation snapshots all rules.
## Requirements
- **CMS-63-FR-001:** Banners MUST declare slot, locale, breakpoint assets, alt text and safe destination.
- **CMS-63-FR-002:** The system MUST reject overlapping exclusivity and invalid schedule ranges.
- **CMS-63-FR-003:** Selection MUST be deterministic by eligibility, priority and stable tie-breaker.
- **CMS-63-FR-004:** Preview MUST show cropping, RTL placement, destination and audience conditions.
- **CMS-63-FR-005:** Activation MUST be atomic and cache invalidation idempotent.
- **CMS-63-FR-006:** Impression/click events MUST deduplicate by placement token and respect analytics consent.
## Business and data rules
- **CMS-63-BR-001:** Ineligible, expired or unapproved banners never render; server time and rules are authoritative.
- Store immutable activation versions; targeting attributes must be allow-listed and must not expose PII.
## APIs
`GET /api/v1/banner-slots/{key}` returns eligible content; admin CRUD/approve/schedule endpoints under `/api/v1/admin/banners`; mutations require `If-Match`.
## Security and privacy
RBAC, URL allow-listing, upload scanning and SVG sanitization apply. No sensitive-trait targeting. PII is excluded from events/logs; non-essential analytics requires consent, supports revocation and retention deletion.
## Observability
Track fill rate, selection latency, invalid destinations, asset errors, activation lag and event deduplication by slot/version.
## Failure modes
Rule error falls back to configured default; CDN failure uses accessible fallback; schedule worker retries; invalid destination blocks approval; stale update returns `412`.
## Tests
Rule/property, overlap/concurrency, RBAC, sanitizer, responsive RTL/a11y, consent and event-deduplication tests.
## Measurable acceptance
- **CMS-63-AC-001:** 100% of active banners are approved and within schedule.
- **CMS-63-AC-002:** Slot selection is under 100 ms at p95 excluding CDN.
- **CMS-63-AC-003:** Duplicate impression rate remains below 0.1% in replay tests.
