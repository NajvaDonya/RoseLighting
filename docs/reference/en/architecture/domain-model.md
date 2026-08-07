---
id: REF-ARCH-DOMAIN
locale: en
---
# Domain Model

RoseLighting (RCP) is a B2C commerce platform: users browse catalog products, manage carts, and place orders. An order snapshots commercial facts at placement and moves `PLACED → PAID → PREPARING → SHIPPED → COMPLETED|CANCELLED`; terminal states cannot reopen without governed compensation flows.

PostgreSQL is authoritative. Aggregate commands validate authorization, version, and transition atomically; outbox events update queues and search.

Identifiers are opaque UUIDs, money is integer minor units plus ISO currency, and time is UTC. Tests cover transition tables, concurrency, and event publication.
