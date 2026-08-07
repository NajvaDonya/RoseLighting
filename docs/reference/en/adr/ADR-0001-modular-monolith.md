---
id: ADR-0001
locale: en
status: accepted
---
# ADR-0001: Modular Monolith
## Context and decision
The initial domain needs transactional consistency and rapid change more than independent scaling. Use one deployable NestJS modular monolith with explicit domain/application/infrastructure boundaries.
## Consequences
Simple transactions, tests, and operations outweigh reduced deployment autonomy. Modules expose narrow contracts, forbid cyclic imports and cross-module table access, and emit outbox events. Extraction requires measured scaling/ownership need and a superseding ADR. Boundary tests and dependency graphs enforce the decision.
