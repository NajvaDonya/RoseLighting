---
id: V70
title: "Content Workflow"
locale: en
status: baseline
owner: Content Operations
version: 1.0.0
counterpart: "../fa/V70-content-workflow.md"
---
# V70 — Content Workflow
## Purpose
Provide reusable, auditable approval and publication orchestration for content modules.
## Scope / non-goals
Includes workflow definitions, assignments, segregation of duties, deadlines, comments and releases; excludes general-purpose BPM and source control.
## Roles
Requester submits; Author edits; Reviewer checks; Approver authorizes; Publisher releases; Auditor reads evidence; Admin versions workflows.
## Lifecycle
Definition `draft → active → superseded`; instance `draft → submitted → reviewing → approved|rejected → released|cancelled`.
## Requirements
- **CMS-70-FR-001:** Workflow definitions MUST be versioned and pinned when an instance starts.
- **CMS-70-FR-002:** Transitions MUST validate actor, permission, state, required evidence and optimistic version.
- **CMS-70-FR-003:** Configured segregation of duties MUST prevent self-approval and silent privilege bypass.
- **CMS-70-FR-004:** Delegation MUST be time-bounded, explicit and audited without transferring ownership.
- **CMS-70-FR-005:** Reminders/escalations MUST be idempotent and use business calendars/time zones.
- **CMS-70-FR-006:** Release orchestration MUST expose partial status and compensating recovery per target.
## Business and data rules
- **CMS-70-BR-001:** Audit records and decisions are append-only; workflow edits never rewrite running/history instances.
- Store actor, transition, reason, safe diff, timestamps and correlation ID; cancellation cannot erase evidence.
## APIs
`/api/v1/admin/workflows/definitions`, `/instances`, `/tasks`, transition/delegate/cancel/release commands; mutations use idempotency and `If-Match`.
## Security and privacy
Deny-by-default permissions, step-up for high-impact release and tamper-evident audit apply. Comments/diffs redact PII. Workflow analytics requires applicable consent for user-level behavior; operational aggregates minimize identifiers and obey retention/access rights.
## Observability
Track queue age, cycle time, SLA breaches, transition denials, stuck instances, release failures and audit-write health.
## Failure modes
Stale transition `409`; notification outage does not change state; audit failure blocks transition; target publish failure remains recoverable; unavailable assignee escalates.
## Tests
State/property, SoD/RBAC, concurrency/idempotency, calendar, notification, partial release, audit integrity and privacy tests.
## Measurable acceptance
- **CMS-70-AC-001:** 100% of transitions resolve to actor, definition version and evidence.
- **CMS-70-AC-002:** No self-approval succeeds in configured SoD workflows.
- **CMS-70-AC-003:** Stuck-instance detection alerts within 15 minutes of SLA breach.
