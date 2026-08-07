---
id: V01
title: "Product Requirements Document"
locale: en
status: baseline
owner: Product
version: 1.0.0
counterpart: "../fa/V01-product-requirements-document.md"
---

# V01 — Product Requirements Document

## Purpose and outcomes
Define the RCP release boundary and measurable value. Outcomes are qualified conversion, checkout completion, repeat purchase, dealer activation, and AI-assisted conversion; each has an owner, event dictionary, denominator, attribution window, and anti-gaming guardrail.

## Scope
**In:** public website, admin, identity, catalog, cart, order, payment orchestration, inventory, CMS/media, analytics, settings, notifications, and feature-flagged AI visualizer.  
**Out:** marketplace settlement, autonomous AI purchasing, unapproved B2B access, and provider-specific business logic.

## Actors
Visitor browses; customer buys and owns projects; approved dealer receives policy-driven B2B pricing; operator performs granted tasks; administrator configures policy without implicit superuser access; system runs idempotent asynchronous work.

## Functional requirements
- **PRD-01-FR-001:** Customers MUST browse sellable products, maintain a cart, place an order, and observe payment/fulfilment state.
- **PRD-01-FR-002:** Dealer pricing MUST require an approved account and server-side eligibility; public role claims MUST NOT grant it.
- **PRD-01-FR-003:** AI visualizer MUST remain behind a feature flag until privacy, quality, cost, and rollback gates pass.
- **PRD-01-FR-004:** Admin mutations MUST enforce scoped permission, validation, audit, and optimistic conflict handling.

## Business rules
- **PRD-01-BR-001:** Order lines snapshot product, quantity, unit price, discount, tax, and currency at placement.
- **PRD-01-BR-002:** Inventory and payment retries MUST NOT duplicate reservation, charge, order, or notification effects.
- **PRD-01-BR-003:** Server policy is authoritative; money uses integer minor units and explicit ISO currency.

## Data, API, security, and observability
PostgreSQL owns durable state; outbox events drive providers and analytics. `/api/v1` uses OpenAPI, `application/problem+json`, idempotency keys, and stable cursor ordering. PII is minimized, classified, retained by purpose, and excluded from logs/URLs. Dashboards split browse, search, cart, checkout, admin, and AI submission by p50/p95/p99, error rate, throughput, saturation, locale, and release.

## Failure modes
Stale stock returns conflict and reprice guidance; ambiguous payment enters reconciliation, never blind retry; provider outage queues bounded work or degrades safely; AI failure preserves the original image and offers retry/delete; unauthorized access reveals no protected-resource existence.

## Verification
Policy unit tests, real-database concurrency tests, OpenAPI/provider contracts, payment replay tests, Persian RTL Playwright journeys, accessibility checks, load tests with named dataset/concurrency, and privacy deletion exercises.

## Measurable acceptance criteria
- **PRD-01-AC-001:** On the release workload, browse API p95 ≤400 ms and p99 ≤900 ms; checkout command p95 ≤1.5 s and p99 ≤3 s, excluding external challenge time, over a rolling 30-day window.
- **PRD-01-AC-002:** 100% of privileged endpoints have positive and negative authorization tests; retry suites produce zero duplicate commercial effects in 10,000 replays.
- **PRD-01-AC-003:** Product metrics reconcile to sampled source orders within 0.5%; metric definitions and owners are approved before launch.
- **PRD-01-AC-004:** AI launch has versioned evaluation results, explicit consent/retention controls, cost ceiling, kill switch, and no critical privacy finding.

## Dependencies and traceability
Depends on V02–V20, approved commercial/tax/payment policies, and data-processing notices. FR-001→checkout E2E/OpenAPI; FR-002→dealer authorization suite; FR-003→AI gate report; FR-004→permission matrix/audit tests. Architecture changes require ADRs; unresolved policy blocks baseline implementation.
