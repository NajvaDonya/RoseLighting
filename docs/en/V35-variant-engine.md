---
id: V35
title: Variant Engine
language: en
status: specification
version: 1.0
counterpart: "../fa/V35-variant-engine.md"
---
# Variant Engine
## Scope and non-goals
Defines sellable variants, option axes, combinations, SKUs, identifiers, activation, and retirement. Inventory quantities, prices, and order reservation are excluded.
## Actors
Catalog editor, product engine, inventory engine, pricing engine, storefront, and auditor.
## Domain model and lifecycle
`Variant`, `OptionAxis`, `OptionValue`, `CombinationKey`, `SKU`, and `ExternalIdentifier`. Lifecycle is `draft → active → suspended → retired`.
```mermaid
stateDiagram-v2
  Draft --> Active: validate + publish
  Active --> Suspended: temporary stop
  Suspended --> Active
  Active --> Retired: permanent
  Retired --> [*]
```
## Functional requirements
- **V35-FR-01** Variants shall have immutable IDs and globally/catalog-unique normalized SKUs as configured.
- **V35-FR-02** Option axes and values shall be typed, ordered, localized, and inherited from valid product/family definitions.
- **V35-FR-03** A product shall reject duplicate normalized option combinations.
- **V35-FR-04** Combination generation shall preview count, conflicts, and destructive removals before applying.
- **V35-FR-05** Activation shall require valid SKU, complete required options, active parent product, and downstream readiness.
- **V35-FR-06** External identifiers shall validate format, issuer scope, uniqueness, and effective dates.
- **V35-FR-07** Retirement shall block new sales while preserving historical order references and redirects.
- **V35-FR-08** Every change shall emit versioned idempotent events for inventory, pricing, and search.
## Business invariants
One variant per normalized combination per product; SKU and governed external identifiers are unique; retired variants never reactivate; option values conform to axes; parent archival prevents activation.
## API and data impact
Provide variant CRUD/bulk generation, option schema, validate/publish, identifier, suspend/retire, resolve, and event APIs. Persist normalized combination hashes, versions, readiness, and lifecycle evidence.
## Security and privacy
Enforce catalog permissions and tenant scope, validate imports, audit identifier/lifecycle changes, sanitize localized labels, and prevent supplier-only identifiers from public responses.
## Reliability and observability
Track uniqueness conflicts, generation size/time, downstream projection lag, readiness failures, identifier collisions, and orphan variants. Use transactional outbox and reconciliation jobs.
## Failure modes
Concurrent SKU claim returns conflict; generation limit requires batch job; downstream outage keeps draft or reports readiness; event duplication is harmless; parent change triggers revalidation; retirement race favors no new sales.
## Tests
Property-test combination uniqueness; test SKU races, identifier formats, bulk generation, activation gates, parent lifecycle, retirement, event replay, tenant isolation, historical references, and load.
## Measurable acceptance criteria
- **V35-AC-01** Zero active duplicate SKUs or option combinations exist after reconciliation.
- **V35-AC-02** 99% of variant changes reach inventory/pricing/search within 60 seconds.
- **V35-AC-03** Bulk generation preview and apply counts match exactly for an unchanged source version.
- **V35-AC-04** Retired variants are rejected from new-sale validation within 60 seconds.
