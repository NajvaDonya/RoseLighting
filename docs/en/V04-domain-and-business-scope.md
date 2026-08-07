---
id: V04
title: "Domain and Business Scope"
locale: en
status: baseline
owner: Domain Architecture
version: 1.0.0
counterpart: "../fa/V04-domain-and-business-scope.md"
---
# V04 — Domain and Business Scope

## Purpose/outcomes
Define business vocabulary, bounded contexts, ownership, and handoffs so teams do not duplicate policy.

## Scope and actors
**In:** Identity, Catalog, Pricing, Inventory, Commerce, Ordering, Fulfilment, Content, Media, AI, Analytics, Platform. **Out:** detailed endpoint/UI/schema design. Customers/dealers initiate intent; operators apply policy; contexts own decisions; providers execute delegated effects.

## Requirements and rules
- **PRD-04-FR-001:** Every use case MUST have one owning context and published inputs, outputs, events, and authorization scope.
- **PRD-04-FR-002:** Contexts MUST reference foreign aggregates by ID or published projection.
- **PRD-04-BR-001:** Pricing determines offers; Ordering snapshots them; later changes never rewrite orders.
- **PRD-04-BR-002:** Inventory owns availability; Ordering owns purchase state; Fulfilment owns shipment state.

## Data/API/security/observability
Context contracts carry stable IDs and versioned events; PII crosses boundaries only for declared purpose. APIs deny by default. Metrics track command success, rejected invariants, event lag, and cross-context dependency latency.

## Failure modes
Missing/stale projection triggers safe rejection or authoritative query; event incompatibility quarantines delivery; ownership dispute blocks implementation pending decision; partial provider effects use compensation/reconciliation.

## Verification
Context maps, dependency tests, event contract tests, authorization tests, and scenario workshops for checkout/refund/catalog publication.

## Acceptance criteria
- **PRD-04-AC-001:** 100% of baseline use cases have one owner and traceable contract.
- **PRD-04-AC-002:** Static/runtime checks show zero direct cross-context table reads.
- **PRD-04-AC-003:** Critical scenario reviews identify no unresolved ownership or invariant conflict.

## Dependencies/traceability
Depends on V01–V03 and informs V05–V14. FR-001→use-case registry; FR-002→dependency tests; BR rules→order/inventory scenario tests.
