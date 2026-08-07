---
id: V16
title: "خط مبنای عملیات توسعه"
locale: fa
direction: rtl
status: baseline
owner: Platform Operations
version: 1.0.0
counterpart: "../en/V16-devops-baseline.md"
---
# V16 — خط مبنای عملیات توسعه
## هدف/محدوده/نقش
build/deploy تکرارپذیر، امن و reversible. developer تغییر، CI verify، release owner approve و operator recover می‌کند.
## نیازمندی/قواعد
- **QLT-16-FR-001:** CI باید artifact تغییرناپذیر، SBOM، scan، signature، test و provenance بسازد و همان digest promote شود.
- **QLT-16-FR-002:** deploy باید migration gate، readiness، canary/rolling health، rollback خودکار و smoke verification داشته باشد.
- **QLT-16-BR-001:** rollback دیتابیس downgrade مخرب را فرض نمی‌کند؛ expand/migrate/contract و forward recovery اعمال می‌شود.
## داده/API/امنیت/مشاهده‌پذیری
secret از managed store و workload identity کم‌دسترسی. telemetry release، commit/digest/migration/flag را به p50/p95/p99، error، saturation و burn وصل می‌کند.
## شکست/اعتبارسنجی
gate fail مانع promotion؛ burn canary artifact/flag را rollback؛ migration با forward recovery؛ registry outage با continuity. rebuild clean، signature، env موقت، rehearsal، rollback، restore و chaos.
## پذیرش
- **QLT-16-AC-001:** rebuild از source artifact/provenance معادل و قابل‌تأیید بدهد.
- **QLT-16-AC-002:** تمرین فصلی رفتار سالم را در RTO و بدون loss فراتر از RPO بازگرداند.
## وابستگی/ردیابی
V02–V03، V15، V17–V18. FR-001→CI؛ FR-002→deployment exercise.
