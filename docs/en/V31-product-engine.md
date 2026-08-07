---
id: V31
title: Product Engine
language: en
status: specification
version: 1.0
counterpart: "../fa/V31-product-engine.md"
---
# Product Engine
## Scope and non-goals
Defines canonical product records, content, classification links, publication, search projection, and archival. Variant-specific stock, transactional prices, and order processing are excluded.
## Actors
Catalog manager, merchandiser, dealer, customer, product service, search indexer, and auditor.
## Domain model and lifecycle
`Product`, `ProductRevision`, `LocalizedContent`, `MediaAsset`, `ClassificationLink`, and `Publication`. Lifecycle is `draft → review → active → suspended → archived`.
```mermaid
stateDiagram-v2
  Draft --> Review: submit
  Review --> Draft: reject
  Review --> Active: approve
  Active --> Suspended
  Suspended --> Active
  Active --> Archived
```
## Functional requirements
- **V31-FR-01** Products shall have immutable IDs and unique normalized business codes within the catalog.
- **V31-FR-02** Draft revisions shall validate required content, brand/category/family links, media, and locale rules.
- **V31-FR-03** Publication shall require approval and atomically activate one revision.
- **V31-FR-04** Active products shall expose only approved localized content with explicit fallback.
- **V31-FR-05** Product updates shall emit versioned events for search, cache, and downstream projections.
- **V31-FR-06** Archival shall prevent new commercial use while preserving historical references.
- **V31-FR-07** Bulk import shall support dry-run, row diagnostics, idempotency, and partial-result reporting.
- **V31-FR-08** Duplicate detection shall identify candidate products without automatic destructive merging.
## Business invariants
One active revision per product; immutable identity/business-code history; active products reference active valid classifications; archived products remain resolvable for historical transactions.
## API and data impact
Provide product CRUD/revisions, validation, approval/publication, localization/media links, bulk jobs, search reads, and archival APIs. Persist canonical fields, version, workflow actor/reason, and projection status.
## Security and privacy
Enforce catalog permissions and tenant/catalog boundaries, sanitize rich text, scan media, validate URLs, audit publication, and prevent unapproved supplier data exposure.
## Reliability and observability
Measure publish latency, validation failures, projection lag, stale reads, import errors, orphan links, and search parity. Use outbox events, idempotent projections, and repair/reindex jobs.
## Failure modes
Projection outage preserves committed product and retries; concurrent revision gets conflict; invalid classification blocks publish; missing locale uses declared fallback; media failure prevents activation when required.
## Tests
Test workflow, uniqueness races, validation, localization, sanitization, approval separation, event idempotency, archival references, bulk imports, search reconciliation, and load.
## Measurable acceptance criteria
- **V31-AC-01** 99% of publications appear in read/search projections within 60 seconds.
- **V31-AC-02** Zero active products violate required classification/content rules.
- **V31-AC-03** Duplicate import retries create no additional products.
- **V31-AC-04** 100% of publications record revision, approver, reason, and correlation ID.
