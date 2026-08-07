---
id: V12
title: "CMS Foundation"
locale: en
status: baseline
owner: Content
version: 1.0.0
counterpart: "../fa/V12-cms-foundation.md"
---
# V12 — CMS Foundation
## Purpose/scope/actors
Own localized pages, blog, landing content, banners, FAQ, media references, workflow, preview, scheduling, and revision history; product facts remain Catalog-owned. Authors draft, reviewers approve, publishers schedule, visitors consume.
## Requirements/rules
- **DOM-12-FR-001:** Content MUST support draft/review/approved/scheduled/published/archived with immutable revisions.
- **DOM-12-FR-002:** Preview MUST be authenticated, non-indexable, expiring, and render the selected revision.
- **DOM-12-BR-001:** Publishing requires locale, owner, canonical metadata, accessibility fields, and sanitized content.
## Data/API/security/observability
Store structured blocks and media IDs; uploads quarantine/scan. API supports optimistic edits and cache invalidation. Track publish latency, broken references, sanitizer rejection, cache lag, and scheduled-job age.
## Failure/verification
Concurrent edit→409; failed schedule remains pending/alerted; missing media blocks publish; invalid HTML sanitizes/rejects. Verify workflow, permission, XSS, revision restore, scheduling replay, and SEO rendering.
## Acceptance
- **DOM-12-AC-001:** 100% published entries have approved revision, required locale/SEO/a11y metadata, and audit trail.
- **DOM-12-AC-002:** Replayed scheduler publishes once and public cache reflects change within 60 seconds.
## Dependencies/traceability
V06–V09, V15, V19. FR-001→workflow tests; FR-002→preview security.
