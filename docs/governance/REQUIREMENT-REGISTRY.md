# Requirement Registry

Format: `{PREFIX}-{VERSION}-{TYPE}-{SEQUENCE}` where type is `FR`, `BR`, `NFR`, `SEC`, or `AC`.

| Prefix | Versions | Ownership |
|---|---|---|
| PRD | V01–V04 | Product, architecture, data, business scope |
| PLT | V05–V08 | API, design system, website, admin |
| DOM | V09–V14 | Catalog, commerce, inventory, CMS, analytics, rules |
| QLT | V15–V20 | Security, DevOps, reliability, testing, SEO, AI |

## Rules

1. IDs are locale-independent, permanent, and never reassigned.
2. Each `FR`, `BR`, `NFR`, and `SEC` requirement MUST map to at least one acceptance criterion and evidence record.
3. Evidence uses repository-relative links or external immutable references and records status, owner, and verification date.
4. Superseded requirements remain searchable and name their replacement.
5. CI SHOULD compare ID sets between locales and reject duplicates, missing counterparts, broken links, and malformed frontmatter.

## Evidence record

| Requirement ID | Evidence type | Reference | Owner | Status |
|---|---|---|---|---|
| Example | test/dashboard/ADR/runbook | immutable link | team | planned/passing/waived |
