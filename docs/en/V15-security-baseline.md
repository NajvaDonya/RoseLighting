---
id: V15
title: "Security Baseline"
locale: en
status: baseline
owner: Security
version: 1.0.0
counterpart: "../fa/V15-security-baseline.md"
---
# V15 — Security Baseline
## Purpose/scope/actors
Set OWASP ASVS Level 2 controls across browser, API, DB, Redis, workers, storage, providers, CI/CD, and operators. Security owns policy; teams implement; privileged actors receive scoped, reviewed access.
## Requirements/rules
- **QLT-15-SEC-001:** Authorization MUST deny by default using `resource:action:scope`; roles are bundles, never hard-coded checks.
- **QLT-15-SEC-002:** Sessions MUST use short-lived access, rotating refresh tokens with family-reuse revocation, CSRF controls, and step-up for high-risk actions.
- **QLT-15-SEC-003:** Data MUST be classified, encrypted in transit/at rest where required, minimized, retained, and excluded from logs/cache keys/URLs.
- **QLT-15-BR-001:** Uploads remain quarantined until type/size/malware validation; secrets use managed rotation.
## Data/API/observability
Audit is append-only/tamper-evident and records actor/action/target/outcome/correlation safely. Risk-aware rate limits and anomaly signals avoid raw sensitive content.
## Failure/verification
Token reuse revokes family; suspected breach preserves evidence and invokes incident runbook; scanner outage fails upload closed; permission uncertainty denies. Verify threat models, SAST/SCA/secret/image scans, negative auth, abuse, session replay, upload, and recovery.
## Acceptance
- **QLT-15-AC-001:** Zero unresolved critical/high exploitable finding at release; approved exceptions have owner/expiry/compensation.
- **QLT-15-AC-002:** 100% privileged operations have negative authorization and audit tests.
## Dependencies/traceability
All V01–V14 plus V16–V20. SEC IDs→threat/control matrix and CI evidence.
