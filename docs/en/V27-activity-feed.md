---
id: V27
title: Activity Feed
language: en
status: specification
version: 1.0
counterpart: "../fa/V27-activity-feed.md"
---
# Activity Feed
## Scope and non-goals
Defines user-visible activity ingestion, fan-out, ranking, pagination, read state, and retention. Compliance audit evidence and social-network recommendation algorithms are excluded.
## Actors
Viewer, domain event producer, feed service, moderation/support operator, and notification engine.
## Domain model and lifecycle
`ActivityEvent`, `FeedItem`, `Audience`, `ReadMarker`, and `Tombstone`. Item lifecycle is `received → validated → published → hidden|expired|tombstoned`.
```mermaid
stateDiagram-v2
  [*] --> Received
  Received --> Published: validate + authorize audience
  Published --> Hidden: moderation
  Published --> Expired
  Published --> Tombstoned: source deleted
```
## Functional requirements
- **V27-FR-01** Producers shall publish immutable versioned events with event ID, actor, tenant, subject, timestamp, and audience.
- **V27-FR-02** Ingestion shall be idempotent and reject unknown schemas or cross-tenant audiences.
- **V27-FR-03** Feed reads shall enforce current authorization, even if access changed after fan-out.
- **V27-FR-04** Cursor pagination shall be stable under concurrent inserts and avoid duplicates.
- **V27-FR-05** Users shall mark individual items or a cursor range read without losing newer state.
- **V27-FR-06** Deleted or restricted source objects shall produce tombstones or remove content within the policy bound.
- **V27-FR-07** Rendering shall use typed event templates, locale fallback, and safe links.
- **V27-FR-08** Operators shall trace an item to its source event without exposing audit-only data to viewers.
## Business invariants
Events are immutable; audience never crosses tenant boundaries; authorization at read time is authoritative; read markers advance monotonically; a source event yields at most one item per feed projection.
## API and data impact
Add event ingestion, feed cursor read, unread count, mark-read, hide, and tombstone APIs. Store projection keys, audience, rendering version, rank/time cursor, and retention class.
## Security and privacy
Enforce object authorization and field redaction, sanitize rendered content, use opaque cursors, minimize denormalized PII, honor deletion, and rate-limit enumeration.
## Reliability and observability
Measure ingestion lag, projection failure, p95 read latency, duplicate rate, unread drift, tombstone lag, and dead letters. Rebuild projections from retained events and degrade ranking to chronological.
## Failure modes
Out-of-order events use source version; projection failure retries; missing source renders a tombstone; authorization dependency outage fails closed; cursor expiry returns a restart contract; hot feeds use bounded fan-out.
## Tests
Test idempotency, ordering, tenant isolation, authorization changes, cursor stability, read races, tombstones, localization, sanitization, rebuilds, load, and unread reconciliation.
## Measurable acceptance criteria
- **V27-AC-01** 99% of valid events appear in eligible feeds within 10 seconds.
- **V27-AC-02** Pagination tests observe zero duplicate or skipped items for a fixed snapshot.
- **V27-AC-03** Revoked access removes visibility within 60 seconds.
- **V27-AC-04** Unread counts reconcile to exact state with <0.1% transient drift.
