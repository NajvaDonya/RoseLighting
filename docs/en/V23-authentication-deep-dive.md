---
id: V23
title: Authentication Deep Dive
language: en
status: specification
version: 1.0
counterpart: "../fa/V23-authentication-deep-dive.md"
---
# Authentication Deep Dive
## Scope and non-goals
Defines identity proofing, sign-in, MFA, sessions, recovery, and revocation. Authorization policy and employee HR identity governance are out of scope.
## Actors
User, identity provider, authentication service, MFA provider, risk engine, support agent, and auditor.
## Domain model and lifecycle
`Identity`, `Credential`, `Challenge`, `Session`, `RecoveryGrant`, and `RiskDecision`. A session moves `pending → active → step-up-required → revoked|expired`.
```mermaid
sequenceDiagram
  User->>Auth: credentials + device context
  Auth->>Risk: evaluate
  Risk-->>Auth: allow / step-up / deny
  Auth->>User: MFA challenge
  User->>Auth: proof
  Auth-->>User: rotated session tokens
```
## Functional requirements
- **V23-FR-01** Sign-in shall return indistinguishable responses for unknown identities and wrong secrets.
- **V23-FR-02** Passwords shall use an approved adaptive hash and breached-password screening.
- **V23-FR-03** MFA shall support at least TOTP and recovery codes, with phishing-resistant methods preferred for privileged users.
- **V23-FR-04** Access tokens shall be short-lived; refresh tokens shall rotate and reuse shall revoke the token family.
- **V23-FR-05** Risk signals shall trigger deny or step-up decisions without bypassing mandatory MFA.
- **V23-FR-06** Recovery shall require single-use, expiring proof and revoke existing sessions after success.
- **V23-FR-07** Users and administrators shall view and revoke active sessions, subject to permission checks.
- **V23-FR-08** Authentication events shall be tamper-evidently audited with correlation IDs.
## Business invariants
Each verified contact belongs to at most one active identity per tenant; challenges and recovery grants are single-use; revoked sessions never reactivate; disabled identities cannot refresh.
## API and data impact
Add login, challenge, refresh, logout, recovery, session-list/revoke, and provider-callback endpoints. Store normalized identity keys, hashed secrets/codes, token-family lineage, risk result, and timestamps.
## Security and privacy
Apply rate limits by identity/device/network, CSRF and redirect validation, secure cookie flags, token audience/issuer checks, key rotation, constant-time comparisons, and redacted logs. Retain device/IP data only by policy.
## Reliability and observability
Track success rate, p95 latency, challenge delivery, lockouts, refresh reuse, recovery completion, and provider errors. Fail closed for token validation; provide bounded fallback for MFA provider outages.
## Failure modes
Provider timeout leaves no session; duplicate callbacks are idempotent; clock skew uses a bounded window; stolen refresh reuse revokes family; lost MFA enters controlled recovery; key compromise triggers emergency rotation.
## Tests
Test hashing upgrades, token claims/rotation, replay, enumeration resistance, throttling, redirect attacks, MFA drift, recovery races, provider timeouts, revocation propagation, and audit completeness.
## Measurable acceptance criteria
- **V23-AC-01** 100% of privileged accounts require MFA and revoked sessions fail within 60 seconds.
- **V23-AC-02** Refresh-token replay revokes its family on the first detected reuse.
- **V23-AC-03** p95 login latency is ≤800 ms excluding external challenge delivery.
- **V23-AC-04** Security tests find no user enumeration difference above the defined response/timing tolerance.
