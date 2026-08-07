---
id: REF-DEVOPS-DEPLOY
locale: en
---
# Deployment
CI builds, scans, signs, and attests one immutable artifact; protected automation promotes it dev→staging→production. Infrastructure/configuration are reviewed code, secrets are injected from a manager, and database changes use expand-migrate-contract. Canary gates compare availability, latency, errors, saturation, and business checks before widening. Every release records owner, checksum, approvals, migrations, flags, evidence, and a tested rollback/forward-fix procedure.
