---
id: V68
title: "Static Pages"
locale: en
status: baseline
owner: Corporate Content
version: 1.0.0
counterpart: "../fa/V68-static-pages.md"
---
# V68 — Static Pages
## Purpose
Manage durable corporate, legal and informational pages with controlled releases.
## Scope / non-goals
Includes localized routes, blocks, revisions, scheduling, redirects and legal acknowledgements; excludes application screens and arbitrary scripts.
## Roles
Author drafts; Legal/Subject Owner approves; Editor localizes; Publisher releases; Administrator configures protected routes.
## Lifecycle
`draft → review → approved → scheduled|published → superseded → archived`; legal versions remain immutable.
## Requirements
- **CMS-68-FR-001:** Pages MUST have stable identity, locale-scoped route and revision history.
- **CMS-68-FR-002:** Protected system routes MUST NOT be shadowed by editor-created pages.
- **CMS-68-FR-003:** Preview MUST render final RTL, accessibility, metadata and link state.
- **CMS-68-FR-004:** Legal pages MUST record effective date, approver and acknowledgement requirement.
- **CMS-68-FR-005:** Publishing MUST atomically activate one revision and invalidate route caches.
- **CMS-68-FR-006:** Route changes MUST require an explicit redirect, replacement or `410` decision.
## Business and data rules
- **CMS-68-BR-001:** Only approved revisions publish; prior legal text and acceptance evidence are never overwritten.
- Links are validated; timestamps use UTC; canonical/indexability policy is explicit per page.
## APIs
`GET /api/v1/pages/{path}`; admin CRUD/preview/review/publish endpoints under `/api/v1/admin/pages`; acknowledgement endpoint stores policy version and actor.
## Security and privacy
RBAC, sanitization, CSP and audit apply; legal bulk changes require step-up. PII is limited to acknowledgement evidence and encrypted. Analytics requires applicable consent and excludes sensitive/legal acceptance payloads.
## Observability
Track broken links, publish/cache lag, 404/redirect drift, stale legal reviews and acknowledgement failures.
## Failure modes
Protected route conflict `409`; stale edit `412`; invalid links warn/block by policy; publish failure retains prior version; locale absence returns explicit state.
## Tests
Route/property, RBAC, sanitizer, legal-version immutability, RTL/a11y, SEO metadata, redirect and acknowledgement tests.
## Measurable acceptance
- **CMS-68-AC-001:** 100% of live pages map to one approved revision.
- **CMS-68-AC-002:** Published changes reach public routes within 60 seconds at p95.
- **CMS-68-AC-003:** Legal acceptance records resolve to the exact immutable text version.
