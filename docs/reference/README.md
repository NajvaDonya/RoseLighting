# Technical Reference

Normative bilingual reference material lives under [`en/`](./en/) and [`fa/`](./fa/) with identical relative paths. English kebab-case filenames are canonical in both locales. Shared executable baselines are [`openapi.yaml`](../shared/openapi.yaml) and [`schema.prisma`](../shared/schema.prisma).

When prose and a shared contract disagree, the approved ADR and reviewed contract change determine the migration path; PostgreSQL remains the transactional source of truth. Changes must update both locales in one pull request, preserve requirement identifiers, pass `python scripts/validate_docs.py`, and include reviewers from affected owners.

Reference documents describe architecture and operations; V01–V100 specifications define product-wide requirements and acceptance criteria. Secrets, production identifiers, and personal data must never be included.
