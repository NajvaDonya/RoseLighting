# Phase 6 — Frontend Architecture

**Rose Lighting** · Documentation only · No implementation  
**Role:** Lead Frontend Architect  
**Depends on:** Phases 1–5  
**Status:** Complete · Auto-advance to Phase 7  
**Sources:** `apps/website/src/components`, SmoothScroll, Reveal, ScrollRail, adapters, seo, next.config

---

## 1. Goals

Define how the Next.js website scales from mock showroom to CMS-backed luxury experience—without changing the visual language established in Phase 3.

---

## 2. Folder structure (target)

```
apps/website/src/
  app/                    # routes (RSC pages)
  components/
    sections/             # homepage & marketing sections
    product/              # ProductCard, Grid, Filters, Gallery
    ui/                   # LuxeImage, Reveal, Parallax, ScrollRail
    layout/               # SiteHeader, SiteFooter (or keep top-level)
    providers/            # SmoothScroll, auth providers
  data/
    showroom.ts           # mock (phase-out)
    types.ts              # ShowroomImage, etc.
    adapters.ts           # API ↔ view models
  lib/                    # gsap.ts, seo.ts, api client
  hooks/                  # wishlist, cart, media query, reduced-motion
```

---

## 3. RSC vs client

| Layer | Rendering | Rationale |
|-------|-----------|-----------|
| `app/**/page.tsx` | Server preferred | Compose data + metadata |
| Motion sections | Client | Framer / GSAP / Lenis |
| Product filters | Client | URL sync interactivity |
| Static chrome with motion | Client islands | Header sticky |

**Pattern:** Server page fetches composed CMS/catalog → passes serializable props into client section components.

---

## 4. State strategy

| Concern | Store |
|---------|-------|
| Filters / search | URL search params (shareable, V07) |
| Cart | Guest key + API; hydrate client |
| Auth | JWT/session cookies; OTP flow |
| Wishlist | Guest local + API merge (Phase 4) |
| Global client store | Avoid until wishlist/search complexity forces it |

---

## 5. Design tokens

- CSS variables in `globals.css` + shared `packages/ui` tokens
- Tailwind extend maps to tokens (radii, shadows, colors, ease-luxe)
- Website **never** imports shadcn

---

## 6. Animation system

| Lib | File / component | Use |
|-----|------------------|-----|
| Lenis | `SmoothScroll` provider | Smooth scroll |
| GSAP | `lib/gsap.ts` + `ScrollRail` | Pin rails desktop |
| Framer | `Reveal`, `template.tsx`, hero | UI reveals / transitions |

**Code splitting:** Dynamic import GSAP-dependent sections on desktop only; skip pin on mobile / reduced-motion.

---

## 7. Image strategy

- `ShowroomImage`: `{ src, alt, focalPoint }`
- `LuxeImage` consumes focal point for `object-position`
- Next.js `Image` + `next.config.ts` remote patterns for API media
- Priority on hero; lazy below-fold
- Swap placeholders → CDN URLs without layout change

---

## 8. CMS content rendering

```mermaid
flowchart LR
  api["GET /cms/pages/home"] --> adapter[adapters]
  mock[showroom.ts] --> adapter
  adapter --> page[Home page RSC]
  page --> sections[Section components]
```

| Section key | Component |
|-------------|-----------|
| hero | HeroSection |
| featured | FeaturedShowcase |
| collections_rail | CollectionSection |
| inspiration | InspirationGallery |
| story | StorySection |
| testimonials | Testimonials |
| social | InstagramGrid |
| closing_cta | ClosingCta |

Fallback: if CMS unavailable, adapters serve mock—prevents blank homepage during cutover.

---

## 9. Pages to complete (architecture)

| Page | Notes |
|------|-------|
| Search | URL q + facets; ProductGrid |
| Wishlist | Client list + move to cart |
| About | Story-led; CMS or MDX later |
| Projects index/detail | Gallery + optional products |
| Contact / Consultation | Lead forms → `POST /leads` |
| PDP flagship | See §10 |
| Checkout polish | Authoritative refresh before pay |

---

## 10. PDP flagship requirements

1. Premium gallery (zoom, focal-aware thumbs)  
2. Materials & finishes story  
3. Dimensions / installation block  
4. Related products (collection-aware)  
5. Inquiry CTA → `/consultation?product=`  
6. Storytelling sections below fold (Reveal)  
7. SEO metadata + Product JSON-LD when live  

---

## 11. Performance budget

| Item | Guidance |
|------|----------|
| Hero | `priority` image; minimal JS above fold |
| Below-fold | Lazy sections / images |
| `will-change` | Sparingly on active animations only |
| Reduced motion | Paths without Lenis/GSAP pin |
| CWV targets | LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 (V07) |

---

## 12. SEO

- Central `buildMetadata` in `lib/seo.ts`
- Per-route metadata
- Structured data on PDP
- Extend `sitemap.ts` for new routes

---

## 13. Error / loading

- `template.tsx` — soft page transition  
- Plan `loading.tsx` skeletons per route segment  
- `error.tsx` boundaries for catalog/CMS failures  
- Soft `not-found` already present  

---

## 14. Scalability

- **Adapters** isolate mock → API  
- Section props remain stable (`ShowroomImage`, product cards)  
- Feature flags for AI visualizer later (no architecture debt if stubs avoided)

---

## 15. Definition of done

- [x] Folder & RSC plan  
- [x] Animation & image strategy  
- [x] CMS rendering map  
- [x] PDP flagship & remaining pages planned  

**Next:** [phase-7-master-roadmap.md](./phase-7-master-roadmap.md)

---

*End of Phase 6 · STOP checkpoint → auto-advance to Phase 7*
