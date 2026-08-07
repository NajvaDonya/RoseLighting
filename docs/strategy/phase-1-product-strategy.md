# Phase 1 — Product Strategy + UX Research

**Rose Lighting** · Documentation only · No implementation  
**Roles:** CPO · UX Strategist · Luxury Brand Consultant · Lead Architect (analysis)  
**Status:** Complete · Auto-advance to Phase 2  
**Related:** [V01](../en/V01-product-requirements-document.md) · [V04](../en/V04-domain-and-business-scope.md) · [V07](../en/V07-website-experience.md)

---

## 1. Executive summary

Rose Lighting is a **showroom-first luxury lighting platform** for the Persian-speaking market: editorial discovery, material storytelling, and consultation-led conversion—not discount ecommerce or marketplace density.

The current monorepo already ships a premium website shell (homepage sections, collections listing, `LuxeImage`, motion stack, mock showroom) plus core admin/API commerce primitives. The strategic gap is the **content and media operating system** (structured CMS, Media Library with focal points), flagship pages (Search, Wishlist, About, Projects, Contact), and enrichment of catalog/admin modules—while protecting luxury UX principles (slow, intentional, image-first, RTL-native).

**Strategic north star:** Feel like walking into a curated lighting gallery; buy only when trust and fit are clear.

---

## 2. Brand positioning

| Dimension | Position |
|-----------|----------|
| Category | Luxury lighting showroom + commerce |
| Primary market | Iran / Persian-first RTL |
| Tone | Editorial restraint, warmth, craft |
| Anti-position | Flash sales, dense grids, coupon-first UX |
| Promise | Light that defines space—chosen with intention |

**Persian UX copy examples (tone):**

- Hero: «روشنایی که فضا را تعریف می‌کند»
- CTA: «مشاوره طراحی» / «مشاهده مجموعه»
- Not: «تخفیف ویژه» / «پرفروش‌ترین‌ها» as primary framing

**English architecture framing:** Showroom-first commerce with optional trade (dealer) tier behind server policy.

---

## 3. Business analysis

### 3.1 Model

- **B2C:** Homeowners and design-led buyers discovering fixtures through collections, inspiration, and projects.
- **B2B (approved dealers):** Server-gated pricing and policy (V01)—not open wholesale.
- **Consultation revenue path:** Leads for showroom visits / design consults as a first-class conversion, not only checkout.

### 3.2 Success metrics (from V01, luxury-weighted)

1. Qualified conversion (inquiry + purchase)
2. Checkout completion (when purchase intent exists)
3. Repeat purchase / project continuation
4. Dealer activation (when program ships)
5. Content engagement (collection depth, project views) as leading indicators

### 3.3 Showroom-first economics

Price is **secondary** in the journey: materials, dimensions, room context, and craft story precede checkout. Scarcity of choice (curated collections) beats endless catalog dump.

---

## 4. Competitor analysis (philosophy only)

**Do not copy layouts.** Extract principles only.

| Reference | Philosophy to extract | Explicitly avoid |
|-----------|----------------------|------------------|
| **Luceplan** | Italian editorial restraint; product as sculpture; whitespace; typography hierarchy | Cloning grid/nav/chrome |
| **Visual Comfort** | Premium categorization; interior photography; room context; trade literacy | Cloning mega-menu density or US trade UX wholesale |
| **Regional luxury lighting** | Warmth, hospitality-adjacent imagery, trust via presence (showroom, projects) | Discount banners, noisy urgency |

**Synthesis for Rose Lighting:** Editorial + showroom warmth + Persian RTL craft + consultation CTAs + structured CMS (not page builder).

---

## 5. Luxury lighting brand patterns

1. **Editorial storytelling** — brand story, craft, light quality over SKU count
2. **Project-led proof** — hotels, residences, interiors as trust
3. **Specification literacy** — materials, dimensions, installation, downloads
4. **Consultation** — human expertise as product
5. **Photography discipline** — focal-point media, room context, consistent crop language
6. **Taxonomy clarity** — Collections (curated narrative) ≠ Categories (taxonomy)

---

## 6. Missing features vs. current repo

