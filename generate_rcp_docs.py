from pathlib import Path
from textwrap import dedent

ROOT = Path(__file__).parent
DOCS = ROOT / "docs"

VERSIONS = [
    ("Product Requirements Document", "سند نیازمندی‌های محصول"),
    ("Architecture Specification", "مشخصات معماری"),
    ("Database Design and ERD", "طراحی پایگاه داده و ERD"),
    ("Domain and Business Scope", "دامنه و محدوده کسب‌وکار"),
    ("API Foundation", "مبانی API"),
    ("Design System Foundation", "مبانی سیستم طراحی"),
    ("Website Experience", "تجربه وب‌سایت"),
    ("Admin Experience", "تجربه پنل مدیریت"),
    ("Catalog Foundation", "مبانی کاتالوگ"),
    ("Commerce Foundation", "مبانی تجارت"),
    ("Inventory Foundation", "مبانی موجودی"),
    ("CMS Foundation", "مبانی مدیریت محتوا"),
    ("Analytics Foundation", "مبانی تحلیل داده"),
    ("Business Rules Catalog", "کاتالوگ قواعد کسب‌وکار"),
    ("Security Baseline", "خط مبنای امنیت"),
    ("DevOps Baseline", "خط مبنای عملیات توسعه"),
    ("Reliability and Observability", "قابلیت اطمینان و مشاهده‌پذیری"),
    ("Enterprise Testing Strategy", "راهبرد تست سازمانی"),
    ("Enterprise SEO Strategy", "راهبرد سئوی سازمانی"),
    ("AI Features and Intelligent Commerce", "قابلیت‌های هوش مصنوعی و تجارت هوشمند"),
    ("Mobile App Architecture", "معماری اپلیکیشن موبایل"),
    ("PWA Architecture", "معماری PWA"),
    ("Authentication Deep Dive", "بررسی عمیق احراز هویت"),
    ("RBAC and Permission Matrix", "RBAC و ماتریس دسترسی"),
    ("User Management", "مدیریت کاربران"),
    ("Notification Engine", "موتور اعلان‌ها"),
    ("Activity Feed", "خوراک فعالیت‌ها"),
    ("Audit System", "سامانه ممیزی"),
    ("Settings Engine", "موتور تنظیمات"),
    ("Feature Flags", "پرچم‌های قابلیت"),
    ("Product Engine", "موتور محصول"),
    ("Category Engine", "موتور دسته‌بندی"),
    ("Brand Engine", "موتور برند"),
    ("Family Engine", "موتور خانواده محصول"),
    ("Variant Engine", "موتور تنوع محصول"),
    ("Pricing Engine", "موتور قیمت‌گذاری"),
    ("Discount Engine", "موتور تخفیف"),
    ("Coupon Engine", "موتور کوپن"),
    ("Dealer Pricing", "قیمت‌گذاری همکاران"),
    ("Inventory Engine", "موتور موجودی"),
    ("Cart", "سبد خرید"),
    ("Checkout", "تسویه‌حساب"),
    ("Order Lifecycle", "چرخه عمر سفارش"),
    ("Payment Architecture", "معماری پرداخت"),
    ("Invoice", "صورتحساب"),
    ("Shipment", "ارسال"),
    ("Returns", "مرجوعی"),
    ("Refund", "بازپرداخت"),
    ("Warranty", "گارانتی"),
    ("CRM Integration", "یکپارچه‌سازی CRM"),
    ("AI Infrastructure", "زیرساخت هوش مصنوعی"),
    ("AI Prompt Library", "کتابخانه پرامپت"),
    ("AI Visualizer", "تصویرساز هوش مصنوعی"),
    ("AI Recommendation Engine", "موتور پیشنهاددهی هوشمند"),
    ("AI Search", "جست‌وجوی هوشمند"),
    ("AI Learning Engine", "موتور یادگیری هوشمند"),
    ("AI Cost Optimization", "بهینه‌سازی هزینه هوش مصنوعی"),
    ("AI Analytics", "تحلیل هوش مصنوعی"),
    ("AI Monitoring", "پایش هوش مصنوعی"),
    ("AI SDK", "کیت توسعه هوش مصنوعی"),
    ("Blog", "بلاگ"),
    ("Landing Pages", "صفحات فرود"),
    ("Banner Manager", "مدیریت بنر"),
    ("Media Library", "کتابخانه رسانه"),
    ("SEO Manager", "مدیریت سئو"),
    ("Dynamic Forms", "فرم‌های پویا"),
    ("FAQ", "پرسش‌های متداول"),
    ("Static Pages", "صفحات ثابت"),
    ("Project Gallery", "گالری پروژه‌ها"),
    ("Content Workflow", "گردش کار محتوا"),
    ("Dashboard", "داشبورد"),
    ("KPI Engine", "موتور شاخص‌های کلیدی"),
    ("Reports", "گزارش‌ها"),
    ("Sales Analytics", "تحلیل فروش"),
    ("Customer Analytics", "تحلیل مشتری"),
    ("Dealer Analytics", "تحلیل همکاران"),
    ("AI Analytics Platform", "پلتفرم تحلیل هوش مصنوعی"),
    ("Marketing Analytics", "تحلیل بازاریابی"),
    ("Export System", "سامانه خروجی"),
    ("BI Integration", "یکپارچه‌سازی هوش تجاری"),
    ("Caching", "کش"),
    ("Queue System", "سامانه صف"),
    ("Redis Strategy", "راهبرد Redis"),
    ("Search Engine", "موتور جست‌وجو"),
    ("Elasticsearch", "الستیک‌سرچ"),
    ("Storage", "ذخیره‌سازی"),
    ("CDN", "شبکه توزیع محتوا"),
    ("Monitoring", "پایش"),
    ("Logging", "ثبت رویداد"),
    ("Disaster Recovery", "بازیابی بحران"),
    ("Coding Standards", "استانداردهای کدنویسی"),
    ("Git Workflow", "گردش کار Git"),
    ("Release Strategy", "راهبرد انتشار"),
    ("Migration Strategy", "راهبرد مهاجرت"),
    ("Testing Handbook", "راهنمای تست"),
    ("Performance Handbook", "راهنمای کارایی"),
    ("Security Handbook", "راهنمای امنیت"),
    ("Deployment Runbook", "راهنمای عملیاتی استقرار"),
    ("Architecture Decision Records", "سوابق تصمیم‌های معماری"),
    ("Final Technical Specification", "مشخصات فنی نهایی"),
]

PHASES = {
    range(1, 21): ("Foundation", "بنیان"),
    range(21, 31): ("Platform Foundation", "بنیان پلتفرم"),
    range(31, 41): ("Commerce Engine", "موتور تجارت"),
    range(41, 51): ("Orders", "سفارش‌ها"),
    range(51, 61): ("AI Platform", "پلتفرم هوش مصنوعی"),
    range(61, 71): ("CMS", "مدیریت محتوا"),
    range(71, 81): ("Analytics", "تحلیل داده"),
    range(81, 91): ("Infrastructure", "زیرساخت"),
    range(91, 101): ("Engineering", "مهندسی"),
}

