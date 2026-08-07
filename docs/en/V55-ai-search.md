---
version: V55
title: AI Search
locale: en
status: implementation-ready
---
# AI Search
## Scope / non-goals
Provides lexical/vector retrieval, query understanding, reranking, and grounded answers; excludes catalog truth and open-web answers.
## Actors
Customer, Search service, Catalog, AI platform, Data/ML, Privacy, Merchandising.
## Lifecycle / state machine
Index: `BUILDING -> VALIDATED -> ACTIVE -> DRAINING -> RETIRED`; query: `RECEIVED -> RETRIEVED -> RERANKED -> FILTERED -> SERVED | FALLBACK`.
## Requirements
- **AIS-001** Require consent for personalized query/history use and support anonymous search.
- **AIS-002** Apply query/log/vector retention, deletion, regional storage, and training opt-out.
- **AIS-003** Evaluate versioned datasets for relevance, grounding, multilingual quality, bias, unsafe queries, and zero-result slices.
- **AIS-004** Enforce ACL/catalog/legal filters, injection defense, citations, and refusal for ungrounded answers.
- **AIS-005** Use portable embedding/reranker interfaces and provider adapters with lexical-search fallback.
- **AIS-006** Budget embedding/rerank/generation costs using caches and quality/latency floors.
## Invariants
Unauthorized/unavailable products never appear; generated claims cite indexed facts; revocation affects new personalization; index/model lineage is complete.
## API / data impact
`POST /search`, suggest/feedback APIs; index stores document/ACL/version/embedding provenance; logs store consent, model/policy versions, costs, expiry.
## Security / privacy
Query redaction, encryption, ACL filtering before/after retrieval, tenant isolation, rate limits, DSR, restricted evaluation access.
## Observability
NDCG/recall, zero-result, citation precision, unsafe blocks, drift, index freshness, fallback, P95, token/compute/cost by locale.
## Failure handling
Lexical fallback, last-good index, timeout partial results, circuit breaker, quarantine bad documents, disable generation independently.
## Testing
Golden/eval queries, ACL leakage, injection, consent/deletion, multilingual bias, provider parity, index rollback, load and budget.
## Measurable acceptance criteria
Zero ACL leaks; citation precision >=99%; P95 <500 ms without generation; fallback >=99.9%; index freshness <10 min; cost within 5%.
