---
id: V25
title: User Management
language: en
status: specification
version: 1.0
counterpart: "../fa/V25-user-management.md"
---
# User Management
## Scope and non-goals
Defines user profiles, invitations, contact verification, suspension, deletion, and administration. Authentication mechanisms and detailed authorization policy are separate specifications.
## Actors
End user, tenant administrator, support agent, identity service, notification service, and auditor.
## Domain model and lifecycle
`User`, `TenantMembership`, `Invitation`, `ContactPoint`, `Preference`, and `DeletionRequest`. Membership moves `invited → active → suspended → closed`; invitations move `issued → accepted|expired|revoked`.
```mermaid
stateDiagram-v2
  [*] --> Invited
  Invited --> Active: verified acceptance
  Active --> Suspended
  Suspended --> Active: authorized restore
  Active --> Closed: deletion/offboarding
```
## Functional requirements
- **V25-FR-01** Administrators shall invite users with tenant, intended role, expiry, and single-use token.
- **V25-FR-02** Users shall verify contact points before they are used for recovery or sensitive notifications.
- **V25-FR-03** Profile updates shall validate normalization, uniqueness, locale, and optimistic version.
- **V25-FR-04** Suspension shall immediately block new sessions and revoke existing sessions within the defined bound.
- **V25-FR-05** Privileged profile, role, suspension, and deletion actions shall require reason and audit.
- **V25-FR-06** Users shall request data export and deletion with identity re-verification and status tracking.
- **V25-FR-07** Bulk import shall validate every row, support dry-run, and apply idempotently.
- **V25-FR-08** Search results shall be tenant-scoped and redact fields the requester cannot view.
## Business invariants
Normalized verified contact uniqueness is enforced per identity realm; closed memberships grant nothing; invitation tokens are single-use; the last tenant administrator cannot be removed without replacement.
## API and data impact
Add profile, membership, invitation, verification, suspension, export/deletion, and bulk-job APIs. Persist lifecycle timestamps, actor/reason, consent, locale, version, and retention status.
## Security and privacy
Apply object-level authorization, anti-enumeration responses, field-level encryption where required, purpose-limited exports, secure deletion workflows, retention holds, and audit-log redaction.
## Reliability and observability
Measure invite acceptance, verification latency, suspension propagation, bulk errors, deletion SLA, and notification failures. Long operations use resumable jobs and dead-letter handling.
## Failure modes
Duplicate invites resolve idempotently; expired links require reissue; notification failure preserves pending state; export failure retries safely; legal hold pauses deletion visibly; concurrent edits return conflict.
## Tests
Test tenant isolation, uniqueness races, invitation replay/expiry, last-admin protection, suspension propagation, bulk rollback, export authorization, retention holds, and accessibility/localization.
## Measurable acceptance criteria
- **V25-AC-01** Suspended users lose session access within 60 seconds.
- **V25-AC-02** Duplicate invitation acceptance creates at most one membership.
- **V25-AC-03** 100% of privileged mutations record actor, reason, before/after, and correlation ID.
- **V25-AC-04** Valid export and deletion requests meet configured SLA in ≥99% of cases.
