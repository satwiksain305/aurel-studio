# Progress

## Phase 0 — Complete

Initialized the starter directly in the selected Aurel Studio workspace. The existing Git repository was empty on main. The only application page is a generic starter. No commit, external resource, publication or deployment was created.

### Verification

- Windows tools responded with Node.js 22.15.0, npm 11.3.0 and Git 2.50.1.windows.1.
- npm ls --depth=0 confirmed the requested libraries and development tools. npm reported zero vulnerabilities at installation across 474 audited packages.
- npm run dev served the starter at http://127.0.0.1:3100/ with HTTP 200. A repeat check passed after setting the Turbopack root.
- npm run lint passed with zero errors and warnings after a PostCSS export fix.
- npm run typecheck passed. npm run build prerendered the home route successfully. The generated CSS included the Tailwind min-h-screen utility.
- git check-ignore confirmed exclusions for environment files, npm credentials, a sample key, dependencies, cache and build output.

### Open items

npm flagged ESLint 9.39.5 as unsupported. The installed React and import plugins declare peer compatibility through ESLint 9. Review before a major upgrade.

The default terminal could not resolve registry.npmjs.org or write logs to E:/npm-cache. Installation succeeded with expanded registry access and an ignored workspace cache.

Ready for the owner's product requirements, architecture and visual reference.

## Phase 1 — Requirements and architecture

Documented Version 1, the ten route patterns and custom 404, four visitor journeys, design direction, reusable structure, estimator, proposed storage and HTTP contracts, quality plan and Phases 2–8. The starter remains the only application code. Phase 0 tooling notes do not block planning.

Documentation checks found 12 Markdown files, 25 resolving local links, ten route rows and three Mermaid blocks. Code fences were balanced and the sample JSON request parsed. The residential Premium example was checked arithmetically. Mermaid rendering was not tested.

Awaiting the Phase 2 visual reference and implementation prompt. Product tests, database verification and Lighthouse measurements are future work.

## Phase 2 — Landing page implemented

Built all ten homepage sections, local typography and imagery, shared layout, estimator, preview form, temporary routes and custom 404. See [asset manifest](ASSET_MANIFEST.md). Preview with npm.cmd run dev -- --hostname 127.0.0.1 --port 3100.

Final lint, typecheck and production build passed. Next.js prerendered /. Thirteen calculator assertions passed. Headless Edge dev checks covered 360, 390, 768, 1024 and 1440 CSS pixels with no page overflow or final console errors. Inspected screenshots. One 360px full-page capture omitted the hero, which appeared in direct element and fresh viewport captures.

Checked menu toggle, Escape, contact and project anchors, room scrolling, kitchen navigation, FAQ keyboard expansion, invalid and valid estimates, four required form errors and unavailable response. Twenty local paths returned 200 including preview shells. No live submissions. Lighthouse, assistive technology and physical-device checks remain pending.

## Phase 3 — Connected pages complete

Replaced preview shells with 20 connected pages. Alongside Home, the [sitemap](SITEMAP.md) covers four fictional projects, five services, five room guides, both listing pages, About, Contact, Estimate and Privacy. Three reusable detail templates read typed content. Shared forms and estimates keep both entry points consistent. Added metadata, image recovery, a retry screen and branded 404 handling. Kept the approved homepage and its three featured projects.

### Verification

- ESLint, TypeScript and the Next.js production build passed. The build generated 26 static outputs including framework and metadata routes.
- Headless Edge loaded all 21 public URLs with HTTP 200, distinct titles, Open Graph titles and one main heading per page. All internal link paths matched known pages. Invalid project, service, room and general paths returned HTTP 404. A deliberately broken image displayed the labelled fallback and its project link still worked.
- Checked 360, 390, 768, 1024 and 1440 CSS pixels across all 21 pages. No page overflow or console errors or warnings in the final normal route scan. Reviewed representative desktop and mobile screenshots.
- All five [customer journeys](SITEMAP.md) reached the form at 390px with touch and reduced motion and at 1440px with a mouse. Verified menu closure, FAQs, all eight portfolio filters, empty result reset, Back and Forward, lightbox zoom, next and previous controls, arrow keys, Escape and restored focus.
- Both calculators returned ₹30,00,000–₹42,00,000 for 1,200 ft² Commercial Luxury. Five invalid area cases showed errors. Checked four required fields, a negative optional budget and the unavailable message for valid preview data.

### Handoff

Enquiries stay local. No live database connection, deployment or publication. External contact options remain hidden until configured. Rates are illustrative and privacy text requires review. Replace temporary concept imagery using the [asset manifest](ASSET_MANIFEST.md). Configure SITE_URL before publishing. Lighthouse, screen reader and physical-device checks remain pending.

Review the [five exercises](TECHNICAL_LEARNING.md) and [Phase 4 handoff](DEVELOPMENT_PLAN.md). Phase 3 ends here pending the backend integration prompt.

## Frontend completion sprint · Phases 5, 6A and 8A

The owner postponed Phase 4. The three frontend workstreams are integrated in the existing workspace. QA reviewed the source read-only while application edits and handover documentation had separate owners. The workspace had no committed base to branch from. No backend, database access, commits, publication or deployment were performed.

