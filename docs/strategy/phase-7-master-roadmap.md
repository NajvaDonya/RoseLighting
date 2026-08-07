# Phase 7 — Master Implementation Roadmap

**Rose Lighting** · Documentation only · No implementation until gate  
**Role:** Chief Software Architect  
**Synthesizes:** Phases [1](./phase-1-product-strategy.md)–[6](./phase-6-frontend-architecture.md)  
**Status:** Complete · **WAIT: `START IMPLEMENTATION`**

---

## 1. Project philosophy (recap)

World-class **luxury lighting platform**—showroom-first, Persian RTL, architecture before code. Website luxury custom UI; admin utilitarian shadcn. Structured CMS only. No layout cloning of Luceplan/Visual Comfort.

---

## 2. Weaknesses in current state

| Weakness | Impact | Addressed by |
|----------|--------|--------------|
| Mock `showroom.ts` drift | Content/layout divergence | R3 adapters + CMS |
| No Media Library UI | Cannot ops real photography | R2 |
| Missing Search / Wishlist / About / Projects / Contact | Incomplete IA | R5 |
| Partial admin (7 modules) | Ops gaps | R4–R7 |
| Checkout/API authority polish | Trust / correctness | R6 |
| GitHub push blocked historically | No remote backup | R1 |
| Animation cost | Perf risk | R8 + Phase 3 motion rules |

---

## 3. Roadmap phases R1–R9

| Phase | Scope | Complexity | Blockers |
|-------|-------|------------|----------|
| **R1** | Push `RoseLighting` branch, CI green, env docs | Low | GitHub `workflow` scope / network |
| **R2** | Media Library (API + admin + focal point) | High | Storage, upload pipeline |
| **R3** | Structured CMS (schema + admin + wire website) | High | Phase 4 schema; R2 media IDs |
| **R4** | Catalog enrichment (collections entity, gallery, SEO) | Medium | Media Library |
| **R5** | Remaining website pages (Search, Wishlist, About, Projects, Contact, Consultation) | Medium | IA sign-off (Phase 2) |
| **R6** | Checkout/cart polish + PDP flagship | Medium | Payment sandbox |
| **R7** | Admin modules (discounts, roles matrix UI, analytics stub, CRM leads) | Medium | RBAC |
| **R8** | Performance, a11y, E2E, staging | Medium | Real photography |
| **R9** | Production deploy (DNS, SSL, monitoring, backups) | High | Infra + content ready |

---

## 4. Dependency graph

```mermaid
flowchart TD
  R1[R1_Git_CI] --> R2[R2_MediaLibrary]
  R2 --> R3[R3_CMS]
  R2 --> R4[R4_Catalog]
  R3 --> R5[R5_Pages]
  R4 --> R5
  R4 --> R6[R6_Commerce_PDP]
  R5 --> R6
  R3 --> R7[R7_AdminModules]
  R4 --> R7
  R6 --> R8[R8_QA_Staging]
  R7 --> R8
  R8 --> R9[R9_Production]
```

```mermaid
flowchart TD
  Strategy[Phases_1_to_7_Docs] --> Gate["WAIT_START_IMPLEMENTATION"]
  Gate --> R1
  R1 --> R2
```

---

## 5. Definition of done per roadmap phase

### R1
- [ ] `RoseLighting` on origin with upstream tracking  
- [ ] CI workflow present; pipeline green or documented exceptions  
- [ ] Env sample docs current  

### R2
- [ ] MediaFolder + extended MediaAsset (focal, alt, crop)  
- [ ] Admin Media Library (upload, folders, crop, focal editor, picker)  
- [ ] Website can render API media via `LuxeImage`  

### R3
- [ ] CmsSection + revisions  
- [ ] Admin Site Content forms (no layout editing)  
- [ ] `GET` composed homepage; adapters prefer CMS over mock  

### R4
- [ ] Collection model + admin DnD  
- [ ] Product gallery via media IDs  
- [ ] SEO metadata on key entities  