PREFIXES = {
    range(1, 5): "PRD",
    range(5, 9): "PLT",
    range(9, 15): "DOM",
    range(15, 21): "QLT",
    range(21, 31): "FND",
    range(31, 41): "CAT",
    range(41, 51): "ORD",
    range(51, 61): "AI",
    range(61, 71): "CMS",
    range(71, 81): "ANL",
    range(81, 91): "INF",
    range(91, 101): "ENG",
}


def lookup(mapping: dict, number: int):
    return next(value for key, value in mapping.items() if number in key)


def slug(title: str) -> str:
    return "-".join(
        "".join(ch.lower() if ch.isalnum() else " " for ch in title).split()
    )


def nav(number: int, locale: str) -> str:
    links = []
    if number > 1:
        prev_title = VERSIONS[number - 2][0]
        links.append(f"[← V{number-1:02d}](V{number-1:02d}-{slug(prev_title)}.md)")
    links.append("[Index](INDEX.md)")
    if number < 100:
        next_title = VERSIONS[number][0]
        links.append(f"[V{number+1:02d} →](V{number+1:02d}-{slug(next_title)}.md)")
    return " · ".join(links)


def en_document(number: int, title: str, fa_title: str) -> str:
    phase, _ = lookup(PHASES, number)
    prefix = lookup(PREFIXES, number)
    rid = f"{prefix}-{number:02d}"
    special = SPECIAL_EN.get(number, "")
    return dedent(
        f"""\
        ---
        id: V{number:02d}
        title: "{title}"
        locale: en
        status: baseline
        owner: RCP Architecture
        version: 1.0.0
        counterpart: "../fa/V{number:02d}-{slug(title)}.md"
        ---

        # V{number:02d} — {title}

        **Program:** RoseLighting (RCP)  
        **Phase:** {phase}  
        **Normative language:** MUST, MUST NOT, SHOULD and MAY are interpreted as requirements.

        {nav(number, "en")}

        ## 1. Purpose

        This specification defines the expected behavior, boundaries, quality attributes and acceptance criteria for **{title}**. It is implementation-oriented but technology choices remain subordinate to business invariants.

        ## 2. Outcomes

        - Deliver a consistent, premium and RTL-first commerce experience.
        - Preserve correctness under retries, concurrent requests and partial dependency failure.
        - Expose measurable service-level indicators and auditable business decisions.
        - Keep the modular monolith separable through explicit ownership and contracts.

        ## 3. Scope

        **In scope:** domain behavior, authorization, data ownership, API contracts, operational signals and acceptance tests for {title}.  
        **Out of scope:** speculative features without an approved use case, provider-specific coupling, and targets without a measurement window.

        ## 4. Actors

        | Actor | Responsibility |
        |---|---|
        | Visitor | Browse public content without privileged access |
        | Customer | Manage own profile, projects, carts and orders |
        | Dealer | Use approved B2B pricing and project workflows |
        | Operator | Execute explicitly granted back-office actions |
        | Administrator | Configure policies; no implicit access beyond assigned permissions |
        | System | Run scheduled, queued and event-driven work idempotently |

        ## 5. Functional requirements

        - **{rid}-FR-001:** The platform MUST expose {title} capabilities only through documented use cases.
        - **{rid}-FR-002:** Every state-changing request MUST validate identity, permission, input and current state.
        - **{rid}-FR-003:** Mutations susceptible to retry MUST accept an idempotency key or enforce an equivalent uniqueness invariant.
        - **{rid}-FR-004:** User-visible state MUST have a stable identifier, lifecycle status and audit timestamps.
        - **{rid}-FR-005:** Administrative bulk operations MUST provide preview, bounded execution and an outcome report.
        - **{rid}-FR-006:** Public behavior MUST support Persian RTL; English content MUST remain structurally equivalent.

        ## 6. Business rules

        - **{rid}-BR-001:** Server-side policy is authoritative; client calculations are advisory.
        - **{rid}-BR-002:** Deleted business records are unavailable to normal queries and retained according to policy.
        - **{rid}-BR-003:** A transition is rejected with `409 Conflict` when the current state no longer permits it.
        - **{rid}-BR-004:** Monetary values use integer minor units and an explicit ISO currency.
        - **{rid}-BR-005:** Time is stored in UTC and rendered in the user's configured locale and time zone.

        ## 7. Data and lifecycle

        - UUID identifiers; `createdAt`, `updatedAt`, optional `deletedAt`, and optimistic concurrency version.
        - Foreign-key deletion defaults to `RESTRICT`; destructive cascades require an ADR.
        - Personally identifiable information is classified, minimized and assigned a retention period.
        - Domain events are persisted transactionally through an outbox when external side effects are required.

        ## 8. API contract

        - Base path: `/api/v1`; JSON encoded as UTF-8; timestamps use RFC 3339.
        - Validation errors use `application/problem+json` with stable machine-readable codes.
        - Cursor pagination is preferred for mutable feeds; bounded offset pagination MAY be used for admin reports.
        - Commands return the resulting resource or an operation reference; asynchronous work returns `202 Accepted`.

        ## 9. Security and privacy

        - Deny by default; permission checks occur in the application layer and are covered by negative tests.
        - Sensitive fields MUST NOT appear in logs, analytics payloads, URLs or cache keys.
        - Rate limits are actor- and risk-aware. File inputs require MIME inspection, size limits and malware scanning.
        - Audit entries are append-only and record actor, action, target, outcome, correlation ID and safe change summary.

        ## 10. Reliability and observability

        - Define availability, latency and correctness SLIs before production launch.
        - Propagate correlation and trace context through HTTP, database, queue and external-provider calls.
        - Retries use exponential backoff with jitter and occur only for transient, idempotent operations.
        - Queue jobs have bounded attempts, a dead-letter path and an operator-visible recovery procedure.

        ## 11. Failure modes

        | Failure | Required behavior |
        |---|---|
        | Invalid input | Reject with field-level errors; no write |
        | Stale state | Return `409`; include safe recovery guidance |
        | Dependency timeout | Abort or enqueue safely; never duplicate effects |
        | Permission denial | Return `403`; do not reveal protected resource existence |
        | Partial asynchronous failure | Preserve status, retry budget and operator diagnostics |

        ## 12. Verification

        - Unit tests cover pure policies, validation and state transitions.
        - Integration tests use PostgreSQL/Redis-compatible test services and verify constraints.
        - API tests cover success, validation, authentication, authorization, conflict and idempotent replay.
        - Critical user journeys receive Playwright tests in Persian RTL at mobile and desktop viewports.
        - Performance gates report p50/p95/p99 under a named dataset, concurrency and environment.

        ## 13. Acceptance criteria

        - **{rid}-AC-001:** All requirements have traceable tests or an approved exception.
        - **{rid}-AC-002:** Unauthorized and cross-account access is denied and audited where appropriate.
        - **{rid}-AC-003:** Duplicate delivery or retry does not create duplicate business effects.
        - **{rid}-AC-004:** Operational dashboards expose latency, errors, throughput and saturation.
        - **{rid}-AC-005:** Persian and English documents pass structural parity checks.

        {special}

        ## 14. Decisions and dependencies

        Unresolved product policy MUST be recorded in the decision log before implementation. Architecture-changing choices require an ADR. This document depends on the Master PRD, domain model, security baseline and testing strategy.

        ## 15. Traceability

        | Requirement family | Evidence |
        |---|---|
        | Functional | API/component/integration tests |
        | Business rules | Unit and state-transition tests |
        | Security | Authorization matrix and abuse tests |
        | Reliability | SLI dashboard and recovery exercise |
        | Localization | RTL visual and accessibility checks |

        {nav(number, "en")}
        """
    )


