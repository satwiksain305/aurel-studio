# Decisions

## Phase 0

- Use the existing Git repository and place the app at its root. The npm package name is aurel-studio because npm names use lowercase letters and hyphens.
- Keep application code under src/ and map @/* to src/* for predictable imports.
- Use the App Router, strict TypeScript, Tailwind CSS and Next.js ESLint rules as requested. Keep the starter minimal and use local styling to avoid external font downloads.
- Commit the npm lockfile when versioning the project so installations can reproduce the resolved dependency tree.
- Use a local ignored npm cache during setup because the configured cache on E: was unwritable in the default terminal.
- Defer product architecture and visual decisions until the owner supplies the brief.

## Phase 1

- Typed content keeps portfolio edits reviewable in Git. A rebuild publishes changes. PostgreSQL handles mutable leads.
- Server-render the content and isolate browser state to reduce JavaScript on image-heavy pages. Reuse one calculator and one form to avoid conflicting outcomes.
- Keep the database behind the Route Handler for validation, throttling and consistent storage acknowledgments. Treat timeouts as uncertain to avoid duplicate retries.
- Proposed defaults for review include both contact fields required, international phone format, service slugs, optional whole-rupee budget, area limits, sample rates, statuses and throttle limits. Confirm local phone usability, duplicate handling, lead ownership and retention before Phase 4.
- Review real contacts, process copy, asset redistribution rights, privacy practices, production domain and performance targets before release.

## Phase 2

- Preserve the reference's three visible desktop room cards with horizontal browsing for five categories. Use a separate FAQ section and concept labels. Keep unverified external contact channels hidden.
- Use CSS for the initial entrance and native smooth anchors, with lazy GSAP and ScrollTrigger for small vertical reveals. Skip Lenis here to preserve native scrolling and avoid an extra frame loop.
- Use the Phase 1 rate table and pure calculation now. The demo form validates in React Hook Form and prevents submission. Phase 4 must integrate shared Zod rules, service slugs and backend responses.
- Self-host Latin variable fonts and keep temporary Playwright and Prettier tooling in the ignored cache. Disable the Next.js development badge for visual review. Production dependencies are unchanged.

## Phase 3

- Keep the approved three featured projects. Add The Window Seat as a fourth fictional concept covering the home-office journey. Use the existing service URLs so bookmarked previews open the full pages.
- Generate known details statically. Filter with the public filter query and browser history. Room keys and service keys connect related concepts.
- Use a native dialog for keyboard focus and Escape. Add zoom and a scrollable image area for small screens. Mount the enlarged image on demand.
- Keep the homepage form short. The dedicated form adds optional property type and whole-rupee budget. Service choices submit stable slugs to local validation. All requests stop at a clear unavailable message pending Phase 4.
- Reuse the calculator and pass only public estimate selections to the dedicated route. Rates remain illustrative. No external contact channel is configured.
- Derive metadata from content and wait for a configured SITE_URL before generating external URLs. The privacy text is a customization template.

## Frontend completion sprint

- Keep the owner-approved single hero action and glass treatment. Use sage for primary actions, maintain olive details, and show the compact consultation link inside the phone menu.
- Give the static portfolio fallback the same filter controls as the interactive view. Disable them until the URL selection is available. The dedicated estimator waits for URL choices before displaying a range. A malformed link requires a deliberate calculation.
- Use IntersectionObserver to load GSAP as a section enters view. Leave content readable before JavaScript. Limit Lenis to unmodified vertical wheel input on the desktop homepage. Touch, forms, the room rail, keyboard scrolling and reduced-motion visitors keep native controls.
- Keep the same 19 demo images. Give key images high fetch priority. Offer 1440px alongside the Next.js defaults to reduce unnecessary 1920px transfers. Review real replacement crops separately.
- Generate route types during typecheck so a clean copy can use PageProps. Keep audit tools outside the application dependency tree. A release requires commercial review, owner approval and integrated QA.

## Phase 4 · Enquiries

- Keep the existing forms and estimator. Only the full estimator passes an approved property choice to Contact. Leave customer budget blank until explicitly entered. Record the submitting form path as untrusted context.
- Use the existing React Hook Form, Zod resolver and Supabase client. Keep the server secret inside the Next.js route. Reject oversized streams before JSON parsing, restrict the browser origin and discard a blank honeypot.
- Permit at most five distinct inserts in a ten-minute database window per keyed address. Serialize concurrent updates to the same counter. Use a second keyed digest to catch repeated normalized input. A shared counter survives separate application instances. No automatic retries or success on validation alone.
- Created a separate Aurel Studio Supabase project in Mumbai after owner approval, using the existing organization. The quoted project cost was zero at creation. The existing unrelated project was left alone. The SQL migration version matches the hosted migration history.
- Keep testing local by default. Hosted tests use synthetic data and targeted cleanup. Review provider logging, retention, privileged key exposure, staff access and upstream bot controls before accepting customer enquiries.
