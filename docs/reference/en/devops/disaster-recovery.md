---
id: REF-DEVOPS-DR
locale: en
---
# Disaster Recovery
Tier-1 targets are RPO 15 minutes and RTO 4 hours. Encrypted immutable PostgreSQL/PITR and object backups are cross-region; infrastructure and secrets are reproducible through controlled systems. Recovery declares incident, freezes writes, selects a verified point, restores in dependency order, rotates credentials, reconciles counts/checksums/business totals, runs synthetic journeys, then reopens traffic. Semiannual exercises measure targets and close findings within 30 days.