def fa_document(number: int, title: str, fa_title: str) -> str:
    _, phase = lookup(PHASES, number)
    prefix = lookup(PREFIXES, number)
    rid = f"{prefix}-{number:02d}"
    special = SPECIAL_FA.get(number, "")
    return dedent(
        f"""\
        ---
        id: V{number:02d}
        title: "{fa_title}"
        locale: fa
        direction: rtl
        status: baseline
        owner: RCP Architecture
        version: 1.0.0
        counterpart: "../en/V{number:02d}-{slug(title)}.md"
        ---

        # V{number:02d} — {fa_title}

        **برنامه:** RoseLighting (RCP)  
        **بخش:** {phase}  
        **زبان هنجاری:** «باید»، «نباید»، «بهتر است» و «می‌تواند» بیانگر الزام هستند.

        {nav(number, "fa")}

        ## ۱. هدف

        این سند رفتار مورد انتظار، مرزها، ویژگی‌های کیفی و معیارهای پذیرش **{fa_title}** را تعریف می‌کند. سند برای پیاده‌سازی نوشته شده است، اما انتخاب فناوری تابع قواعد ثابت کسب‌وکار است.

        ## ۲. نتایج مورد انتظار

        - ارائه تجربه تجاری یکپارچه، ممتاز و RTL-first.
        - حفظ صحت در retry، درخواست‌های هم‌زمان و خرابی جزئی وابستگی‌ها.
        - ایجاد شاخص‌های قابل‌اندازه‌گیری و تصمیم‌های کسب‌وکاری قابل ممیزی.
        - حفظ قابلیت جداسازی modular monolith از طریق مالکیت و قراردادهای صریح.

        ## ۳. محدوده

        **در محدوده:** رفتار دامنه، مجوز، مالکیت داده، قرارداد API، سیگنال‌های عملیاتی و تست پذیرش {fa_title}.  
        **خارج از محدوده:** قابلیت بدون use case تأییدشده، وابستگی غیرضروری به provider و هدف فاقد بازه اندازه‌گیری.

        ## ۴. نقش‌ها

        | نقش | مسئولیت |
        |---|---|
        | بازدیدکننده | مشاهده محتوای عمومی بدون دسترسی ویژه |
        | مشتری | مدیریت پروفایل، پروژه، سبد و سفارش خود |
        | همکار | استفاده از قیمت B2B و گردش کار پروژه پس از تأیید |
        | اپراتور | اجرای عملیات پنل بر اساس مجوز صریح |
        | مدیر | تنظیم سیاست‌ها؛ بدون دسترسی ضمنی فراتر از مجوز |
        | سامانه | اجرای idempotent کارهای زمان‌بندی‌شده، صفی و رویدادمحور |

        ## ۵. نیازمندی‌های عملکردی

        - **{rid}-FR-001:** قابلیت‌های {fa_title} فقط از طریق use caseهای مستند ارائه شوند.
        - **{rid}-FR-002:** هر درخواست تغییردهنده وضعیت باید هویت، مجوز، ورودی و وضعیت فعلی را اعتبارسنجی کند.
        - **{rid}-FR-003:** mutation قابل retry باید idempotency key بپذیرد یا قید یکتایی معادل داشته باشد.
        - **{rid}-FR-004:** وضعیت قابل مشاهده برای کاربر باید شناسه پایدار، مرحله چرخه عمر و زمان ممیزی داشته باشد.
        - **{rid}-FR-005:** عملیات گروهی مدیریت باید preview، اجرای محدود و گزارش نتیجه داشته باشد.
        - **{rid}-FR-006:** رفتار عمومی باید فارسی RTL را پشتیبانی کند و محتوای انگلیسی از نظر ساختاری هم‌ارز باشد.

        ## ۶. قواعد کسب‌وکار

        - **{rid}-BR-001:** سیاست سمت سرور مرجع نهایی است؛ محاسبات client صرفاً راهنما هستند.
        - **{rid}-BR-002:** رکورد حذف‌شده در query عادی نمایش داده نمی‌شود و طبق سیاست نگهداری می‌گردد.
        - **{rid}-BR-003:** transition نامعتبر نسبت به وضعیت فعلی با `409 Conflict` رد می‌شود.
        - **{rid}-BR-004:** مبلغ با کوچک‌ترین واحد صحیح و ISO currency صریح ذخیره می‌شود.
        - **{rid}-BR-005:** زمان با UTC ذخیره و مطابق locale و time zone کاربر نمایش داده می‌شود.

        ## ۷. داده و چرخه عمر

        - شناسه UUID؛ فیلدهای `createdAt`، `updatedAt`، `deletedAt` اختیاری و نسخه optimistic concurrency.
        - حذف foreign key به‌صورت پیش‌فرض `RESTRICT` است؛ cascade مخرب نیازمند ADR است.
        - اطلاعات هویتی طبقه‌بندی، کمینه و دارای زمان نگهداری مشخص هستند.
        - در side effect خارجی، domain event با outbox و در همان transaction ثبت می‌شود.

        ## ۸. قرارداد API

        - مسیر پایه `/api/v1`، JSON با UTF-8 و زمان بر اساس RFC 3339.
        - خطای اعتبارسنجی با `application/problem+json` و کد ماشینی پایدار بازگردد.
        - برای feed متغیر cursor pagination و برای گزارش محدود مدیریت offset pagination مجاز است.
        - command منبع نهایی یا operation reference برمی‌گرداند؛ کار async با `202 Accepted` پاسخ می‌دهد.

        ## ۹. امنیت و حریم خصوصی

        - دسترسی پیش‌فرض بسته است؛ کنترل مجوز در application layer و با تست منفی پوشش داده می‌شود.
        - فیلد حساس نباید در log، analytics، URL یا cache key قرار گیرد.
        - rate limit بر اساس نقش و ریسک است. فایل با MIME inspection، محدودیت حجم و malware scan بررسی می‌شود.
        - audit append-only و شامل actor، action، target، outcome، correlation ID و خلاصه امن تغییر است.

        ## ۱۰. قابلیت اطمینان و مشاهده‌پذیری

        - پیش از production برای availability، latency و correctness شاخص SLI تعریف شود.
        - correlation و trace context در HTTP، database، queue و provider خارجی منتقل شود.
        - retry فقط برای خطای موقت و عملیات idempotent، با exponential backoff و jitter انجام شود.
        - job صف دارای سقف تلاش، dead-letter path و راهنمای بازیابی اپراتور باشد.

        ## ۱۱. حالت‌های شکست

        | شکست | رفتار الزامی |
        |---|---|
        | ورودی نامعتبر | رد با خطای فیلدی؛ بدون write |
        | وضعیت قدیمی | پاسخ `409` همراه راهنمای بازیابی امن |
        | timeout وابستگی | لغو یا enqueue امن؛ بدون side effect تکراری |
        | رد مجوز | پاسخ `403` بدون افشای وجود منبع حفاظت‌شده |
        | شکست جزئی async | حفظ status، بودجه retry و اطلاعات تشخیصی |

        ## ۱۲. اعتبارسنجی

        - unit test برای policy خالص، validation و state transition.
        - integration test با سرویس تست سازگار با PostgreSQL/Redis و بررسی constraintها.
        - API test برای success، validation، authentication، authorization، conflict و replay.
        - Playwright برای جریان حیاتی فارسی RTL در mobile و desktop.
        - gate کارایی با p50/p95/p99 و dataset، concurrency و environment نام‌گذاری‌شده.

        ## ۱۳. معیارهای پذیرش

        - **{rid}-AC-001:** همه نیازمندی‌ها تست traceable یا استثنای تأییدشده داشته باشند.
        - **{rid}-AC-002:** دسترسی بدون مجوز و cross-account رد و در صورت نیاز audit شود.
        - **{rid}-AC-003:** تحویل یا retry تکراری، اثر کسب‌وکاری تکراری ایجاد نکند.
        - **{rid}-AC-004:** dashboard عملیاتی latency، error، throughput و saturation را نمایش دهد.
        - **{rid}-AC-005:** اسناد فارسی و انگلیسی از بررسی هم‌ارزی ساختاری عبور کنند.

        {special}

        ## ۱۴. تصمیم‌ها و وابستگی‌ها

        سیاست محصول حل‌نشده باید پیش از پیاده‌سازی در decision log ثبت شود. تصمیم تغییردهنده معماری نیازمند ADR است. این سند به Master PRD، مدل دامنه، خط مبنای امنیت و راهبرد تست وابسته است.

        ## ۱۵. ردیابی

        | خانواده نیازمندی | شاهد |
        |---|---|
        | عملکردی | تست API، component یا integration |
        | قواعد کسب‌وکار | unit test و state-transition test |
        | امنیت | ماتریس مجوز و abuse test |
        | قابلیت اطمینان | dashboard شاخص و recovery exercise |
        | بومی‌سازی | بررسی RTL، visual و accessibility |

        {nav(number, "fa")}
        """
    )


