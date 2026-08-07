---
version: V52
title: AI Prompt Library
locale: en
status: implementation-ready
---
# AI Prompt Library
## Scope / non-goals
Versions prompts, schemas, policies, evaluation and rollout; excludes runtime model hosting and unsanctioned personal prompt storage.
## Actors
Prompt author, Reviewer, Product service, AI platform, Security, Privacy, FinOps.
## Lifecycle / state machine
`DRAFT -> REVIEW -> EVALUATED -> APPROVED -> CANARY -> ACTIVE -> DEPRECATED -> RETIRED`; unsafe versions become `DISABLED`.
## Requirements
- **AIP-001** Store immutable prompt/template versions with owner, purpose, variables, output schema, and provider-neutral semantics.
- **AIP-002** Require consent classification and retention rules for every input/output variable.
- **AIP-003** Evaluate on versioned provenance-tracked datasets across quality, bias, injection, and refusal slices.
- **AIP-004** Review safety policy, tool permissions, secret leakage, and human-escalation behavior.
- **AIP-005** Declare model/provider compatibility plus a tested deterministic or prior-version fallback.
- **AIP-006** Track token cost, latency, cacheability, and quality-per-dollar budgets before promotion.
## Invariants
Active aliases resolve immutably; secrets never enter prompts; unconsented data is rejected; evaluation results bind exact versions; rollback is always available.
## API / data impact
`POST/GET /prompts`, `/versions`, `/evaluate`, `/promote`. Store content hash, schema, consent/retention class, approvals, evals, compatibility, costs, audit.
## Security / privacy
RBAC/two-person approval, encryption, redaction, tenant boundaries, signed releases, audit, restricted dataset access and deletion propagation.
## Observability
Version adoption, schema failures, safety blocks, drift, fallback, latency/tokens/cost, eval regression and deprecated use.
## Failure handling
Reject invalid variables/schema; pin last-known-good; disable alias globally; provider adapter fallback; quarantine compromised versions.
## Testing
Template/schema, injection/red-team, consent/deletion, eval reproducibility, provider parity, rollback, localization and budget tests.
## Measurable acceptance criteria
100% active prompts approved/evaluated; zero secrets in scans; rollback <5 min; schema-valid outputs >=99%; cost variance <=10%.
