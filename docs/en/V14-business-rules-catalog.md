---
id: V14
title: "Business Rules Catalog"
locale: en
status: baseline
owner: Product Operations
version: 1.0.0
counterpart: "../fa/V14-business-rules-catalog.md"
---
# V14 — Business Rules Catalog
## Purpose/scope/actors
Provide one versioned registry for eligibility, pricing, discount, tax, inventory, order, return, and content policies; executable code remains in owning contexts. Product proposes, legal/finance approves, engineers implement, QA verifies.
## Requirements/rules
- **DOM-14-FR-001:** Each rule MUST record stable ID, owner, rationale, inputs, decision, precedence, effective dates, jurisdictions/channels, and evidence.
- **DOM-14-FR-002:** Rule changes MUST be reviewable, simulatable on representative cases, scheduled, auditable, and rollback-capable.
- **DOM-14-BR-001:** More specific approved rules override general rules; unresolved equal precedence is rejected.
## Data/API/security/observability
Store immutable versions and decisions, expose evaluation contracts, restrict publish permission, and redact sensitive inputs. Observe match/no-match, conflict, evaluation percentiles, changed outcomes, and rollback.
## Failure/verification
Missing/ambiguous rule fails closed where financial/legal risk exists; expired rule is not applied; bad release rolls back version. Verify decision tables, boundary/property tests, historical replay, approval, and timezone.
## Acceptance
- **DOM-14-AC-001:** 100% active rules have owner, approval, effective range, test cases, and dependency links.
- **DOM-14-AC-002:** Pre-release simulation explains every changed result in the approved regression dataset.
## Dependencies/traceability
V04, V09–V13, V15. FR-001→registry lint; FR-002→simulation/audit.
