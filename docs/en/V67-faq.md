---
id: V67
title: "FAQ"
locale: en
status: baseline
owner: Customer Content
version: 1.0.0
counterpart: "../fa/V67-faq.md"
---
# V67 — FAQ
## Purpose
Publish accurate, searchable answers with clear ownership and review dates.
## Scope / non-goals
Includes questions, answers, categories, locale links, ordering and feedback; excludes case-specific support and unreviewed AI answers.
## Roles
Reader browses; Author drafts; Subject Owner verifies; Editor localizes; Publisher releases; Admin manages policy.
## Lifecycle
`draft → subject_review → approved → published → stale → archived`; material edits create a revision.
## Requirements
- **CMS-67-FR-001:** Each answer MUST have owner, locale, source, review date and stable ID.
- **CMS-67-FR-002:** Search MUST normalize Persian/English safely and return deterministic ranked results.
- **CMS-67-FR-003:** Editors MUST link equivalents without requiring every answer to have a translation.
- **CMS-67-FR-004:** Stale or expired answers MUST be visibly flagged and excluded where policy requires.
- **CMS-67-FR-005:** Reordering MUST be atomic and resolve duplicate positions deterministically.
- **CMS-67-FR-006:** Feedback MUST be rate-limited, consent-aware and must not solicit free-text PII by default.
## Business and data rules
- **CMS-67-BR-001:** Only subject-approved revisions publish; legal/safety answers require named specialist approval.
- FAQ structured data is emitted only where eligible and must match visible content; it does not guarantee a rich result.
## APIs
`GET /api/v1/faqs`, `/faqs/{id}`; admin CRUD/review/publish/reorder endpoints; optional feedback POST uses deduplication token.
## Security and privacy
Sanitize content, apply RBAC and audit approvals. PII is prohibited in public answers and minimized in feedback. Analytics/feedback identifiers require applicable consent, revocation and retention controls.
## Observability
Track stale content, zero-result searches, feedback abuse, publish failures and structured-data validity.
## Failure modes
Search outage falls back to categories; stale edit `412`; invalid markup `422`; missing translation stays explicit; feedback outage never blocks reading.
## Tests
Lifecycle/RBAC, ranking, RTL/a11y, sanitizer, concurrency, structured-data parity, consent and retention tests.
## Measurable acceptance
- **CMS-67-AC-001:** 100% of published answers have a non-expired review owner/date.
- **CMS-67-AC-002:** Search responds within 300 ms at p95 on the reference corpus.
- **CMS-67-AC-003:** Structured-data text matches visible answers in all release samples.
