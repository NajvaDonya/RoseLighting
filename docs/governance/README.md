# Documentation Governance

## Authority and lifecycle

Specifications define intent, invariants, and acceptance evidence. OpenAPI defines HTTP syntax, migrations define executable persistence, ADRs explain consequential decisions, and runbooks define operational response. Conflicts are resolved by the owning team and recorded as a normative document change.

Lifecycle: `draft → review → baseline → superseded`. A baseline requires product, architecture, security/privacy, QA, operations, and localization review where applicable.

## Bilingual parity

- English and Persian counterparts MUST share filename, document ID, version, status, and all requirement IDs.
- Translation preserves normative force; technical identifiers remain unchanged.
- A normative change updates both files atomically. Editorial clarification increments PATCH; compatible requirement additions increment MINOR; changed or removed obligations increment MAJOR.
- Requirement IDs are permanent. Removed requirements remain listed as `superseded` and point to replacements.

## Required evidence

Each requirement links to one or more of: test, OpenAPI operation, schema/migration, dashboard, alert, runbook, threat-control record, ADR, or measured product report. Acceptance criteria must name a threshold, dataset/workload, environment, and measurement window when asserting performance or quality.

## Ownership and review

Every document declares an accountable owner. Pull requests identify affected IDs, parity checks, evidence updates, migration/rollback impact, and unresolved decisions. Reviewers reject unmeasurable claims such as “fast,” “secure,” or “high coverage” unless converted into observable criteria.
