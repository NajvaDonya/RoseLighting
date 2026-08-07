---
id: REF-DB-DICTIONARY
locale: en
---
# Data Dictionary
Canonical entities and constraints are defined in [schema.prisma](../../../shared/schema.prisma). UUIDs are opaque; `tenantId` is mandatory on tenant data; `priceMinor`/`unitPriceMinor` are non-negative 64-bit minor units; `currency` is ISO-4217; timestamps are UTC; `version` supports optimistic concurrency; `idempotencyKey` is tenant-unique. New fields require classification, null/default/backfill policy, owner, retention, and bilingual definition.