SPECIAL_EN = {
    1: dedent("""\
        ## Product baseline
        The initial release covers public website, admin, identity, catalog, cart, order, payment orchestration, inventory, CMS, media, analytics, settings and notifications. AI visualizer is released behind a feature flag after its privacy and quality gates pass. B2B pricing is account-approved and never inferred from a public role claim.

        **North-star measures:** qualified conversion, checkout completion, repeat purchase, dealer activation and AI-assisted conversion. Each metric requires an owner, event dictionary and anti-gaming guardrail.
    """),
    2: dedent("""\
        ## Architecture baseline
        Phase 1 is a TypeScript monorepo with Next.js website/admin and a NestJS modular monolith. PostgreSQL is authoritative; Redis is ephemeral coordination/cache; BullMQ performs asynchronous work. Modules communicate through application interfaces and domain events, not cross-module table access.

        ```mermaid
        flowchart LR
            Web[NextWebsite] --> API[NestAPI]
            Admin[NextAdmin] --> API
            API --> PG[(PostgreSQL)]
            API --> Redis[(Redis)]
            API --> Queue[BullMQ]
            Queue --> Providers[ExternalProviders]
        ```
    """),
    3: dedent("""\
        ## Core aggregates
        Identity owns User, Role and Permission. Catalog owns Category, Product, Family and Variant. Commerce owns Cart and Order; Inventory owns Warehouse, Stock and Movement. Payment and Shipment records are provider-neutral. AI owns projects, assets, runs and evaluations. Cross-aggregate references use IDs and application services.
    """),
    18: dedent("""\
        ## Testing policy
        Coverage is risk-based: changed critical business rules require branch coverage and mutation-sensitive tests; a global percentage alone cannot prove quality. Mocks are preferred for unit boundaries, while integration/API tests use disposable infrastructure. External payment, SMS and AI providers use contract-compliant sandboxes or recorded deterministic fakes when a real sandbox is unavailable.
    """),
    19: dedent("""\
        ## SEO policy
        Public canonical routes are `/products/{slug}`, `/categories/{slug}`, `/brands/{slug}`, `/collections/{slug}`, `/blog/{slug}` and `/projects/{slug}`. Search, cart, checkout, account and admin are not indexable. Filter pages are indexable only when explicitly curated with unique intent and canonical content. Google no longer relies on `rel=next/prev`; pagination requires self-canonicals and crawlable links.
    """),
    20: dedent("""\
        ## AI release gates
        AI suggestions are advisory and disclose uncertainty. Room images require purpose consent, retention controls and deletion. Recommendations combine deterministic compatibility filters with ranked retrieval; unavailable products are excluded before ranking. Visualizer quality is evaluated on a versioned reference set for placement, scale, perspective, lighting and harmful artifacts.
    """),
}

