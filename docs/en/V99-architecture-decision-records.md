---
id: V99
title: Architecture Decision Records
locale: en
status: baseline
---
# Architecture Decision Records
## Scope and non-goals
Defines how durable technical decisions are proposed, accepted, superseded, and discovered; ADRs do not replace implementation docs.
## Requirements
- **V99-REQ-001:** Material decisions MUST record status, date, owners, context, options, decision, consequences, risks, and links.
- **V99-REQ-002:** ADR identifiers MUST be sequential and immutable; accepted content changes only through a superseding ADR.
- **V99-REQ-003:** Reviews MUST include affected engineering, security, operations, and product owners as applicable.
- **V99-REQ-004:** Implementations MUST link their governing ADR and validate its assumptions after delivery.
## Invariants
History is preserved; rejected options remain visible; locale pairs have equivalent meaning; decisions identify reversibility.
## Security
Threat/privacy consequences are mandatory; ADRs contain no secrets; sensitive annexes use controlled storage.
## Observability
Track proposed age, review completion, superseded links, implementation status, assumption checks, and orphan decisions.
## Failure modes
Stale proposals expire; conflicting ADRs block implementation; invalid assumptions trigger review and possible supersession.
## Tests
Validate frontmatter, unique IDs, links, status transitions, required sections, locale parity, and supersession graph.
## Acceptance criteria
- **V99-AC-001:** 100% of accepted ADRs contain all required fields.
- **V99-AC-002:** Material architecture PRs link an accepted ADR.
- **V99-AC-003:** ADR assumptions are reviewed at least annually.
