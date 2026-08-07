---
id: V33
title: Brand Engine
language: en
status: specification
version: 1.0
counterpart: "../fa/V33-brand-engine.md"
---
# Brand Engine
## Scope and non-goals
Defines brand identity, localization, assets, aliases, approval, merge, and archival. Trademark adjudication, advertising campaigns, and product editing are excluded.
## Actors
Catalog manager, legal reviewer, merchandiser, product engine, search consumer, and auditor.
## Domain model and lifecycle
`Brand`, `BrandRevision`, `BrandAlias`, `BrandAsset`, and `MergeRecord`. Lifecycle is `draft → review → active → suspended → merged|archived`.
```mermaid
stateDiagram-v2
  Draft --> Review
  Review --> Active: approve
  Review --> Draft: reject
  Active --> Suspended
  Active --> Merged: canonicalize
  Active --> Archived
```
## Functional requirements
- **V33-FR-01** Brands shall have immutable IDs and unique normalized canonical names within a catalog.
- **V33-FR-02** Localized names, descriptions, aliases, and assets shall be versioned and validated.
- **V33-FR-03** Activation shall require review of duplicate candidates and legal metadata where configured.
- **V33-FR-04** Alias resolution shall be deterministic and never create alias chains or cycles.
- **V33-FR-05** Merge shall preview affected products, redirect source IDs, and preserve history.
- **V33-FR-06** Suspended brands shall block new assignments while retaining existing historical links.
- **V33-FR-07** Asset uploads shall enforce type, dimensions, malware scan, rights metadata, and accessible text.
- **V33-FR-08** Changes shall emit idempotent versioned events to product/search consumers.
## Business invariants
One canonical active brand per merged set; normalized active names are unique; aliases resolve directly to canonical IDs; source records are never hard-deleted after merge; active products resolve a valid brand.
## API and data impact
Provide brand revisions, aliases, assets, duplicate search, approve/suspend, merge preview/execute, resolve, archive, and event APIs. Persist redirects and immutable merge evidence.
## Security and privacy
Restrict legal/merge actions, scan and isolate uploads, sanitize text, authorize catalog scope, audit before/after and reason, and avoid exposing private legal notes publicly.
## Reliability and observability
Track duplicate candidates, asset failures, merge progress, unresolved redirects, projection lag, and product-brand parity. Execute merges as resumable idempotent jobs with outbox events.
## Failure modes
Concurrent rename conflicts; asset scan failure quarantines file; merge consumer outage retries; merge cycle is rejected; legal hold prevents archival; missing locale uses declared fallback.
## Tests
Test normalization/uniqueness, alias cycles, merge idempotency/rollback boundary, permissions, asset validation, localization, redirects, event replay, affected-product reconciliation, and load.
## Measurable acceptance criteria
- **V33-AC-01** 100% of merged source IDs resolve to the canonical brand.
- **V33-AC-02** No active normalized-name duplicates pass publication.
- **V33-AC-03** 99% of brand changes reach search/product projections within 60 seconds.
- **V33-AC-04** Merge retries create no duplicate redirects or product updates.
