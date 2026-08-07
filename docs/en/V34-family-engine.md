---
id: V34
title: Family Engine
language: en
status: specification
version: 1.0
counterpart: "../fa/V34-family-engine.md"
---
# Family Engine
## Scope and non-goals
Defines product families, shared specifications, membership, inheritance, publication, and migration. SKU variants, prices, inventory, and recommendation bundles are excluded.
## Actors
Catalog manager, product editor, product engine, variant engine, search consumer, and auditor.
## Domain model and lifecycle
`Family`, `FamilyRevision`, `SpecificationDefinition`, `FamilyMember`, and `InheritanceSnapshot`. Lifecycle is `draft → review → active → deprecated → archived`.
```mermaid
sequenceDiagram
  Editor->>Family: change specification
  Family->>Family: validate members + overrides
  Family-->>Editor: impact/conflict preview
  Editor->>Family: publish approved revision
  Family-->>Consumers: inheritance-version event
```
## Functional requirements
- **V34-FR-01** Families shall have immutable IDs, unique codes, and one active revision.
- **V34-FR-02** Specifications shall declare type, unit, cardinality, requiredness, allowed values, and inheritance mode.
- **V34-FR-03** Membership changes shall validate product/category compatibility and effective specification completeness.
- **V34-FR-04** Product overrides shall be allowed only for definitions explicitly marked overridable.
- **V34-FR-05** Publication shall preview affected members, validation failures, and search-schema changes.
- **V34-FR-06** A published snapshot shall resolve effective specifications deterministically for each member.
- **V34-FR-07** Deprecation shall block new members and provide migration mapping to successor families.
- **V34-FR-08** Consumers shall receive versioned, idempotent membership and schema events.
## Business invariants
A product has at most one active family in a family namespace; required effective fields are present; units/types do not silently change; archived families have no active members; snapshots are immutable.
## API and data impact
Provide family revision, specification schema, membership, effective-value, impact/validate/publish, deprecate/migrate, and event APIs. Store schema/member versions and resolved projection hashes.
## Security and privacy
Enforce catalog permissions and scope, sanitize descriptions, audit schema/membership changes, restrict destructive migrations, and prevent supplier-private specifications from public projection.
## Reliability and observability
Measure invalid members, resolution latency, publication/projection lag, migration progress, schema drift, and event failures. Use outbox events and resumable migration/rebuild jobs.
## Failure modes
Incompatible type change blocks publish; concurrent membership conflicts; projection outage retains prior active snapshot; partial migration resumes idempotently; missing unit mapping requires explicit resolution.
## Tests
Test inheritance/overrides, type and unit validation, membership races, impact parity, publication atomicity, migration, deprecation, tenant isolation, event replay, rebuild, and large families.
## Measurable acceptance criteria
- **V34-AC-01** Zero active members violate required effective specifications.
- **V34-AC-02** 99% of published family changes reach consumers within 60 seconds.
- **V34-AC-03** Repeated migration execution yields the same memberships and no duplicates.
- **V34-AC-04** p95 effective-specification read is ≤100 ms at target size.
