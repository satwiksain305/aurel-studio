# Application architecture

Next.js generates the known content routes from typed files. The enquiry route processes requests at runtime. Both forms and the server share validation.

```mermaid
flowchart TD
 Settings[Business settings and content] --> Pages[App Router pages]
 Pages --> HTML[Rendered HTML and metadata]
 Photos[WebP files and captions] --> Pages
 Pages --> Gallery[Project filters and galleries]
 Pages --> Calculator[Shared budget calculator]
 Settings --> Calculator
 Calculator --> Range[Illustrative INR range]
 Pages --> Form[Shared consultation form]
 Form --> API[POST /api/enquiries]
 API --> RPC[Restricted Supabase RPC]
 RPC --> Store[Private enquiries and rate limits]
 Store --> Receipt[Confirmation after insert]
```

## Ownership and boundaries

| Path | Responsibility |
|---|---|
| `src/app/` | Shared layout, home, error and 404 boundaries, metadata, sitemap and robots |
| `src/app/projects/` and `src/app/services/` | Indexes and `[slug]/page.tsx` templates |
| `src/app/inspiration/` | `[room]/page.tsx` for known room keys |
| `src/app/about/`, `contact/`, `estimate/` and `privacy/` | Standalone pages under the app directory |
| `src/components/layout/` | Header, desktop and mobile navigation, wordmark and footer |
| `src/components/sections/` | Shared page sections, projects, galleries, filters, FAQs and calculator |
| `src/components/ui/` | Buttons, containers, headings and photo fallback |
| `src/components/forms/` | Shared React Hook Form submission and inline feedback |
| `src/app/api/enquiries/` | Server-only request validation, origin checks, keyed digests and Supabase RPC |
| `supabase/migrations/` | Private storage, permissions, RLS, rate and duplicate checks |
| `src/components/animations/` | Motion preferences, animation startup and cleanup |
| `src/config/` | Public business settings, navigation and indicative rates |
| `src/data/` | Typed projects, services, rooms, captions, highlights, process and FAQ copy |
| `src/lib/` | Pure calculation and page metadata helpers |
| `public/images/` | Public WebP demonstration imagery |
| `docs/` | Requirements, decisions, verification and handover |

## How a project becomes a page

1. A record in [projects.ts](../src/data/projects.ts) supplies the slug, copy, photo keys, featured flag, room keys and service keys. The data types constrain the related identifiers.
2. Each detail template lists paths through `generateStaticParams`. For example, `earth-and-light` generates `/projects/earth-and-light`. A fresh build picks up new paths. Unknown keys return a 404.
3. [Interior.tsx](../src/components/sections/Interior.tsx) composes breadcrumbs, introductory content, design notes, related projects and the consultation action. Services and room guides share these sections. [Home.tsx](../src/components/sections/Home.tsx) supplies reusable project cards, process and FAQ components.
4. [metadata.ts](../src/lib/metadata.ts) derives titles and descriptions from content. With `SITE_URL` set to the approved origin at build time, pages receive canonical URLs and a social image where provided. Without it, the sitemap has no entries and robots disallows crawling.

## What stays in the browser

- [AnimationProvider](../src/components/animations/AnimationProvider.tsx) observes offscreen sections and loads GSAP on demand. Lenis handles vertical wheel motion on the homepage for fine pointers at desktop widths. Touch gestures and keyboard navigation stay native. Reduced motion disables both enhancements.

- [ProjectFilters](../src/components/sections/ProjectFilters.tsx) receives rendered cards and their tags. The `filter` query keeps Back and Forward meaningful. [Gallery](../src/components/sections/Gallery.tsx) stores the current photo and zoom locally and uses a native modal for focus and Escape.
- [BudgetEstimator](../src/components/sections/BudgetEstimator.tsx) applies [the same calculation](../src/lib/estimate.ts) on Home and Estimate. [EstimateFromLink](../src/components/sections/EstimateFromLink.tsx) reads `property`, `tier` and `area` from the URL. These choices are visible in browser history.
- [ConsultationForm](../src/components/forms/ConsultationForm.tsx) loads validation on focus or submission. It locks submission before asynchronous validation and disables fields during the network request. Contact accepts the dedicated estimator’s property choice and leaves the optional customer budget independent. Personal fields travel in the POST body.

## Phase 4 · request processing

The [API](API_SPECIFICATION.md) applies strict validation and calls the [database function](DATA_MODEL.md) with server credentials. A single database transaction locks the visitor bucket, checks duplicates and limits, and inserts the record. An error rolls back both changes. A receipt requires a confirmed insert. See [configuration and testing](SUPABASE_SETUP.md).

Keep all credentials out of public configuration, client bundles and Git. Use separate environments for each business. The [customization guide](CLIENT_CUSTOMIZATION.md), [verification plan](TESTING_STRATEGY.md) and [handover checklist](HANDOVER.md) cover adapting and reviewing a copy.
