# RCP Bilingual Glossary

| Canonical English | فارسی مصوب | Implementation meaning |
|---|---|---|
| Product family | خانواده محصول | Group of coordinated products; not a sellable SKU |
| Product variant | تنوع محصول | Sellable SKU with concrete attributes |
| Dealer | همکار فروش | Approved B2B account; never an unverified role claim |
| Reservation | رزرو موجودی | Time-bounded allocation reducing available stock |
| Order snapshot | تصویر ثابت سفارش | Immutable commercial facts captured at placement |
| Idempotency | بی‌اثری تکرار | Repeating the same command creates no duplicate effect |
| Outbox | صندوق خروجی رویداد | Transactional event-delivery record |
| Soft delete | حذف نرم | Reversible hiding where restoration is meaningful |
| Audit log | گزارش ممیزی | Append-only security/business evidence |
| Service-level indicator (SLI) | شاخص سطح خدمت | Directly measured reliability signal |
| Service-level objective (SLO) | هدف سطح خدمت | Target for an SLI over a stated window |
| Error budget | بودجه خطا | Allowed unreliability derived from an SLO |
| Visualizer | تصویرساز | AI-assisted room/product rendering |
| Curated filter page | صفحه فیلتر گزینش‌شده | Deliberately authored, canonical, indexable landing page |
| Risk-based coverage | پوشش مبتنی بر ریسک | Test depth selected by impact and likelihood, not one global percentage |

Protocols, identifiers, code symbols, requirement IDs, and technology names remain English. “MUST/SHALL” maps to «باید», “MUST NOT” to «نباید», “SHOULD” to «بهتر است», and “MAY” to «می‌تواند».