| Capability | Specs | Product today |
|------------|-------|---------------|
| Luxury homepage + motion | — | **Built** (mock `showroom.ts`) |
| Collections listing + filters | V07 | **Built** (client filters / mock) |
| PDP / categories / cart / checkout / account | V07 | **Routes exist**; depth & API authority incomplete |
| Structured CMS (Site Content) | V12 / content context | **Missing** |
| Media Library UI (folders, crop, focal, alt) | Media context | **MediaAsset model only** |
| Search | V07 | **Missing route** |
| Wishlist | Brief / commerce | **Missing** |
| About / Projects / Contact | Brand / V07 projects | **Missing** |
| Consultation booking | Premium recs | **Missing** |
| Dealer tier UX | V01 | **Policy concept; no storefront UX** |
| Admin: discounts, SEO module, analytics, notifications | V08 / V71 | **Partial** (products, categories, orders, inventory, users, suppliers, settings) |
| AI room visualizer | V20 / V01 flagged | **Out until gates** |

---

## 7. Premium feature recommendations

| Feature | Why luxury | Priority band |
|---------|------------|---------------|
| Consultation / lead CTA destination | Trust, high AOV | P0 content path |
| Project gallery (`/projects`) | Social proof, B2B/specifier | P0 after CMS/media |
| Spec sheets / downloads | Specifier journey | P1 |
| Room-context imagery on PDP | Reduce returns, inspire | P0 with Media Library |
| Trade / dealer program | Margin + volume | P2 (policy-ready) |
| Wishlist | Specifier shortlists | P1 |
| Editorial mega-nav (light) | Discovery without VC clone | P2 |

---

## 8. Personas

### 8.1 Homeowner (طراح خانه)

- Discovers via Instagram / word of mouth; needs confidence and beauty
- Journey: inspire → shortlist → consult or buy → install support
- UX copy: clarity, calm, Persian-first

### 8.2 Interior architect (معمار داخلی)

- Needs specs, collections by style, project references
- Journey: specify → download → recommend → order via client or dealer

### 8.3 Contractor (پیمانکار)

- Needs availability, lead time, repeatable SKUs
- Journey: search → availability → bulk / repeat order

### 8.4 Hotel / commercial specifier

- Needs projects proof, volume, consistency of finish
- Journey: projects → consult → quote → phased fulfillment

### 8.5 Trade dealer (نماینده / فروشنده)

- Needs approved pricing, catalog tools
- Journey: apply → approve → priced catalog → order

---

## 9. Customer journey

```mermaid
flowchart LR
  discover[Discover] --> inspire[Inspire]
  inspire --> specify[Specify]
  specify --> consult[Consult]
  consult --> purchase[Purchase]
  purchase --> install[Install]
  install --> support[Support]
```

| Stage | Touchpoints | Success signal |
|-------|-------------|----------------|
| Discover | SEO, social, hero, collections | Session depth |
| Inspire | Inspiration gallery, projects, Instagram | Saves / wishlist |
| Specify | PDP specs, filters, comparison (future) | Spec view / download |
| Consult | Contact, consultation CTA, showroom | Lead created |
| Purchase | Cart → checkout → confirmation | Order paid |
| Install | Guides, support content | Ticket deflection |
| Support | Account, order tracking | CSAT / repeat |

---

## 10. Product discovery strategy

- **Collections:** Curated marketing sets with editorial narrative (rail on homepage).
- **Categories:** Taxonomy for browsing (existing category routes).
- **Inspiration / Projects:** Non-SKU emotional entry.
- **Featured rails:** Scarcity—few hero products, not infinite scroll dumps.
- **Search (planned):** Query → faceted results → PDP; URL-shareable filters (V07).

---

## 11. Conversion strategy

1. **Dual path:** Inquiry-first (consultation) **and** buy-now—neither buried.
2. **Trust before price:** Materials, photography, projects, testimonials above urgency.
3. **Soft CTAs:** «مشاوره طراحی», «دریافت کاتالوگ», «افزودن به علاقه‌مندی‌ها».
4. **Hard CTAs:** Add to cart only after gallery/spec confidence.
5. **Authority:** Cart/price/availability refresh from API before commit (V07).

---

