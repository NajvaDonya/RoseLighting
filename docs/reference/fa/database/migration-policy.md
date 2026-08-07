---
id: REF-DB-MIGRATION
locale: fa
---
# سیاست مهاجرت
migration باید append-only، review‌شده، نام یکتا و expand-migrate-contract باشد. با داده masked در مقیاس production تمرین و lock، زمان، lag و disk سنجیده شود. backfill idempotent، resumable، throttled و reconciled است. مرحله مخرب تا حذف کد قدیم و پایان retention صبر می‌کند. اجرا حداقل دسترسی، تأیید backup/PITR، مالک، stop threshold، evidence و rollback یا forward-fix آزموده دارد.
