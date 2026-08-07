---
id: V86
title: Storage
locale: en
status: baseline
---
# Storage
## Scope and non-goals
Defines object storage for uploads, generated assets, retention, and deletion. It excludes transactional records and direct public bucket access.
## Requirements
- **V86-REQ-001:** Objects MUST use opaque immutable keys; metadata stores owner, media type, size, checksum, classification, and lifecycle state.
- **V86-REQ-002:** Uploads MUST use short-lived signed requests, size/type limits, checksum verification, and malware scanning before publication.
- **V86-REQ-003:** Buckets MUST enable encryption, versioning where required, lifecycle rules, and blocked public access.
- **V86-REQ-004:** Deletion MUST honor retention/legal hold and be auditable and idempotent.
## Invariants
Unscanned objects are never served; database references do not point to deleted objects; user filenames never become storage keys.
## Security
Apply least-privilege identities, private origins, KMS rotation, content-disposition controls, and tenant-aware authorization.
## Observability
Track capacity, request errors/latency, scan backlog, orphan count, lifecycle failures, checksum mismatch, and egress.
## Failure modes
Failed uploads remain unpublished and expire. Scanner outage quarantines content. Regional loss follows replicated-copy recovery.
## Tests
Test signed URL expiry, malicious files, spoofed MIME, oversized uploads, checksum failure, authorization, lifecycle, and restore.
## Acceptance criteria
- **V86-AC-001:** 100% of published uploads have a successful scan and checksum.
- **V86-AC-002:** Unauthorized object access returns no content or metadata.
- **V86-AC-003:** Orphan reconciliation completes daily with zero unexplained objects.
