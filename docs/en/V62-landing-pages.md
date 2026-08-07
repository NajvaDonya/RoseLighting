---
id: V62
title: "Landing Pages"
locale: en
status: baseline
owner: Growth Content
version: 1.0.0
counterpart: "../fa/V62-landing-pages.md"
---
# V62 — Landing Pages
## Purpose
Enable governed, measurable campaign pages without code deployment.
## Scope / non-goals
Includes component composition, localization, preview, experiments, scheduling and SEO. Excludes arbitrary JavaScript and checkout logic.
## Roles
Marketer composes; Designer governs blocks; Editor reviews; Publisher releases; Analyst reads consented results; Administrator controls access.
## Lifecycle
`draft → review → approved → scheduled|live → paused → archived`; each release pins content, experiment and tracking versions.
## Requirements
- **CMS-62-FR-001:** Pages MUST use allow-listed, schema-validated components and semantic heading order.
- **CMS-62-FR-002:** Each locale MUST have an independent slug, metadata and explicit alternate relationship.
- **CMS-62-FR-003:** Preview MUST support device sizes, RTL, audience rules and scheduled state.
- **CMS-62-FR-004:** Publishing MUST atomically release a version and invalidate affected cache tags.
- **CMS-62-FR-005:** Experiments MUST predeclare hypothesis, allocation, primary metric and stopping rule.
- **CMS-62-FR-006:** Forms and CTAs MUST preserve campaign attribution only under applicable consent.
## Business and data rules
- **CMS-62-BR-001:** One active page version and experiment assignment exist per visitor/page; server assignment is authoritative.
- Persist immutable releases; validate date ranges; never personalize shared-cache responses with PII.
## APIs
Public `GET /api/v1/landing-pages/{slug}`; admin CRUD, preview, approve, publish and experiment endpoints under `/api/v1/admin/landing-pages`; use `If-Match`.
## Security and privacy
Sanitize rich content, block script injection, scan assets and apply least privilege. PII is prohibited in URLs/events. Non-essential analytics and experiment storage require consent; revocation and deletion propagate to identifiers and exports.
## Observability
Measure render p75 LCP/INP/CLS, publish latency, cache purge failures, allocation skew and consent drop-off by release.
## Failure modes
Invalid component returns `422`; stale edit `412`; allocation service failure serves control; publish failure leaves prior release live; missing locale returns explicit `404`.
## Tests
Schema/property tests, RBAC and concurrency API tests, RTL/a11y/visual E2E, Core Web Vitals budget, experiment allocation and consent tests.
## Measurable acceptance
- **CMS-62-AC-001:** 100% of live pages resolve to an approved immutable release.
- **CMS-62-AC-002:** Cache invalidation completes within 60 seconds at p95.
- **CMS-62-AC-003:** Experiment sample-ratio mismatch alerts within 15 minutes and no event is emitted before required consent.