SPECIAL_FA = {
    1: dedent("""\
        ## خط مبنای محصول
        انتشار اولیه وب‌سایت، مدیریت، هویت، کاتالوگ، سبد، سفارش، هماهنگی پرداخت، موجودی، CMS، رسانه، تحلیل، تنظیمات و اعلان را پوشش می‌دهد. تصویرساز AI پس از عبور از gate حریم خصوصی و کیفیت، پشت feature flag منتشر می‌شود. قیمت B2B فقط برای حساب تأییدشده است و از claim عمومی نقش استنباط نمی‌شود.

        **شاخص‌های اصلی:** conversion واجد شرایط، تکمیل checkout، خرید مجدد، فعال‌سازی همکار و conversion کمک‌گرفته از AI. هر شاخص owner، event dictionary و guardrail ضد دست‌کاری دارد.
    """),
    2: dedent("""\
        ## خط مبنای معماری
        فاز اول monorepo تایپ‌اسکریپت شامل website/admin با Next.js و modular monolith با NestJS است. PostgreSQL مرجع نهایی، Redis محل داده موقت و هماهنگی، و BullMQ مجری کار async است. ارتباط moduleها با application interface و domain event انجام می‌شود، نه دسترسی مستقیم به جدول module دیگر.

        ```mermaid
        flowchart LR
            Web[NextWebsite] --> API[NestAPI]
            Admin[NextAdmin] --> API
            API --> PG[(PostgreSQL)]
            API --> Redis[(Redis)]
            API --> Queue[BullMQ]
            Queue --> Providers[ExternalProviders]
        ```
    """),
    3: dedent("""\
        ## Aggregateهای اصلی
        Identity مالک User، Role و Permission است. Catalog مالک Category، Product، Family و Variant؛ Commerce مالک Cart و Order؛ Inventory مالک Warehouse، Stock و Movement است. Payment و Shipment مستقل از provider مدل می‌شوند. AI مالک project، asset، run و evaluation است. ارجاع بین aggregateها با ID و application service انجام می‌شود.
    """),
    18: dedent("""\
        ## سیاست تست
        coverage مبتنی بر ریسک است: قواعد حیاتی تغییرکرده به branch coverage و تست حساس به mutation نیاز دارند و درصد کلی به‌تنهایی کیفیت را اثبات نمی‌کند. mock برای مرز unit مناسب است؛ integration/API از زیرساخت disposable استفاده می‌کند. برای payment، SMS و AI از sandbox منطبق با contract یا fake قطعی ضبط‌شده استفاده می‌شود.
    """),
    19: dedent("""\
        ## سیاست SEO
        مسیرهای canonical عمومی شامل `/products/{slug}`، `/categories/{slug}`، `/brands/{slug}`، `/collections/{slug}`، `/blog/{slug}` و `/projects/{slug}` هستند. search، cart، checkout، account و admin index نمی‌شوند. صفحه filter فقط با intent مستقل و محتوای canonical اختصاصی قابل index است. گوگل دیگر به `rel=next/prev` متکی نیست؛ pagination باید self-canonical و لینک crawlable داشته باشد.
    """),
    20: dedent("""\
        ## gate انتشار هوش مصنوعی
        پیشنهاد AI مشورتی است و عدم قطعیت را اعلام می‌کند. تصویر اتاق به رضایت هدف‌محور، کنترل retention و حذف نیاز دارد. پیشنهاد محصول ابتدا فیلتر قطعی سازگاری و سپس ranking دارد؛ محصول ناموجود پیش از ranking حذف می‌شود. کیفیت visualizer با reference set نسخه‌دار برای placement، scale، perspective، lighting و artifact زیان‌آور ارزیابی می‌شود.
    """),
}


