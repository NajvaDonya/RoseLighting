---
id: V27
title: خوراک فعالیت
language: fa
status: specification
version: 1.0
counterpart: "../en/V27-activity-feed.md"
direction: rtl
---
# خوراک فعالیت
## دامنه و خارج از دامنه
ingest، fan-out، pagination، read-state و retention؛ audit و recommendation خارج است.
## بازیگران
بیننده، producer، feed، پشتیبان و اعلان.
## مدل دامنه و چرخه‌عمر
`ActivityEvent`، `FeedItem`، `Audience`، `ReadMarker`؛ `received → validated → published → hidden|expired|tombstoned`.
```mermaid
stateDiagram-v2
 Received --> Published
 Published --> Hidden
 Published --> Expired
 Published --> Tombstoned
```
## نیازمندی‌های کارکردی
- **V27-FR-01** event immutable/versioned با actor/tenant/subject/audience باشد.
- **V27-FR-02** ingest idempotent و schema/tenant معتبر باشد.
- **V27-FR-03** read با مجوز فعلی کنترل شود.
- **V27-FR-04** cursor زیر insert همزمان پایدار و بدون duplicate باشد.
- **V27-FR-05** mark-read فردی/بازه‌ای state جدید را از بین نبرد.
- **V27-FR-06** منبع حذف/محدود، tombstone یا حذف به‌موقع دهد.
- **V27-FR-07** render typed، localized و لینک امن باشد.
- **V27-FR-08** trace منبع برای اپراتور بدون افشای داده audit ممکن باشد.
## قواعد کسب‌وکار
event immutable؛ tenant جدا؛ authorization زمان read مرجع؛ marker یکنواخت صعودی.
## اثر API و داده
ingest/feed/unread/mark-read/tombstone API؛ cursor، audience، rank و retention.
## امنیت و حریم خصوصی
object authorization، redaction، sanitize، cursor opaque و حذف PII.
## قابلیت اطمینان و مشاهده‌پذیری
ingest lag، projection failure، latency، duplicate و tombstone lag؛ rebuild ممکن.
## حالت‌های شکست
out-of-order با version؛ source مفقود tombstone؛ auth outage fail-closed؛ cursor expired restart.
## آزمون‌ها
ordering، isolation، auth change، cursor، read race، tombstone، sanitize و rebuild.
## معیار پذیرش قابل‌اندازه‌گیری
- **V27-AC-01** 99% eventها ≤10s نمایان.
- **V27-AC-02** duplicate/skip در snapshot صفر.
- **V27-AC-03** revoke visibility ≤60s.
- **V27-AC-04** drift unread <0.1%.
