---
id: V92
title: Git Workflow
locale: en
status: baseline
---
# Git Workflow
## Scope and non-goals
Defines branches, commits, reviews, and protected integration; it does not prescribe local GUI or editor.
## Requirements
- **V92-REQ-001:** Work MUST use short-lived branches from current main with scoped, signed commits where supported.
- **V92-REQ-002:** Pull requests MUST describe purpose, risk, tests, migrations, rollout, and rollback.
- **V92-REQ-003:** Main MUST require CI, review, resolved conversations, and no direct pushes.
- **V92-REQ-004:** Generated artifacts and secrets MUST NOT be committed unless explicitly governed.
## Invariants
Main is releasable; history preserves authorship; force-push to main is forbidden; one PR has one coherent intent.
## Security
Require MFA, least repository privilege, secret scanning, dependency review, CODEOWNERS for sensitive paths, and signed releases.
## Observability
Track lead time, review age, CI duration/failure, revert rate, stale branches, and bypass events.
## Failure modes
Broken main triggers revert or forward fix; leaked secret is revoked before history cleanup; conflicts are resolved with tests.
## Tests
Test branch protection, required checks, CODEOWNERS, secret blocking, release tags, revert, and permission boundaries.
## Acceptance criteria
- **V92-AC-001:** 100% of main changes arrive through reviewed PRs.
- **V92-AC-002:** Median PR age is below two business days.
- **V92-AC-003:** Protection bypasses are zero or incident-documented.
