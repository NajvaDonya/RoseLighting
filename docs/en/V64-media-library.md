---
id: V64
title: "Media Library"
locale: en
status: baseline
owner: Media Platform
version: 1.0.0
counterpart: "../fa/V64-media-library.md"
---
# V64 — Media Library
## Purpose
Provide secure, reusable and rights-aware management of media assets.
## Scope / non-goals
Includes upload, metadata, variants, folders, search, usage and retention; excludes full video editing and public file hosting without policy.
## Roles
Contributor uploads; Editor curates; Publisher selects; Rights Manager controls licenses; Administrator manages quotas; System transforms.
## Lifecycle
`quarantined → processing → ready → restricted|expired → archived → deleted`; references block destructive deletion.
## Requirements
- **CMS-64-FR-001:** Uploads MUST use signed, short-lived sessions with declared size, MIME and checksum.
- **CMS-64-FR-002:** Files MUST be quarantined, malware-scanned and content-sniffed before availability.
- **CMS-64-FR-003:** The system MUST generate versioned responsive derivatives without replacing originals.
- **CMS-64-FR-004:** Assets MUST record locale-neutral metadata, localized alt text, rights owner and license dates.
- **CMS-64-FR-005:** Usage lookup MUST identify every published and draft reference before deletion.
- **CMS-64-FR-006:** Search MUST filter by type, rights, status and safe metadata with stable pagination.
## Business and data rules
- **CMS-64-BR-001:** Expired/restricted assets cannot newly publish; legal hold overrides deletion.
- Store object key, checksum, dimensions, scanner/transform versions and immutable audit; object storage is private by default.
## APIs
`POST /api/v1/admin/media/uploads`, `POST .../{id}/complete`, `GET /api/v1/admin/media`, derivative/status/delete commands; delivery uses expiring URLs or governed CDN paths.
## Security and privacy
RBAC, quota/rate limits, decompression-bomb defenses and SVG sanitization apply. Strip EXIF location by default. Faces, names and other PII require purpose/retention; analytics access events require applicable consent and never include raw PII.
## Observability
Track scan/transform latency, queue depth, failures, orphan objects, CDN errors, storage growth and rights-expiry violations.
## Failure modes
Checksum mismatch rejects upload; scanner outage retains quarantine; transform failure preserves original and retries; referenced delete returns `409`; storage failure is resumable.
## Tests
Malicious-file corpus, MIME spoof, checksum/idempotency, RBAC, derivative quality, retention/legal-hold, RTL alt-text and recovery tests.
## Measurable acceptance
- **CMS-64-AC-001:** 100% of delivered assets passed the configured scanner version.
- **CMS-64-AC-002:** Standard images become ready within 30 seconds at p95.
- **CMS-64-AC-003:** Orphan reconciliation detects test objects within 24 hours.