### R5
- [ ] Routes live per Phase 2 inventory (core set)  
- [ ] Search API + UI; Wishlist guest/user; Projects; About; Contact/Consultation leads  

### R6
- [ ] PDP flagship checklist (Phase 6 §10)  
- [ ] Cart/checkout authoritative refresh; payment sandbox path  

### R7
- [ ] Roles UI + permission matrix  
- [ ] Leads CRM; discounts stub or MVP; analytics stub  

### R8
- [ ] Lighthouse / CWV budgets met on critical journeys  
- [ ] WCAG 2.2 AA spot-check Persian flows  
- [ ] E2E smoke: browse → PDP → cart → checkout; admin media+CMS  
- [ ] Staging with real photos replacing placeholders  

### R9
- [ ] DNS + SSL  
- [ ] Monitoring + error tracking + backups  
- [ ] Production stable checklist signed  

---

## 6. Team parallelization

| Team | Focus | When |
|------|-------|------|
| Product | Content plan, copy, photography pipeline | Continuous from R1 |
| Design | Tokens already set; admin shadcn patterns; PDP art direction | R2–R6 |
| Backend | Media → CMS → Collections → Search/Wishlist → Leads | R2 onward |
| Frontend | Wire CMS, pages, PDP, commerce polish | After R2/R3 contracts |
| QA | Perf, a11y, E2E | Continuous; heavy in R8 |

**Rule:** Frontend does not invent CMS payload shapes—consume Phase 4 contracts.

---

## 7. Risk mitigations

| Risk | Mitigation |
|------|------------|
| UI before architecture | **START IMPLEMENTATION** gate; docs complete |
| Poor photography | Content pipeline before R9; Media Library first |
| CMS becomes page builder | Structured keys only (Phase 2/5) |
| Slow luxury site | Perf budget Phase 3/6; reduced-motion; split GSAP |
| Admin complexity | Modular RBAC; ship Media+CMS before discounts |
| Mock drift | Adapters + kill mock after CMS publish path proven |
| Payment/logistics IR | Sandbox in R6; orchestration boundaries (V01) |
| GitHub workflow scope | Re-auth with `workflow`; do not force-push master |

---

## 8. Real content migration

Replace in order:

1. Product & project photography (via Media Library)  
2. CMS homepage copy & media  
3. Specs & SEO  
4. Retire `showroom.ts` as primary (keep as fixture for tests only)  

---

## 9. Testing strategy

| Layer | Scope |
|-------|-------|
| Unit | Pricing, adapters, focal math, permission checks |
| Integration | API media/CMS/catalog |
| E2E | Critical Persian journeys website + admin smoke |
| Perf | Lighthouse CI on home, collections, PDP |
| A11y | axe + manual RTL keyboard |

---

## 10. Explicit implementation gate

```
NO CODE GENERATION for product features.
NO DATABASE MIGRATIONS.
NO COMPONENT IMPLEMENTATION.

Until the user sends:

START IMPLEMENTATION
```

Strategy documentation (this folder) is complete. Track 0 / R1 git publish may proceed as operational prerequisite without opening the product implementation gate.

---

## 11. Deliverables checklist (Phases 1–7)

| File | Status |
|------|--------|
| [phase-1-product-strategy.md](./phase-1-product-strategy.md) | Done |
| [phase-2-information-architecture.md](./phase-2-information-architecture.md) | Done |
| [phase-3-design-system.md](./phase-3-design-system.md) | Done |
| [phase-4-database-api-cms.md](./phase-4-database-api-cms.md) | Done |
| [phase-5-admin-dashboard.md](./phase-5-admin-dashboard.md) | Done |
| [phase-6-frontend-architecture.md](./phase-6-frontend-architecture.md) | Done |
| [phase-7-master-roadmap.md](./phase-7-master-roadmap.md) | Done |

---

*End of Phase 7 · WAIT for `START IMPLEMENTATION`*
