---
id: V24
title: RBAC and Permission Matrix
language: en
status: specification
version: 1.0
counterpart: "../fa/V24-rbac-and-permission-matrix.md"
---
# RBAC and Permission Matrix
## Scope and non-goals
Defines tenant-scoped roles, permissions, assignments, evaluation, and review. Authentication and attribute-based policy beyond declared constraints are excluded.
## Actors
User, tenant administrator, security administrator, authorization service, application service, and auditor.
## Domain model and lifecycle
`Permission(resource, action)`, `Role`, `RolePermission`, `RoleAssignment(scope)`, and `PolicyVersion`. Changes move `draft → approved → active → superseded`; assignments move `pending → active → expired|revoked`.
```mermaid
sequenceDiagram
  App->>AuthZ: subject, action, resource, tenant
  AuthZ->>AuthZ: load active policy and assignments
  AuthZ-->>App: allow/deny + decision ID
  App->>Audit: decision ID + outcome
```
## Functional requirements
- **V24-FR-01** Permissions shall use stable names and default to deny when unknown or absent.
- **V24-FR-02** Roles shall be tenant-scoped, versioned, and reject circular inheritance.
- **V24-FR-03** Assignments shall support scope, start, expiry, grantor, and reason.
- **V24-FR-04** Sensitive roles shall require separation-of-duties checks and second approval.
- **V24-FR-05** Services shall enforce permissions server-side for every protected operation and object scope.
- **V24-FR-06** Administrators shall preview effective permissions and explain the source of each grant or denial.
- **V24-FR-07** Policy and assignment changes shall invalidate caches within a bounded interval.
- **V24-FR-08** The system shall export a reviewable permission matrix and orphaned-assignment report.
## Business invariants
No implicit allow; tenant boundaries cannot be crossed; users cannot approve their own privileged grant; at least one recoverable tenant administrator remains; inactive roles grant nothing.
## API and data impact
Provide role CRUD/versioning, permission catalog, assignment, simulation, effective-permission, and review-export APIs. Persist immutable policy versions and decision metadata.
## Security and privacy
Use least privilege, authenticated policy administration, anti-confused-deputy tenant binding, field redaction, tamper-evident audit, and minimal subject data in decision logs.
## Reliability and observability
Track decision latency, deny rate, stale-cache age, policy publication failures, privileged grants, and matrix drift. Fail closed when policy cannot be loaded, with break-glass access separately controlled.
## Failure modes
Stale grants are bounded by invalidation TTL; malformed policies fail publication; deleted resources leave no wildcard grant; concurrent updates use optimistic locking; authorization outage denies protected writes.
## Tests
Property-test default deny and tenant isolation; unit-test inheritance/scopes; integration-test cache invalidation; mutation-test every endpoint guard; test approval, expiry, simulation, and audit evidence.
## Measurable acceptance criteria
- **V24-AC-01** 100% of protected endpoints map to a cataloged permission in automated coverage.
- **V24-AC-02** Role revocation affects all decisions within 60 seconds.
- **V24-AC-03** p99 authorization evaluation is ≤50 ms at target load.
- **V24-AC-04** No user can grant or approve their own privileged access in adversarial tests.
