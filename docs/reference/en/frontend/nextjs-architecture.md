---
id: REF-FE-NEXTJS
locale: en
---
# Next.js Architecture
Use App Router with server components by default and client components only for interaction. Typed API clients derive from OpenAPI; server actions do not bypass service authorization. Locale is an explicit route/context dimension; cache keys include locale and tenant. Loading, empty, error, unauthorized, and degraded states are designed. Budgets cover bundle, images, Web Vitals, accessibility, and hydration. Tests include components, contracts, E2E journeys, and both locales.
