---
id: REF-BE-NESTJS
locale: en
---
# NestJS Architecture
Use a modular monolith: domain/application code is framework-light; controllers validate/authorize and map DTOs; repositories alone access Prisma; adapters own queue, cache, storage, and search. Modules expose explicit tokens and cannot import infrastructure cyclically. Requests carry tenant, correlation, locale, and trace context. Transactions update aggregates plus outbox atomically. Tests cover domain units, repository integration, API contracts, module boundaries, and dependency failure.
