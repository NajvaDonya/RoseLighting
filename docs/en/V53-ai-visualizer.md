---
version: V53
title: AI Visualizer
locale: en
status: implementation-ready
---
# AI Visualizer
## Scope / non-goals
Generates consented product/customer visualizations and previews; excludes authoritative product imagery and autonomous publication.
## Actors
Customer, Merchandiser, Visualizer service, AI platform, Media store, Reviewer.
## Lifecycle / state machine
`REQUESTED -> MODERATING -> GENERATING -> REVIEW -> READY`; exits `REJECTED`, `FAILED`, `EXPIRED`, `DELETED`.
## Requirements
- **AIV-001** Record purpose-specific consent and asset rights before processing people or uploaded media.
- **AIV-002** Enforce source/output retention, deletion, regional storage, and training opt-out.
- **AIV-003** Evaluate versioned datasets for fidelity, bias, harmful content, watermarking, and accessibility descriptions.
- **AIV-004** Moderate input/output, resist prompt injection, label synthetic media, and require review for publication.
- **AIV-005** Use provider-neutral generation contracts with portable seeds/parameters and static-preview fallback.
- **AIV-006** Enforce per-job resolution/attempt/cost budgets and quality-aware provider routing.
## Invariants
No generation without rights/consent; source/output lineage is complete; rejected assets are not served; deletion removes derivatives; AI output is non-authoritative.
## API / data impact
`POST/GET /visualizations`, `/approve`, `/delete`. Store consent/rights, source hashes, prompt/model/provider versions, seed, moderation, costs, expiry, derivatives.
## Security / privacy
Signed uploads/URLs, malware/DLP scanning, encryption, face/biometric restrictions, tenant isolation, reviewer RBAC, audit.
## Observability
Queue/latency, moderation reasons, review acceptance, fidelity eval, fallback, provider errors, GPU/tokens/cost, deletion SLA.
## Failure handling
Cancel/time out jobs, retry safe stages, fail over providers, return static source preview, quarantine unsafe media, purge partial derivatives.
## Testing
Rights/consent, deletion, adversarial prompts/images, eval datasets, provider parity, fallback, accessibility, load and budget limits.
## Measurable acceptance criteria
100% assets have lineage/consent; unsafe escape <0.1% on red-team set; 95% previews <30 s; deletion complete <24 h; cost/job within 10%.
