---
id: V97
title: Security Handbook
locale: en
status: baseline
---
# Security Handbook
## Scope and non-goals
Defines secure engineering, identity, data protection, vulnerability response, and incident readiness; compliance labels are not proof of security.
## Requirements
- **V97-REQ-001:** Threat models MUST cover critical flows, trust boundaries, assets, abuse cases, and mitigations.
- **V97-REQ-002:** Authentication MUST use approved identity, MFA for privileged access, short sessions, and secure rotation/revocation.
- **V97-REQ-003:** Authorization MUST be deny-by-default, server-enforced, tenant-scoped, and tested for object-level access.
- **V97-REQ-004:** Secrets MUST use a manager; critical vulnerabilities block release and have owned remediation SLAs.
## Invariants
PostgreSQL records security truth; sensitive data is minimized; all external input is untrusted; privileged action is audited.
## Security
Use TLS, encryption at rest, OWASP controls, hardened headers, rate limits, dependency/SAST/DAST scans, and key rotation.
## Observability
Alert on auth anomalies, privilege changes, secret access, WAF blocks, scan findings, audit gaps, and response SLA.
## Failure modes
Identity outage fails closed for privileged changes; compromise revokes sessions/keys; breached tenant is contained and investigated.
## Tests
Test IDOR, injection, XSS, CSRF, SSRF, brute force, session fixation, tenant isolation, key rotation, and incident exercises.
## Acceptance criteria
- **V97-AC-001:** Zero open critical vulnerabilities at production release.
- **V97-AC-002:** Critical security alerts reach on-call within 5 minutes.
- **V97-AC-003:** Quarterly access review removes all unjustified privilege within 7 days.
