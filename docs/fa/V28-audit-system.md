---
id: V28
title: سامانه ممیزی
language: fa
status: specification
version: 1.0
counterpart: "../en/V28-audit-system.md"
direction: rtl
---
# سامانه ممیزی
## دامنه و خارج از دامنه
ثبت immutable، integrity، query، export و retention؛ log debug و analytics خارج است.
## بازیگران
سرویس، ممیز، امنیت، compliance، کاربر و archive.
## مدل دامنه و چرخه‌عمر
`AuditEvent`، `EvidenceChain`، `RetentionPolicy`، `LegalHold`، `ExportJob`؛ `accepted → sealed → archived → disposed`.
```mermaid
sequenceDiagram
 Service->>Audit: signed event
 Audit->>Archive: hash-chained batch
 Auditor->>Audit: query/export
```
## نیازمندی‌های کارکردی
- **V28-FR-01** actor/action/tenant/target/result/time/correlation/schema ثبت شود.
- **V28-FR-02** ingest durable، idempotent و معتبر باشد.
- **V28-FR-03** evidence append-only و cryptographically verifiable باشد.
- **V28-FR-04** query با tenant/purpose/permission/redaction محدود شود.
- **V28-FR-05** export async، encrypted، checksum، expiring و audited باشد.
- **V28-FR-06** retention جز در legal hold disposal قطعی دهد.
- **V28-FR-07** verification نتیجه machine-readable بدهد.
- **V28-FR-08** gap، lag، clock anomaly و integrity failure alert شود.
## قواعد کسب‌وکار
event پذیرفته‌شده تغییر نکند؛ hold بر disposal مقدم؛ access ممیزی؛ secret پذیرفته نشود.
## اثر API و داده
ingest/search/export/verify/retention/hold API؛ hash، sequence، key ID و locator.
## امنیت و حریم خصوصی
تفکیک admin/view، encryption، managed keys، tokenization و ضد exfiltration.
## قابلیت اطمینان و مشاهده‌پذیری
durability، lag، gap، replication، verification و disposal backlog.
## حالت‌های شکست
archive outage با buffer؛ duplicate همان ID؛ signing outage sealing را مکث؛ corruption isolate.
## آزمون‌ها
canonicalization، tamper، isolation، redaction، hold، disposal، rotation، restore و DR.
## معیار پذیرش قابل‌اندازه‌گیری
- **V28-AC-01** 99.99% event ackشده پس از node loss باقی بماند.
- **V28-AC-02** تغییر یک byte کشف شود.
- **V28-AC-03** disposal داده held صفر.
- **V28-AC-04** p95 جستجوی 90روزه ≤2s.
