# Technical learning

## Phase 0

- **Routes** — src/app/page.tsx renders the home route at / and src/app/layout.tsx supplies the shared HTML structure.
- **Styling** — Tailwind reads utility classes such as min-h-screen and generates the corresponding CSS through PostCSS.
- **Dependencies** — package.json declares version ranges and scripts. package-lock.json records exact versions. Use npm ci for a clean installation from the lockfile.
- **Checks** — npm run lint checks coding rules. npm run typecheck checks TypeScript types. npm run build compiles the production app. Each can catch different problems.
- **Development** — npm run dev starts the local server. Open the address printed in the terminal and press Ctrl+C to stop it. On Windows, npm.cmd works in PowerShell when script execution is restricted.
- **Git** — git status shows files Git can track. Inspect staged changes before committing. Keep secrets in ignored local environment files.

## Phase 1

**Full-stack development** covers the visible form, the server deciding whether to accept it and the database preserving the result. A working button alone cannot prove receipt.

**Next.js** lets one project serve pages and backend endpoints. A page.tsx describes a screen. A route.ts can answer a POST request with JSON.

**Server and Client Components** divide work. A Server Component reads project data and renders the initial page. A Client Component remembers the selected gallery image and responds to keys. Keep private credentials on the server.

**Static and dynamic paths** describe how URLs match files. /about is fixed. /projects/[slug] uses the last segment to choose a project. Known dynamic paths can still be generated at build time.

**APIs and storage** work like a contract. The form sends JSON, the handler checks it and calls a database function. PostgreSQL stores rows and enforces constraints. Supabase hosts PostgreSQL and provides the API and client used to reach it. A confirmed insert lets the handler return 201.

**Modules and configuration** separate what changes for a client from how the site works. The calculator multiplies an area by rates. Changing the rates in one table updates both estimator views after rebuilding.

### Check yourself

1. Why validate twice? Browser checks give quick feedback and server checks protect against direct requests.
2. Which component handles lightbox keys? A Client Component needs browser events.
3. Does each project need a new page file? One dynamic template reads each slug.
4. What if storage times out? Keep input and report uncertain receipt because the write may have completed.
5. Where should a client change prices? In the typed rate table shared by both views.

## Phase 2 · Follow the homepage code

- **React components** are functions that describe parts of a screen. HeroSection in src/components/sections/Home.tsx describes the opening section.
- **Props and composition** let src/app/page.tsx put sections inside Container. SectionHeading receives label and title props in src/components/ui/shared.tsx.
- **Responsive Tailwind** in src/components/layout/Frame.tsx uses sm:grid-cols-2 and lg:grid-cols-4 to change footer columns at wider sizes.
- **CSS tokens** such as --action in src/app/globals.css give multiple buttons the same configurable colour.
- **Server and Client Components** divide rendering and interaction. Home.tsx supplies content while RoomControls.tsx runs browser scrolling code.
- **React state** in MobileNavigation.tsx remembers whether the menu is open. Updating it refreshes the visible links and aria-expanded.
- **Events** in BudgetEstimator.tsx clear the old range on change and calculate on submit without reloading the page.
- **Validation** in ConsultationForm.tsx associates field errors with controls. A valid entry still needs a future server check.
- **Next.js Image** in HeroSection uses preload for early discovery, fill for the sized container and sizes to guide image resolution.
- **GSAP** in AnimationProvider.tsx moves below-fold sections slightly on entry. Reverting the media context cleans up triggers on unmount.
- **File-based routing** maps src/app/page.tsx to / and src/app/[...path]/page.tsx to remaining paths. The preview checks known keys before rendering.

### Five exercises

1. Change the tagline in site.ts and locate the updated footer.
2. Change --action and compare all primary buttons, then restore it.
3. Resize the browser through 760px and 960px. Identify the two layout changes.
4. Calculate a 1,000 ft² Premium home by hand and compare with the estimator. Edit the area and observe state clearing.
5. Use only Tab, Enter and Escape to explore the mobile menu, open an FAQ and trigger required-field errors.

## Phase 3 · From a link to a complete page

1. **File-based routing.** src/app/projects/page.tsx serves /projects. The shared header and footer come from src/app/layout.tsx.
2. **Dynamic parameters.** src/app/projects/[slug]/page.tsx awaits params to find out which project a visitor requested. The room template reads room instead.
3. **Slugs.** In src/data/projects.ts, earth-and-light is a stable URL key. Its display title can contain spaces and an ampersand.
4. **Static generation.** generateStaticParams in src/app/services/[slug]/page.tsx lists the service URLs to build ahead of time. A content change needs a fresh release build.
5. **Metadata.** generateMetadata reads the matching entry and src/lib/metadata.ts prepares the browser title, description and Open Graph fields.
6. **Reusable templates.** src/app/inspiration/[room]/page.tsx renders all five rooms. It takes the gallery and advice from one record at a time.
7. **State and filtering.** ProjectFilters.tsx reads the filter query as the selected category. Pushing a history entry changes the displayed cards and lets Back restore the prior choice. Gallery.tsx uses local React state for the selected photograph and zoom.
8. **Composition.** src/app/services/page.tsx combines PageHero, service links, DesignProcess and ConsultationCTA. A change to the shared process also appears on About and Home.
9. **Typed content.** src/data/services.ts defines valid service slugs. Project.services in src/data/projects.ts uses those choices, so a misspelling appears during type checking.
10. **Accessible dialogs.** src/components/sections/Gallery.tsx opens a native modal. Arrow keys change images, Escape closes it and the opening button receives focus again. Tab to the zoomed image to pan with the keyboard.
11. **Content and presentation.** src/data/rooms.ts holds the advice. src/app/interior.css controls how the text and images fit different screens.

