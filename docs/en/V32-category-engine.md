---
id: V32
title: Category Engine
language: en
status: specification
version: 1.0
counterpart: "../fa/V32-category-engine.md"
---
# Category Engine
## Scope and non-goals
Defines hierarchical categories, localized labels, attribute policies, ordering, publication, and moves. Product editing, recommendations, and price rules are excluded.
## Actors
Catalog administrator, merchandiser, product engine, navigation/search consumer, and auditor.
## Domain model and lifecycle
`Category`, `CategoryRevision`, `ParentLink`, `CategoryAttributeRule`, and `PathProjection`. Lifecycle is `draft → active → hidden → archived`; structural changes publish as versioned tree snapshots.
```mermaid
sequenceDiagram
  Admin->>Category: propose move
  Category->>Category: detect cycle + affected products
  Category-->>Admin: impact preview
  Admin->>Category: approve version
  Category-->>Consumers: tree-version event
```
## Functional requirements
- **V32-FR-01** Categories shall have immutable IDs and unique sibling slugs per locale/canonical namespace.
- **V32-FR-02** Parent changes shall reject cycles, excessive depth, and cross-catalog links.
- **V32-FR-03** Administrators shall preview descendant paths and product impact before structural publication.
- **V32-FR-04** One atomic tree version shall define parentage, order, visibility, and localized labels.
- **V32-FR-05** Attribute rules shall inherit deterministically and report conflicts before publication.
- **V32-FR-06** Hidden categories shall be absent from navigation but remain addressable to authorized editors.
- **V32-FR-07** Archival shall require no active children and a migration decision for assigned products.
- **V32-FR-08** Consumers shall obtain versioned trees and incremental change events.
## Business invariants
The active tree is acyclic; every non-root active category has one active parent; sibling order is deterministic; archived categories cannot receive products; active paths resolve uniquely.
## API and data impact
Provide category revision, move/impact, validate/publish, tree/path, attribute-policy, reorder, hide/archive, and change-feed APIs. Store closure/path projections with tree version.
## Security and privacy
Restrict structural publication, tenant/catalog scope every query, sanitize labels/descriptions, audit moves and policy changes, and avoid leaking hidden commercial taxonomy.
## Reliability and observability
Measure publish/projection lag, cycle rejections, orphan count, path parity, consumer version age, and affected-product reconciliation. Build snapshots transactionally and retain rollback versions.
## Failure modes
Concurrent moves conflict by tree version; projection failure keeps prior version active; orphan attempt is rejected; locale collision blocks publish; large moves run as resumable validated jobs.
## Tests
Property-test acyclicity and paths; test deep trees, move races, inheritance conflicts, localization, hidden/archive rules, atomic publication, rollback, event replay, and large-tree load.
## Measurable acceptance criteria
- **V32-AC-01** Published trees contain zero cycles or active orphans.
- **V32-AC-02** 99% of consumers observe a tree publication within 60 seconds.
- **V32-AC-03** p95 path lookup is ≤100 ms at target catalog size.
- **V32-AC-04** Impact preview and committed move identify the same affected set in conformance tests.