REFERENCE_DOCS = {
    "architecture/domain-model.md": """# RCP Domain Model

## Bounded contexts
Identity, Catalog, Pricing, Inventory, Commerce, Ordering, Fulfillment, Content, Media, AI, Analytics and Platform are separately owned contexts. A context may read another context only through a published query contract or replicated projection.

```mermaid
flowchart LR
    Identity --> Commerce
    Catalog --> Pricing
    Catalog --> Inventory
    Pricing --> Commerce
    Inventory --> Ordering
    Commerce --> Ordering
    Ordering --> Fulfillment
    Catalog --> AI
    Commerce --> Analytics
    Ordering --> Analytics
```

## Aggregate invariants
- Product publication requires an active category, at least one sellable variant, media and valid pricing.
- Inventory on hand cannot be negative; available equals on-hand minus active reservations.
- Order totals are immutable snapshots after placement; later price changes do not rewrite history.
- Payment callbacks are deduplicated by provider event ID.
- Category cycles are rejected and subtree moves are transactional.
""",
    "database/ERD.md": """# Core ERD

```mermaid
erDiagram
    USER ||--o{ ADDRESS : owns
    USER ||--o{ ORDER : places
    USER }o--o{ ROLE : assigned
    ROLE }o--o{ PERMISSION : grants
    CATEGORY ||--o{ CATEGORY : parent
    CATEGORY ||--o{ PRODUCT : classifies
    PRODUCT_FAMILY ||--o{ PRODUCT : groups
    PRODUCT ||--o{ PRODUCT_VARIANT : has
    PRODUCT }o--o{ ATTRIBUTE_VALUE : describes
    PRODUCT_VARIANT ||--o{ INVENTORY : stocked
    WAREHOUSE ||--o{ INVENTORY : contains
    CART ||--o{ CART_ITEM : contains
    ORDER ||--|{ ORDER_ITEM : snapshots
    ORDER ||--o{ PAYMENT : paid_by
    ORDER ||--o{ SHIPMENT : fulfilled_by
    USER ||--o{ VISUALIZER_PROJECT : owns
    VISUALIZER_PROJECT ||--o{ AI_RUN : executes
```

All business tables use UUID primary keys, UTC audit timestamps and explicit lifecycle status. Soft delete applies only where restoration is meaningful; immutable ledgers use reversal entries rather than deletion.
""",
    "database/data-dictionary.md": """# Data Dictionary

| Context | Entity | Purpose | Key constraints |
|---|---|---|---|
| Identity | User | Customer/operator identity | normalized phone/email unique when present |
| Identity | Role/Permission | Authorization policy | stable permission key unique |
| Catalog | Category | Hierarchical navigation | unique slug, no cycles |
| Catalog | Product | Merchandising identity | unique slug, family optional |
| Catalog | ProductVariant | Sellable SKU | SKU globally unique |
| Pricing | Price | Effective monetary offer | currency and validity range |
| Inventory | Inventory | Warehouse/variant balance | pair unique; nonnegative on-hand |
| Inventory | Movement | Immutable stock ledger | signed quantity and reason |
| Commerce | Cart/CartItem | Pre-order intent | one active cart per scope |
| Ordering | Order/OrderItem | Immutable purchase snapshot | public number unique |
| Payment | Payment | Provider-neutral attempt | provider reference unique |
| Fulfillment | Shipment | Delivery lifecycle | tracking unique per carrier |
| AI | VisualizerProject/AIJob | User project and execution | retention and consent recorded |
| System | AuditLog/Outbox | Compliance and delivery | append-only; event key unique |
""",
    "database/index-strategy.md": """# Index Strategy

- Every index must support a named query and be verified with `EXPLAIN (ANALYZE, BUFFERS)` on production-like data.
- Partial indexes exclude soft-deleted rows where normal queries do the same.
- Unique slugs are scoped explicitly; uniqueness with nullable columns is tested.
- GIN full-text indexes use Persian-aware normalization validated against the search corpus.
- Order, movement, audit and event tables are candidates for time partitioning only after measured growth.
- Redundant indexes are removed after observing write cost and query plans.
""",
    "database/migration-policy.md": """# Migration Policy

Use expand/migrate/contract. Schema expansion is backward compatible; data backfills are resumable and metered; application cutover is feature-flagged; contract occurs only after old readers disappear. Every migration has lock-risk analysis, backup verification, forward recovery and production rehearsal. Destructive rollback is not assumed safe.
""",
    "api/conventions.md": """# API Conventions

- REST JSON under `/api/v1`; OpenAPI is the contract source.
- `application/problem+json` errors include `type`, `title`, `status`, `code`, `detail`, `instance`, `correlationId` and field errors.
- Mutation retries use `Idempotency-Key`; replay returns the original compatible result.
- OAuth-style bearer access tokens are short lived; refresh tokens rotate and reuse revokes the family.
- Filtering is allow-listed; sorting is stable and always has a unique tiebreaker.
- Optimistic updates use `ETag`/`If-Match` or a version field.
""",
    "api/error-catalog.md": """# Error Catalog

| Code | HTTP | Meaning |
|---|---:|---|
| AUTH_REQUIRED | 401 | Valid authentication required |
| PERMISSION_DENIED | 403 | Actor lacks permission |
| RESOURCE_NOT_FOUND | 404 | Resource unavailable in actor scope |
| VALIDATION_FAILED | 422 | One or more fields invalid |
| STATE_CONFLICT | 409 | Current lifecycle state rejects command |
| IDEMPOTENCY_CONFLICT | 409 | Key reused with different payload |
| RATE_LIMITED | 429 | Risk-based quota exceeded |
| DEPENDENCY_UNAVAILABLE | 503 | Temporary provider failure |
""",
    "backend/nestjs-architecture.md": """# NestJS Architecture

Each bounded context contains `domain`, `application`, `infrastructure` and `presentation`. Domain code imports no NestJS or Prisma package. Application use cases own transactions and authorization. Prisma adapters implement repository ports. Controllers translate transport DTOs and never contain business rules. Cross-context effects use outbox events; direct imports are checked by dependency rules.
""",
    "frontend/nextjs-architecture.md": """# Next.js Architecture

Website and admin use App Router. Server Components are the default; Client Components are limited to interaction boundaries. Public pages use cache tags and explicit revalidation. Authentication-sensitive data is never placed in shared caches. URL state owns filters and pagination. Forms share schema-derived validation while the API remains authoritative.
""",
    "frontend/rtl-accessibility.md": """# RTL and Accessibility

- Root direction follows locale; use logical CSS properties, not left/right assumptions.
- Persian numbers, currency and dates use explicit product policy.
- Keyboard order follows visual and semantic order; focus is visible and restored after dialogs.
- Components meet WCAG 2.2 AA; automated axe checks complement manual screen-reader testing.
- Motion respects `prefers-reduced-motion`; color is never the only status signal.
""",
    "ui/design-tokens.md": """# Design Tokens

Tokens are semantic: surface, text, border, action, status, spacing, radius, elevation, typography and motion. Components consume semantic tokens rather than raw values. Light/dark and RTL are themes over the same semantics. Contrast and typography are validated for Persian glyphs and luxury-brand readability.
""",
    "security/security-architecture.md": """# Security Architecture

Threat modeling follows trust boundaries for browser, API, database, Redis, workers, object storage and providers. Controls include deny-by-default RBAC, rotating refresh tokens, CSRF protection for cookie flows, output encoding, CSP, parameterized data access, upload quarantine, secret rotation, encrypted transport/storage, tamper-evident audit and rate limits. OWASP ASVS Level 2 is the baseline; payment scope is minimized through hosted/tokenized providers.
""",
    "security/permission-matrix.md": """# Permission Matrix

Permissions use `resource:action:scope`, for example `product:update:any` or `order:read:own`. Roles are bundles, not checks in code. Dealer status does not grant admin rights. Support impersonation, if approved, requires reason, short duration, visible banner and audit. Export, refund, role assignment and secret settings require step-up authentication.
""",
    "devops/deployment.md": """# Deployment Architecture

Build immutable images, generate SBOMs, scan dependencies and images, sign artifacts and promote the same digest between environments. Database migration is a gated pre-deploy job. Health probes distinguish startup, readiness and liveness. Deployments use canary or rolling strategy with automated rollback on error-budget burn; rollback never assumes a destructive database downgrade.
""",
    "devops/disaster-recovery.md": """# Disaster Recovery

Define RPO/RTO per data class. PostgreSQL uses encrypted backups plus point-in-time recovery; object storage uses versioning and lifecycle rules; Redis is reconstructable unless a documented workflow says otherwise. Restore drills run at least quarterly and verify application-level integrity, credentials, DNS, queues and provider callbacks—not only backup extraction.
""",
    "testing/test-matrix.md": """# Test Matrix

| Risk | Unit | Integration | API | E2E | Other |
|---|---|---|---|---|---|
| Pricing totals | required | required | required | checkout | property tests |
| Inventory race | policy | real DB | required | purchase | concurrency |
| RBAC | policy | required | every endpoint | critical roles | security |
| Payment callback | mapping | sandbox/fake | replay | happy path | chaos |
| AI recommendation | scoring | retrieval | required | assisted flow | offline evaluation |
| RTL UI | component | — | — | critical pages | visual/a11y |
""",
    "ai/evaluation.md": """# AI Evaluation

Every AI capability has a versioned dataset, baseline, metric, threshold and reviewer protocol. Visualizer measures placement, perspective, scale, lighting consistency and artifact rate. Recommendation measures constraint satisfaction, relevance, diversity and assisted conversion without using conversion alone. Search measures nDCG/recall and zero-result rate. Prompts, models, retrieval corpus, costs and failures are traceable per run.
""",
    "operations/slo.md": """# Service Levels

Initial objectives are hypotheses until load-tested. Define monthly availability and latency SLOs by journey, not a universal `API <200ms`. Track p95 and p99 for browse, search, cart, checkout, admin and AI submission separately. AI completion uses queue-time and run-time distributions. Alert on multi-window error-budget burn and attach a runbook.
""",
    "adr/ADR-0001-modular-monolith.md": """# ADR-0001: Modular Monolith First

**Status:** Accepted

RCP begins as a modular NestJS monolith in a TypeScript monorepo. This minimizes distributed failure modes while retaining bounded contexts and explicit contracts. Modules own their tables and communicate through application APIs/events. Extraction to a service requires measured scaling, isolation or team-autonomy pressure; “future microservices” alone is insufficient.
""",
    "adr/ADR-0002-postgresql-source-of-truth.md": """# ADR-0002: PostgreSQL Is Authoritative

**Status:** Accepted

PostgreSQL stores durable business state. Redis caches and coordinates but is not the sole store for orders, inventory, permissions or AI billing. Cache loss must degrade performance, not correctness. Search and analytics projections are rebuildable from authoritative data/events.
""",
    "adr/ADR-0003-api-first.md": """# ADR-0003: Contract-First HTTP API

**Status:** Accepted

OpenAPI describes public and first-party HTTP contracts. Generated types may be consumed by clients but do not replace domain models. Breaking changes require a compatibility plan and versioning decision. Contract tests protect clients and provider adapters.
""",
    "runbooks/incident-response.md": """# Incident Response Runbook

Declare severity, incident commander and communication channel. Stabilize customer impact before root-cause work. Preserve evidence and use reversible mitigations. Security incidents follow the breach process. Record timeline, affected journeys/data, decisions and recovery validation. Publish a blameless review with owned corrective actions and deadlines.
""",
    "runbooks/production-checklist.md": """# Production Readiness Checklist

- Approved threat model, data classification and privacy notices
- Load-tested SLOs and capacity margin
- Dashboards, actionable alerts and linked runbooks
- Backup restore drill and provider failover exercise
- Migration rehearsal and rollback/forward-recovery decision
- RBAC matrix and privileged-access review
- Accessibility, RTL, SEO and critical E2E gates
- Cost budgets for infrastructure, messaging and AI
- On-call ownership and incident communication paths
""",
}