### Five exercises

1. Open /projects, choose Commercial, visit Urban Harmony and use Back. Inspect the filter in the URL.
2. Compare /inspiration/kitchen with /inspiration/bedroom and identify three fields in rooms.ts that change the page.
3. Open a photo with Enter. Try the arrow keys, zoom and Escape. Check where the focus outline returns.
4. Compare the browser titles for two services, then visit /services/unknown to see the recovery links.
5. Choose Commercial, Luxury and 1,200 ft² on Home. Calculate, open the full estimator and confirm the same ₹30,00,000–₹42,00,000 range.

## Frontend sprint · three experiments

1. **Layout stability.** Compare the fallback in src/app/projects/page.tsx with ProjectFilters.tsx. A shared FilterBar reserves space before React starts handling clicks. In the browser, reload Our Work with network throttling and watch where the first row of photos appears.
2. **Motion and input.** Open src/components/animations/AnimationProvider.tsx. IntersectionObserver tells the browser when an offscreen section arrives. Only then does GSAP need to load. Try the homepage with a mouse wheel and then with reduced motion enabled. The text and links stay available in both cases.
3. **Image delivery.** Inspect the homepage hero in the browser’s Network panel with caching disabled. Compare the image URL at different viewport widths and pixel densities. The sizes attribute gives a display-width hint. The browser picks a candidate from the widths generated by Next.js.

Read the [frontend audit](FRONTEND_AUDIT.md) to distinguish lab measurements from what actual mobile visitors experience.

## Phase 4 · Follow an enquiry

1. **API and HTTP.** In [ConsultationForm](../src/components/forms/ConsultationForm.tsx), fetch sends a POST request to /api/enquiries. The body contains JSON. A 201 response with ok true confirms a saved request. A 422 asks for corrected fields. A 503 means the server could not confirm storage. A slow connection can fail after the database commits, so the form avoids automatic retries.
2. **Validation.** [enquiry.ts](../src/lib/enquiry.ts) converts form strings into the agreed types. The browser helps a visitor fix mistakes. A different program can send a request directly, so the [Route Handler](../src/app/api/enquiries/route.ts) checks the JSON again and rejects unknown fields.
3. **PostgreSQL and Supabase.** PostgreSQL stores rows. Supabase provides a hosted PostgreSQL project and an HTTP data interface. Calling rpc in the Route Handler asks PostgreSQL to run a named function. The [migration](../supabase/migrations/20261227095515_enquiries.sql) defines that function and the tables. A transaction makes the counter and enquiry succeed or fail together.
4. **Permissions and RLS.** Grants decide which operations a role may attempt. Row Level Security applies policies to rows. Visitors have no table access. The writer can add approved enquiry fields but cannot read the inbox. Check the [grant report](../supabase/tests/permissions.sql) to see the difference between table access and permission to call a function.
5. **Environment variables.** A server variable lets different studios use separate databases without editing the app. The [.env.example](../.env.example) lists names only. The real .env.local must remain private. A NEXT_PUBLIC_ variable can reach a visitor's browser.
6. **Try it safely.** Run npm.cmd run test:estimate. Read [the isolated test](../tests/verify-enquiries.mjs) and find the simultaneous submissions. Predict why one gets 201 and the other 409. Follow the database lock and the unique synthetic row check before trying the [local harness](SUPABASE_SETUP.md).

## Phase 6B · Why timing matters

A disabled input cannot receive focus. The consultation form now lets the validator focus the first error and disables fields only while sending. Its ref locks the submit event immediately. React state updates on the next render, so two clicks in one event cycle could otherwise start overlapping validations. Follow the lock, validation and reset in [ConsultationForm.tsx](../src/components/forms/ConsultationForm.tsx).

Lighthouse reports Largest Contentful Paint when the largest visible element appears. Total Blocking Time counts the portion of each long task beyond its first 50 milliseconds. Compare the mobile image request and JavaScript timing in the [frontend audit](FRONTEND_AUDIT.md). A browser can download an image early and still spend time decoding it and drawing the page.

## Release and interview practice

Git tracks the staged source and migration. A public GitHub push shares that history. The ignore file excludes private media and local credentials. Check the index before each push. Vercel can build the same Next.js project from a specific revision or uploaded files. The server reads configuration at build time for static pages and at request time for the API. Set the portfolio flag in both places so the forms validate sample data locally and the route rejects writes.

Review the [25 questions, answers and five-minute presentation](INTERVIEW.md), then follow the [deployment guide](RELEASE.md) to explain how the portfolio differs from a client build.