- **Visual refinement.** Kept the approved homepage and refined typography, spacing, image framing, related projects, controls, the compact menu and footer. Limited desktop Lenis wheel smoothing to Home and moved GSAP reveals to intersection-based loading with reduced-motion handling.
- **Frontend QA.** Resolved short-screen menu access, form boundary contrast, validation gaps, navigation state, filter loading shifts, estimator link handling and favicon fallback. ESLint, route type generation, TypeScript and the production build exited successfully. All 26 static outputs generated. The project dependency audit reported zero known vulnerabilities.
- **Browser evidence.** All 21 pages returned 200 across the route scan. Checked eight widths, four invalid paths, five journeys on two profiles, gallery keyboard interaction, local form validation, calculator consistency, a simulated missing photo and landscape controls. Automated accessibility checks reported no violations across 42 page and width combinations. See the [prioritized audit and Lighthouse medians](FRONTEND_AUDIT.md) for the open mobile Home performance issue and the intentional crawler block.
- **Template handover.** Added [setup and features](../README.md), [client customization](CLIENT_CUSTOMIZATION.md), [case study](CASE_STUDY.md) and [handover checklist](HANDOVER.md). Updated architecture, styling, testing, assets, decisions and [learning notes](TECHNICAL_LEARNING.md).

Ready for owner review before Phase 4. Keep enquiry processing disabled until the contract, service choices, authorization, retention and abuse controls are approved and tested. Confirm the public origin and contact channels, replace low-resolution images and review rights before any commercial handover.

## Phase 4 · Enquiry backend

- Added shared strict Zod validation, a same-origin 16 KiB POST endpoint, server-only Supabase RPC, request limits, duplicate detection and inline accessible submission feedback. The full estimator passes a valid property choice to Contact. Preserved the existing formula, rates and page design.
- Created the dedicated Aurel Studio Supabase project in Mumbai. Applied migration 20261227095515. Verified both private tables and RLS, the grants report, and denied read, insert, update, delete and function calls under anon and authenticated. The service_role RPC inserted a synthetic record which was verified by querying its saved columns. Removed that specific row and its limiter record and confirmed the test row was gone. The Supabase security advisor returned no findings.
- In a separate Windows test environment, Edge at 390px on Home and 1440px on Contact submitted through Next.js, the Supabase JS client, PostgREST 12.2.12 and PostgreSQL 17.12. Queried the stored rows, checked email and phone normalization, timestamps, budget, source, field reset and double-click prevention. The expanded run removed all six synthetic enquiries.
- Confirmed invalid input, malformed JSON, actual streamed size, honeypot and origin rejection, missing configuration, suppressed inserts, simultaneous writes, rate cap and expiry, browser failure, database connection failure and gateway outage. All six rate combinations and calculation boundaries passed. npm audit reported zero known vulnerabilities. ESLint, TypeScript and the production build passed with 27 static outputs and the dynamic API route.
- The URL and rate secret are configured locally. The private Supabase server key is still required to verify the application against the hosted gateway. Hosted SQL verification is separate from the local form-to-database test. [Setup and verification instructions](SUPABASE_SETUP.md). Review access, retention, privacy wording and bot controls before collecting personal information. No deployment or publication.

## Phase 4 final verification and Phase 6B

The server key is configured. Both forms returned 201 against hosted Supabase. Verified the two form records and three additional limit-test rows, then removed exactly those five rows and the temporary bucket. Confirmed zero remaining test records. Anonymous Data API calls were denied. The database permissions and security advisor were rechecked in Aurel Studio.

Fixed focus on validation errors and locked the form before asynchronous validation. Added security headers, a mobile hero crop and deferred form validation code. Lint, typecheck, production build, isolated database and estimator tests passed. The final browser checks covered 21 pages, eight widths, five journeys and 42 automated accessibility scans. See the [readiness report](PRODUCTION_READINESS.md) and [mobile measurements](FRONTEND_AUDIT.md).

Phase 4 is verified. Phase 6B testing is complete with open release items. The six-run mobile median was 80.5 against the target of 90. The local preview runs at http://127.0.0.1:3100/. Public release awaits owner decisions on rights, privacy and deployment configuration.

## Portfolio packaging

The owner approved a public source repository and a free public portfolio link. The release uses local sample validation in portfolio mode. The full-stack application retains the verified Supabase integration for authorized use. The public source excludes the 19 demonstration photos, mobile crop and eight local screenshots.

The [case study](CASE_STUDY.md) includes a demonstration script, screenshot inventory, résumé bullets and LinkedIn copy. The [interview guide](INTERVIEW.md) includes 25 questions and a five-minute explanation. The [release guide](RELEASE.md) tracks deployment, rights and commercial handover.

Published the source to [GitHub](https://github.com/satwiksain305/aurel-studio) and verified the public main branch against the local commit. The clean copy passed npm ci, the production build and both local sample-validation tests. The demo API returned 403 and robots blocked crawlers. The Vercel Hobby project is configured for the public portfolio. The owner confirmed website display permission for the generated interiors and mobile crop.

Deployed the [public portfolio](https://aurel-studio-liard.vercel.app/) on Vercel Hobby. The public alias served HTTP 200 while the separate deployment URL redirected to Vercel authentication. Confirmed 21 pages, four 404s, both browser profiles, five journeys, 20 matching image files, local sample validation, API rejection and crawler blocking. The [hosted audit](FRONTEND_AUDIT.md) records the mobile performance limitation. The [release guide](RELEASE.md) covers the remaining client decisions.