## 12. SEO strategy

- Programmatic metadata for PDP, collections, categories, projects (existing `lib/seo.ts` pattern).
- Structured data for Product when real catalog is live.
- Persian-first titles/descriptions; Latin brand accents where appropriate.
- Sitemap already present on website app—extend for new routes.
- Content ops: unique photography + alt text via Media Library (not duplicate placeholders).

---

## 13. Content strategy

| Pillar | Owner | Notes |
|--------|-------|-------|
| Product photography | Studio / vendor | Focal point + alt mandatory |
| Interior / project shoots | Brand | Feed Projects + Inspiration |
| Copy | Brand / CMS editors | Persian primary; short, poetic restraint |
| Specs | Product ops | Structured fields, not freeform only |
| Social | Marketing | Instagram grid fed from CMS/social posts |

**Pipeline rule:** Media Library before launch photography swap—prevents layout thrash (`LuxeImage` + `ShowroomImage` already encode this).

---

## 14. UX principles

1. **Slow and intentional** — motion 0.6–1.2s; no frantic UI
2. **Image-first** — photography carries hierarchy
3. **Minimal chrome** — typography and space over widgets
4. **RTL-native** — logical properties; Vazirmatn body
5. **Showroom warmth** — canvas `#F7F4EF`, teal depth, gold accent only
6. **Accessible luxury** — WCAG 2.2 AA on critical journeys (V07)

---

## 15. Luxury commerce principles

- Scarcity of choice over endless assortment
- Price as secondary information
- Trust through craft, material, and project story
- Consultation as a first-class product
- Admin density ≠ website density (shadcn admin only)

---

## 16. Feature priority matrix

| Item | Impact | Effort | Band |
|------|--------|--------|------|
| Media Library + focal point | Critical | High | R2 |
| Structured CMS + wire homepage | Critical | High | R3 |
| Collections entity + admin | High | Medium | R4 |
| Search | High | Medium | R5 |
| Wishlist | Medium-High | Medium | R5 |
| About / Projects / Contact | High brand | Medium | R5 |
| PDP flagship polish | High | Medium | R6 |
| Checkout authority polish | High | Medium | R6 |
| Discounts / analytics / notifications | Medium | Medium | R7 |
| Dealer UX | Medium | High | Later |
| AI visualizer | High (future) | High | Flagged / V20 |

---

## 17. Future features

- AI room visualizer (V20)—behind feature flags until privacy/cost/quality gates
- PWA / mobile app—same API surface
- Multi-store / locale—schema foresight in Phase 4
- Dealer pricing program—server policy first

---

## 18. Risks

| Risk | Mitigation |
|------|------------|
| Mock-data drift (`showroom.ts` vs API) | Adapters; CMS cutover plan |
| CMS scope creep (page builder) | Structured sections only |
| Animation performance | Reduced-motion paths; desktop-only GSAP pin |
| Iran payment / logistics | Orchestration boundaries; sandbox in R6 |
| Content ops without Media Library | R2 before mass photo import |
| Building UI before architecture | **START IMPLEMENTATION** gate |

---

## 19. Improvements beyond original requirements

1. **Structured CMS** (section keys: Hero, Featured, Collections rail, Inspiration, Story, Testimonials, Social, CTA)—not a freeform page builder.
2. **Focal-point media system**—already started in `LuxeImage` / `ShowroomImage`; extend to MediaAsset + admin editor.
3. **Collections ≠ Categories**—explicit IA separation (Phase 2).
4. **Website luxury UI vs admin utilitarian shadcn**—hard boundary.

---

## 20. Appendices

### A. Current homepage composition (built)

Hero → Featured → Collection rail → Inspiration → Story → Testimonials → Instagram → Closing CTA  
Source: `apps/website/src/app/page.tsx`

### B. Acceptance for this phase

- [x] Brand direction documented
- [x] Customer journey documented
- [x] Feature priorities defined
- [x] Business goals translated into product requirements (strategy level)
- [x] No implementation tasks in this document

### C. Next document

[phase-2-information-architecture.md](./phase-2-information-architecture.md)

---

*End of Phase 1 · STOP checkpoint → auto-advance to Phase 2*
