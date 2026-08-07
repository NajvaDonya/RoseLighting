---
id: V92
title: گردش‌کار Git
locale: fa
status: baseline
---
# گردش‌کار Git
## دامنه و موارد خارج از دامنه
branch، commit، review و integration محافظت‌شده را تعریف می‌کند؛ GUI یا editor محلی را تجویز نمی‌کند.
## الزامات
- **V92-REQ-001:** کار باید روی branch کوتاه از main جاری و commit محدود و در صورت پشتیبانی signed باشد.
- **V92-REQ-002:** PR باید هدف، ریسک، تست، migration، rollout و rollback را شرح دهد.
- **V92-REQ-003:** main باید CI، review، حل گفتگو و منع push مستقیم داشته باشد.
- **V92-REQ-004:** artifact تولیدی و secret جز با حاکمیت صریح commit نشود.
## ناورداها
main قابل release؛ authorship محفوظ؛ force-push ممنوع؛ هر PR یک هدف منسجم دارد.
## امنیت
MFA، حداقل دسترسی، secret scan، dependency review، CODEOWNERS مسیر حساس و release signed لازم است.
## مشاهده‌پذیری
lead time، سن review، زمان/خطای CI، revert، branch قدیمی و bypass پایش شود.
## حالت‌های خرابی
main خراب revert/forward-fix؛ secret ابتدا revoke؛ conflict همراه تست حل می‌شود.
## آزمون‌ها
branch protection، required check، CODEOWNERS، secret blocking، tag، revert و permission آزموده شود.
## معیارهای پذیرش
- **V92-AC-001:** همه تغییرات main از PR review‌شده باشند.
- **V92-AC-002:** median سن PR زیر دو روز کاری باشد.
- **V92-AC-003:** bypass صفر یا با incident مستند باشد.
