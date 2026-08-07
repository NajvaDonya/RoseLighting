---
id: V83
title: راهبرد Redis
locale: fa
status: baseline
---
# راهبرد Redis
## دامنه و موارد خارج از دامنه
استفاده Redis برای کش، rate limit، هماهنگی موقت و صف را تعریف می‌کند. Redis منبع حقیقت، مخزن credential یا جایگزین constraintهای PostgreSQL نیست.
## الزامات
- **V83-REQ-001:** هر کلید باید قالب `<env>:<service>:<purpose>:<version>:<identity>` و جز با تأیید، expiry صریح داشته باشد.
- **V83-REQ-002:** کاربردها باید ACL user و prefix جدا داشته باشند؛ production باید replication، persistence و failover خودکار داشته باشد.
- **V83-REQ-003:** فرمان با پیچیدگی نامحدود، scan عمومی و عملیات blocking نباید در مسیر درخواست باشد.
- **V83-REQ-004:** سیاست حافظه و ظرفیت آزاد هر workload باید مستند و آزموده شود.
## ناورداها
حذف یا eviction حالت پایدار را خراب نمی‌کند؛ lock با token یکتا و compare-and-delete آزاد می‌شود؛ atomicity بین slotها فرض نمی‌شود.
## امنیت
TLS، ACL حداقل‌دسترسی، شبکه خصوصی، rotation اعتبارنامه و حذف داده حساس از log الزامی است. داده tenant namespace جدا دارد.
## مشاهده‌پذیری
حافظه، fragmentation، eviction، hit، latency فرمان، client مسدود، lag replica، failover و اتصال ردشده پایش شود.
## حالت‌های خرابی
پس از failover کلاینت با backoff محدود وصل می‌شود. OOM admission control را فعال می‌کند. replica قدیمی مجوز نوشتن پایدار نمی‌دهد.
## آزمون‌ها
ACL، expiry، eviction، ارتقای replica، reconnect storm، انقضای lock، رد payload بزرگ و restore آزموده شود.
## معیارهای پذیرش
- **V83-AC-001:** failover طی ۶۰ ثانیه بدون از‌دست‌رفتن حالت پایدار بازیابی شود.
- **V83-AC-002:** در اوج پیش‌بینی‌شده حداقل ۳۰٪ حافظه آزاد باشد.
- **V83-AC-003:** فرمان مسیر درخواست بدون تأیید پیچیده‌تر از O(log N) نباشد.
