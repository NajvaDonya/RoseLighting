# Phase 3 — Luxury Design System

**Rose Lighting** · Documentation only · No implementation  
**Role:** Lead Product Designer  
**Depends on:** [Phase 1](./phase-1-product-strategy.md) · [Phase 2](./phase-2-information-architecture.md)  
**Status:** Complete · Auto-advance to Phase 4  
**Sources:** `apps/website/src/app/globals.css`, `tailwind.config.ts`, `packages/ui/src/tokens.css`, docs/reference design tokens, V06

---

## 1. Hierarchy rule

| Surface | Visual language | Component library |
|---------|-----------------|-------------------|
| **Website** | Luxury custom, editorial | **Never shadcn** |
| **Admin** | Utilitarian, dense | **shadcn/ui** |

---

## 2. Color system

### 2.1 Canvas & neutrals

| Token | Value | Use |
|-------|-------|-----|
| `--color-canvas` | `#F7F4EF` | Page background |
| `--color-paper` | `#FBF9F4` | Elevated panels |
| `--color-sand` | `#EFE9DF` | Soft fills |

### 2.2 Brand teal gradient stops

| Token | Value |
|-------|-------|
| `--color-teal-950` | `#011218` |
| `--color-teal-900` / ink base | `#021A24` |
| `--color-teal-800` | `#002C38` |
| `--color-teal-700` | `#003F4A` |
| `--color-teal-600` | `#0A5561` |
| `--color-teal-500` | `#137181` |

Brand gradient: `135deg` through teal-900 → teal-500 (see `globals.css`).

### 2.3 Matte gold (accent only)

| Token | Value | Use |
|-------|-------|-----|
| `--color-gold` | `#c7b37a` | Fine lines, labels, hover accents |
| `--color-gold-soft` | `#e2d6b4` | Soft fills |
| `--color-gold-deep` | `#9d7a3c` | Logo depth |

**Rule:** Gold is never a large fill for primary buttons on website; teal gradient owns primary CTAs.

### 2.4 Text & borders

| Token | Role |
|-------|------|
| `--color-ink` | Primary text |
| `--color-ink-soft` | Secondary |
| `--color-mist` | Tertiary / meta |
| `--color-border` / `strong` / `gold` | Dividers |

### 2.5 Dark surfaces

Testimonials / immersive bands use teal gradient dark surfaces with light text—contrast checked to WCAG AA.

---

## 3. Typography

| Role | Family | Notes |
|------|--------|-------|
| Body / UI (Persian) | **Vazirmatn** (`--font-sans`) | Primary |
| Display / Latin accents | **Cormorant Garamond** (`--font-display`) | Headlines, brand |

**Fluid scale:** Tailwind `clamp()` type scale (already in `tailwind.config.ts`)—document steps as display / h1–h3 / body / caption / overline.

**Persian examples:**

- Display: «نور، فضا را می‌سازد»
- Overline: «مجموعه ویژه»

---

## 4. Spacing, grid, containers

| System | Spec |
|--------|------|
| Rhythm | 8pt base |
| Section padding | `clamp(5rem, 10vw, 9rem)` |
| Shell max | `80rem` (`.shell`) |
| Desktop grid | 12-col |
| Mobile grid | 4-col |
| Asymmetry | Prefer 7/5 or 8/4 editorial splits over equal cards |

**Containers:**

- `.shell` — standard content width
- Full-bleed hero — edge-to-edge media
- Pinned GSAP rails — horizontal product/collection storytelling (desktop)

---

## 5. Radii & elevation

| Token use | Value |
|-----------|-------|
| Card | `1.25rem` |
| Image | `1.5rem` |
| Panel | `2rem` |
| Pill button | full / pill |

**Elevation:** `shadow-luxe` — soft teal-tinted shadows; avoid harsh black material shadows on website.

---

## 6. Icons

- Library: **Lucide**
- Prefer typographic labels for primary nav on website; icons for utility (search, cart, wishlist)
- Admin: icons + labels OK for density

---

