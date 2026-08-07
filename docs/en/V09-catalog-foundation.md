---
id: V09
title: "Catalog Foundation"
locale: en
status: baseline
owner: Catalog
version: 1.0.0
counterpart: "../fa/V09-catalog-foundation.md"
---
# V09 — Catalog Foundation
## Purpose/scope/actors
Own categories, families, products, variants, attributes, media, and publication; pricing/stock/order are external. Merchandisers curate; customers browse; integrations synchronize through contracts.
## Requirements/rules
- **DOM-09-FR-001:** Product publication MUST validate active acyclic category, unique slug/SKU, sellable variant, required attributes, media, and valid offer reference.
- **DOM-09-FR-002:** Changes MUST emit versioned events and support draft/review/published/archived lifecycle.
- **DOM-09-BR-001:** Product is merchandising identity; variant is sellable SKU; family groups coordinated products.
## Data/API/security/observability
Constraints enforce uniqueness/cycles; list API has stable filters/cursors. Scope write permissions and sanitize content/media. Observe publication rejection, projection lag, zero-result navigation, and API percentiles.
## Failure/verification
Invalid hierarchy rejects atomically; stale projection shows last valid version; import errors isolate rows. Verify constraints, lifecycle, import replay, event contracts, and search projection rebuild.
## Acceptance
- **DOM-09-AC-001:** Invalid publication combinations are rejected in 100% generated invariant tests.
- **DOM-09-AC-002:** 10,000-row import resumes without duplicates and accounts for every row.
## Dependencies/traceability
V03–V05, V11–V12, V19. FR-001→publication tests; FR-002→event/rebuild tests.
