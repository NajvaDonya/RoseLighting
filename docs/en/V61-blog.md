---
id: V61
title: "Blog"
locale: en
status: baseline
owner: Content Platform
version: 1.0.0
counterpart: "../fa/V61-blog.md"
---
# V61 — Blog
## Purpose
Provide an auditable bilingual publishing system for discoverable editorial content.
## Scope / non-goals
Includes posts, authors, categories, tags, previews, scheduling, feeds and SEO. Excludes comments, paywalls and arbitrary executable embeds.
## Roles
Reader views; Author drafts; Editor reviews; Publisher releases; SEO Manager controls discoverability; Administrator configures policy.
## Lifecycle
`draft → in_review → approved → scheduled|published → archived`; rejection returns to `draft`; publication creates an immutable revision.
## Requirements
- **CMS-61-FR-001:** Authors MUST create locale-linked posts with stable IDs, unique locale-scoped slugs and revision history.
- **CMS-61-FR-002:** Editors MUST preview responsive, RTL and final metadata output before approval.
- **CMS-61-FR-003:** Publishers MUST schedule by IANA time zone; workers MUST publish exactly once.
- **CMS-61-FR-004:** Published posts MUST expose author, dates, breadcrumbs and sanitized structured content.
- **CMS-61-FR-005:** Category, tag, author and feed pages MUST use cursor pagination and deterministic ordering.
- **CMS-61-FR-006:** Unpublishing MUST preserve audit history and return an explicit redirect, gone or replacement policy.
## Business and data rules
- **CMS-61-BR-001:** Only approved revisions publish; slug reuse is forbidden while redirects or retained records exist.
- Store UTC timestamps, locale, canonical URL, consent-safe attribution and immutable publication snapshots.
## APIs
`GET /api/v1/blog/posts`, `GET /api/v1/blog/posts/{slug}`, and authorized CRUD/review/schedule commands under `/api/v1/admin/blog`; mutations use `If-Match` and idempotency keys.
## Security and privacy
Deny-by-default RBAC, HTML sanitization, CSP-compatible embeds and upload scanning apply. PII MUST be minimized and excluded from URLs/logs. Analytics fires only under applicable consent; revocation stops non-essential collection and identifiers follow retention/deletion policy.
## Observability
Track publish-job lag, failures, cache invalidations, 404s, indexability drift and feed freshness with traceable revision IDs.
## Failure modes
Slug conflict returns `409`; invalid markup returns `422`; scheduler outage retains `scheduled` state and retries safely; cache failure serves authoritative content; missing translation never silently substitutes.
## Tests
Unit lifecycle/slug tests; API RBAC/concurrency/idempotency tests; sanitizer abuse tests; RTL/a11y E2E; sitemap, canonical, structured-data and scheduled-publication integration tests.
## Measurable acceptance
- **CMS-61-AC-001:** 100% of sampled publications have an approved revision and audit actor.
- **CMS-61-AC-002:** Scheduled posts become public within 60 seconds at p95 with zero duplicate publication events.
- **CMS-61-AC-003:** Public templates pass WCAG 2.2 AA automated gates and contain one self-referential canonical.