## 7. Components (website)

### 7.1 Buttons

| Variant | Look | Use |
|---------|------|-----|
| Primary | Teal gradient / deep teal, calm hover | Main CTA |
| Ghost | Border ink/gold hairline | Secondary |
| Text | Underline / gold accent | Tertiary |

### 7.2 Forms

Inputs: generous padding, soft border, focus ring teal/gold; error mist-ink with clear message (Persian).

### 7.3 Cards

`ProductCard`, editorial cards—image dominant, meta quiet.

### 7.4 Key primitives

- `LuxeImage` — src, alt, focalPoint, aspect, fade-in, overlays
- `SectionHeading` — overline + title + optional action
- `Reveal` — Framer scroll reveal
- `Parallax` — restrained image drift
- `ScrollRail` — GSAP pin (desktop); fallback scroll (mobile / reduced-motion)
- Gallery / ProductGallery — PDP
- Navigation / Footer — SiteHeader, SiteFooter

---

## 8. Motion language

| System | Role | Duration |
|--------|------|----------|
| Framer Motion | UI reveal, page template, nav | ~0.6–1.0s |
| GSAP + ScrollTrigger | Pinned rails | Scroll-linked |
| Lenis | Smooth scroll | Continuous |

**Tokens:** `--ease-luxe`, `--ease-soft`, `--duration-slow|base|fast` (≈1.1s / 0.75s / 0.45s).

**Principles:**

- Page transitions: soft opacity/y, never flashy
- Image: fade-in on load; optional slow parallax
- Hover: scale ≤1.03, gold underline, shadow lift
- Scroll: intentional; pin only where storytelling needs it
- **`prefers-reduced-motion`:** disable Lenis smoothness & GSAP pin; instant or opacity-only reveals

---

## 9. Component state matrix

| Component | Default | Hover | Focus | Loading | Empty | Error | Success |
|-----------|---------|-------|-------|---------|-------|-------|---------|
| Button primary | Gradient | Brighten / lift | Ring | Spinner / disabled | — | — | Brief check optional |
| Button ghost | Border | Fill soft | Ring | Disabled | — | — | — |
| Input | Border | — | Ring | — | Placeholder | Border + message | Valid quiet |
| ProductCard | Image+meta | Image zoom subtle | Ring on link | Skeleton | — | Fallback image | — |
| LuxeImage | Fade in | — | — | Soft shimmer | Placeholder | Fallback | — |
| Filter chip | Outline | Fill sand | Ring | — | — | — | Selected teal |
| Toast | — | — | — | — | — | Error tone | Success tone |
| Table (admin) | Dense | Row hover | Cell focus | Skeleton rows | Empty illustration | Banner | — |

---

## 10. Accessibility

- Target: **WCAG 2.2 AA** on critical Persian journeys (V07)
- RTL: logical properties (`ps`/`pe`/`ms`/`me`, `start`/`end`)
- Focus rings visible on all interactive elements
- Contrast: ink on canvas; light text on teal-900+ surfaces validated
- Keyboard: drawer, mega-menu, lightbox, filters operable
- Motion: honor `prefers-reduced-motion`

---

## 11. Responsive

| Breakpoint intent | Behavior |
|-------------------|----------|
| Mobile-first | Drawer nav; stack sections; 4-col grid |
| Tablet | Soften asymmetry; 8-col feel |
| Desktop | 12-col; mega optional; GSAP rail pin |
| Rail fallback | Native horizontal scroll when pin disabled |

---

## 12. Admin design note (shadcn)

- Dense tables, clear forms, muted chrome
- Charts minimal
- Do not import website luxury components into admin
- Shared tokens may inform brand color in admin chrome only

---

## 13. Definition of done

- [x] Token tables documented
- [x] Components + state matrix
- [x] Motion language defined
- [x] Website vs admin hierarchy enforced

**Next:** [phase-4-database-api-cms.md](./phase-4-database-api-cms.md)

---

*End of Phase 3 · STOP checkpoint → auto-advance to Phase 4*