FA_REFERENCE_SUMMARIES = {
    "architecture/domain-model.md": "مدل دامنه، bounded contextها، مرز مالکیت و invariantهای اصلی RCP.",
    "database/ERD.md": "ERD هسته و روابط اصلی Identity، Catalog، Commerce، Inventory و AI.",
    "database/data-dictionary.md": "فرهنگ داده موجودیت‌های اصلی و constraintهای کلیدی.",
    "database/index-strategy.md": "راهبرد index مبتنی بر query plan و داده production-like.",
    "database/migration-policy.md": "سیاست مهاجرت expand/migrate/contract و forward recovery.",
    "api/conventions.md": "قواعد versioning، error، pagination، idempotency و concurrency API.",
    "api/error-catalog.md": "کاتالوگ کدهای خطای پایدار و HTTP status متناظر.",
    "backend/nestjs-architecture.md": "ساختار Clean Architecture ماژول‌های NestJS و قواعد وابستگی.",
    "frontend/nextjs-architecture.md": "معماری App Router، Server Component، cache و فرم‌ها.",
    "frontend/rtl-accessibility.md": "قواعد RTL، WCAG 2.2 AA، keyboard و reduced motion.",
    "ui/design-tokens.md": "توکن‌های معنایی برای رنگ، فضا، تایپوگرافی و motion.",
    "security/security-architecture.md": "معماری امنیت بر پایه threat model و OWASP ASVS.",
    "security/permission-matrix.md": "مدل permission به‌شکل resource:action:scope و کنترل عملیات حساس.",
    "devops/deployment.md": "ساخت artifact تغییرناپذیر، migration gate و rollout امن.",
    "devops/disaster-recovery.md": "RPO/RTO، backup، PITR و تمرین دوره‌ای restore.",
    "testing/test-matrix.md": "ماتریس تست مبتنی بر ریسک برای قواعد حیاتی.",
    "ai/evaluation.md": "ارزیابی نسخه‌دار AI با dataset، metric، threshold و review protocol.",
    "operations/slo.md": "SLO مبتنی بر journey، percentile و error budget.",
    "adr/ADR-0001-modular-monolith.md": "تصمیم شروع با modular monolith و معیار استخراج service.",
    "adr/ADR-0002-postgresql-source-of-truth.md": "تصمیم مرجع بودن PostgreSQL و rebuildable بودن projectionها.",
    "adr/ADR-0003-api-first.md": "تصمیم contract-first با OpenAPI و contract test.",
    "runbooks/incident-response.md": "فرآیند پاسخ به رخداد، تثبیت، شواهد و post-incident review.",
    "runbooks/production-checklist.md": "چک‌لیست آمادگی production برای امنیت، SLO، backup، RBAC و هزینه.",
}


def write(path: Path, text: str):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text.rstrip() + "\n", encoding="utf-8")


def make_index(locale: str) -> str:
    persian = locale == "fa"
    title = "فهرست مستندات RCP" if persian else "RCP Documentation Index"
    headings = (
        ("نسخه", "سند", "بخش", "وضعیت")
        if persian
        else ("Version", "Document", "Part", "Status")
    )
    rows = []
    for number, (en_title, fa_title) in enumerate(VERSIONS, 1):
        phase = lookup(PHASES, number)[1 if persian else 0]
        shown = fa_title if persian else en_title
        filename = f"V{number:02d}-{slug(en_title)}.md"
        rows.append(f"| V{number:02d} | [{shown}]({filename}) | {phase} | Baseline |")
    return (
        f"# {title}\n\n"
        + "| "
        + " | ".join(headings)
        + " |\n|---|---|---|---|\n"
        + "\n".join(rows)
        + "\n"
    )


def governance():
    write(
        ROOT / "README.md",
        dedent("""\
        # RoseLighting — Documentation

        This repository contains mirrored Persian and English implementation specifications for RCP.

        - [مستندات فارسی](docs/fa/INDEX.md)
        - [English documentation](docs/en/INDEX.md)
        - [Documentation governance](docs/governance/README.md)
        - [Reference architecture](docs/reference/README.md)

        Documents are a reviewed baseline, not a substitute for product decisions. Requirement IDs are stable across locales; implementation must link code, tests and ADRs back to them.
        """),
    )
    write(DOCS / "en" / "INDEX.md", make_index("en"))
    write(DOCS / "fa" / "INDEX.md", make_index("fa"))
    write(
        DOCS / "governance" / "README.md",
        dedent("""\
        # Documentation Governance

        ## Sources of truth
        - OpenAPI: HTTP syntax and schemas
        - Prisma/schema migrations: executable persistence model
        - Versioned specifications: intent, policy and acceptance
        - ADRs: consequential architecture decisions
        - Runbooks: operational response

        ## Lifecycle
        `draft → review → baseline → superseded`. Normative changes update both locales in one review. Every document records owner, semantic version and counterpart. Requirement IDs are never reused.

        ## Review gates
        Product validates outcomes and rules; architecture validates boundaries; security validates threats and privacy; QA validates testability; operations validates observability and recovery; localization validates semantic parity.
        """),
    )
    write(
        DOCS / "governance" / "TEMPLATE.md",
        dedent("""\
        ---
        id: V00
        title: Document title
        locale: en
        status: draft
        owner: Team
        version: 0.1.0
        counterpart: path
        ---
        # Purpose
        # Outcomes
        # Scope / Non-goals
        # Actors
        # Functional requirements
        # Business rules
        # Data and lifecycle
        # API impact
        # Security and privacy
        # Reliability and observability
        # Failure modes
        # Verification
        # Acceptance criteria
        # Decisions and dependencies
        # Traceability
        """),
    )
    write(
        DOCS / "governance" / "GLOSSARY.md",
        dedent("""\
        # Bilingual Glossary

        | Canonical English | فارسی مصوب | Notes |
        |---|---|---|
        | Product family | خانواده محصول | Groups coordinated products |
        | Variant | تنوع محصول | Sellable SKU |
        | Dealer | همکار فروش | Approved B2B account |
        | Inventory reservation | رزرو موجودی | Temporary allocation |
        | Order | سفارش | Immutable commercial snapshot |
        | Audit log | گزارش ممیزی | Security/compliance evidence |
        | Soft delete | حذف نرم | Reversible visibility removal |
        | Visualizer | تصویرساز | AI room rendering capability |
        | Idempotency | بی‌اثری تکرار | Repeat has no duplicate effect |
        | Service-level objective | هدف سطح خدمت | Measured reliability target |

        Code identifiers, protocols, standards and technology names remain English. Translators preserve requirement IDs and normative force.
        """),
    )
    write(
        DOCS / "governance" / "REQUIREMENT-REGISTRY.md",
        dedent("""\
        # Requirement Registry

        | Prefix | Domain | Range owner |
        |---|---|---|
        | PRD | Product and architecture | V01–V04 |
        | PLT | Platform and UX foundations | V05–V08 |
        | DOM | Core domain foundations | V09–V14 |
        | QLT | Quality, security, SEO and AI baseline | V15–V20 |
        | FND | Platform foundation | V21–V30 |
        | CAT | Catalog and commerce | V31–V40 |
        | ORD | Orders and fulfillment | V41–V50 |
        | AI | AI platform | V51–V60 |
        | CMS | Content management | V61–V70 |
        | ANL | Analytics | V71–V80 |
        | INF | Infrastructure | V81–V90 |
        | ENG | Engineering | V91–V100 |

        Format: `{PREFIX}-{VERSION}-{TYPE}-{SEQUENCE}`. Types are `FR`, `BR`, `NFR`, `AC` and `SEC`. IDs are permanent; removed requirements are marked superseded.
        """),
    )


