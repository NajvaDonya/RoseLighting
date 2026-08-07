---
id: REF-RUNBOOK-PRODUCTION
locale: fa
---
# چک‌لیست تولید
پیش از اجرا: change/ADR مصوب، CI/security سبز، checksum immutable، ظرفیت، backup/PITR، migration سازگار، flag، rollback، on-call و ارتباط. حین: هویت محافظت‌شده، یک change window، canary، annotation، پایش migration/queue/DB و gate ثبت‌شده. پس از آن: synthetic purchase دوزبانه، SLO/error/latency/saturation، audit و reconciliation، evidence artifact/config و sign-off مالک. شکست هر gate توقف و rollback یا forward-fix طبق threshold مستند است.