def reference_docs():
    links = []
    for relative, body in REFERENCE_DOCS.items():
        en_path = DOCS / "reference" / "en" / relative
        fa_path = DOCS / "reference" / "fa" / relative
        write(en_path, body)
        fa_summary = FA_REFERENCE_SUMMARIES[relative]
        write(
            fa_path,
            f"# {Path(relative).stem.replace('-', ' ').title()}\n\n"
            f"{fa_summary}\n\n"
            f"> این سند با نسخه انگلیسی هم‌ارز است. اصطلاحات فنی، constraintها، کدها و نمودارها عمداً انگلیسی نگه داشته شده‌اند.\n\n"
            + body[body.find("\n") + 1 :],
        )
        links.append(f"- [{relative}](en/{relative}) · [فارسی](fa/{relative})")
    write(
        DOCS / "reference" / "README.md",
        "# Reference Specifications\n\n" + "\n".join(links),
    )


def shared_contracts():
    write(
        DOCS / "shared" / "openapi.yaml",
        dedent("""\
        openapi: 3.1.0
        info:
          title: RoseLighting API
          version: 1.0.0
        servers:
          - url: /api/v1
        paths:
          /health:
            get:
              operationId: getHealth
              security: []
              responses:
                "200":
                  description: Service is ready
                  content:
                    application/json:
                      schema:
                        $ref: "#/components/schemas/Health"
          /products:
            get:
              operationId: listProducts
              security: []
              parameters:
                - $ref: "#/components/parameters/Cursor"
              responses:
                "200":
                  description: Product page
                  content:
                    application/json:
                      schema:
                        type: object
                        required: [items, pageInfo]
                        properties:
                          items:
                            type: array
                            items: {$ref: "#/components/schemas/Product"}
                          pageInfo: {$ref: "#/components/schemas/PageInfo"}
        components:
          parameters:
            Cursor:
              in: query
              name: cursor
              schema: {type: string}
          schemas:
            Health:
              type: object
              required: [status]
              properties:
                status: {type: string, enum: [ok]}
            Product:
              type: object
              required: [id, slug, name, status]
              properties:
                id: {type: string, format: uuid}
                slug: {type: string}
                name: {type: string}
                status: {type: string, enum: [DRAFT, ACTIVE, ARCHIVED]}
            PageInfo:
              type: object
              required: [hasNextPage]
              properties:
                nextCursor: {type: [string, "null"]}
                hasNextPage: {type: boolean}
            Problem:
              type: object
              required: [type, title, status, code, correlationId]
              properties:
                type: {type: string, format: uri-reference}
                title: {type: string}
                status: {type: integer}
                code: {type: string}
                detail: {type: string}
                correlationId: {type: string}
        """),
    )
    write(
        DOCS / "shared" / "schema.prisma",
        dedent("""\
        generator client {
          provider = "prisma-client-js"
        }

        datasource db {
          provider = "postgresql"
          url      = env("DATABASE_URL")
        }

        enum ProductStatus {
          DRAFT
          ACTIVE
          ARCHIVED
        }

        model Category {
          id        String     @id @default(uuid()) @db.Uuid
          parentId  String?    @db.Uuid
          parent    Category?  @relation("CategoryTree", fields: [parentId], references: [id], onDelete: Restrict)
          children  Category[] @relation("CategoryTree")
          slug      String     @unique
          nameFa    String
          nameEn    String?
          products  Product[]
          createdAt DateTime   @default(now())
          updatedAt DateTime   @updatedAt
          deletedAt DateTime?

          @@index([parentId])
          @@index([deletedAt])
        }

        model Product {
          id         String        @id @default(uuid()) @db.Uuid
          categoryId String        @db.Uuid
          category   Category      @relation(fields: [categoryId], references: [id], onDelete: Restrict)
          slug       String        @unique
          nameFa     String
          nameEn     String?
          status     ProductStatus @default(DRAFT)
          variants   ProductVariant[]
          createdAt  DateTime      @default(now())
          updatedAt  DateTime      @updatedAt
          deletedAt  DateTime?

          @@index([categoryId, status])
          @@index([deletedAt])
        }

        model ProductVariant {
          id        String   @id @default(uuid()) @db.Uuid
          productId String   @db.Uuid
          product   Product  @relation(fields: [productId], references: [id], onDelete: Restrict)
          sku       String   @unique
          createdAt DateTime @default(now())
          updatedAt DateTime @updatedAt

          @@index([productId])
        }
        """),
    )


def validation_script():
    write(
        ROOT / "scripts" / "validate_docs.py",
        dedent("""\
        from pathlib import Path
        import re
        import sys

        root = Path(__file__).parents[1]
        fa = root / "docs" / "fa"
        en = root / "docs" / "en"
        errors = []

        def ids(text):
            return set(re.findall(r"\\b[A-Z]{2,4}-\\d{2,3}-(?:FR|BR|NFR|AC|SEC)-\\d{3}\\b", text))

        for number in range(1, 101):
            en_files = list(en.glob(f"V{number:02d}-*.md"))
            fa_files = list(fa.glob(f"V{number:02d}-*.md"))
            if len(en_files) != 1 or len(fa_files) != 1:
                errors.append(f"V{number:02d}: expected one file per locale")
                continue
            en_ids = ids(en_files[0].read_text(encoding="utf-8"))
            fa_ids = ids(fa_files[0].read_text(encoding="utf-8"))
            if en_ids != fa_ids:
                errors.append(f"V{number:02d}: requirement ID mismatch")

        all_files = list((root / "docs").rglob("*.md"))
        for path in all_files:
            text = path.read_text(encoding="utf-8")
            for target in re.findall(r"\\[[^]]+\\]\\(([^)#]+)(?:#[^)]+)?\\)", text):
                if "://" in target or target.startswith("mailto:"):
                    continue
                if not (path.parent / target).resolve().exists():
                    errors.append(f"{path.relative_to(root)}: broken link {target}")

        if errors:
            print("\\n".join(errors))
            sys.exit(1)
        print(f"Documentation validation passed: {len(all_files)} Markdown files, 100 mirrored versions.")
        """),
    )


def main():
    governance()
    for number, (en_title, fa_title) in enumerate(VERSIONS, 1):
        filename = f"V{number:02d}-{slug(en_title)}.md"
        write(DOCS / "en" / filename, en_document(number, en_title, fa_title))
        write(DOCS / "fa" / filename, fa_document(number, en_title, fa_title))
    reference_docs()
    shared_contracts()
    validation_script()
    print("Generated RCP bilingual documentation.")


if __name__ == "__main__":
    main()
