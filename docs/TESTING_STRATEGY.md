# Verification plan

The [frontend audit](FRONTEND_AUDIT.md) records the subset exercised in Phase 6A. Run focused checks as features land, then repeat the complete suite in Phase 6. Record revision, environment, expected and actual results, defects and retests. Use synthetic data and approved isolated storage.

| Area | Exercise | Expected evidence |
|---|---|---|
| Budget | All six pairs, 1 and 100,000, fractional rounding, blank, zero, negative, overflow and broken rates | Match [example](PRD.md). At 1.01 ft² residential Essential expect ₹909–₹1,212. Invalid edits clear results |
| Form | Both forms, optional blanks, exact length boundaries and one beyond, international names, invalid email and phone, tampered choices | Client and server agree. Direct requests cannot bypass rules |
| API | Every [response case](API_SPECIFICATION.md), oversized body, foreign origin, spam, simultaneous requests, missing config, timeout and false insert result | Correct status, safe body, no false success, no personal logs. Shared limit survives separate instances |
| Database | Apply migrations in approved test DB. Submit once and inspect as authorized operator. Attempt direct anonymous and signed-in CRUD and function calls | One row with defaults. Browser roles denied. Invalid writes roll back. Operator update refreshes timestamp |
| Routes | Walk [A–E](SITEMAP.md), every configured key, bad keys, reload, Back, empty filters and WhatsApp enabled or absent | Correct content, custom 404, recoverable errors and no broken links or console errors |
| Responsive | Sample widths 360, 768, 1366 and 1920 px, landscape and 200% zoom | Readable content, no clipped controls or unintended horizontal scroll |
| Accessibility | Keyboard-only navigation, screen reader forms and live states, dialog Escape and focus restoration, reduced motion, contrast checks | Logical focus, labelled inputs, announced errors, usable menus and visible content |
| Release | Run npm run lint, npm run typecheck, npm run build and npm run start sequentially | Record exit codes and smoke-test production pages. Inspect titles, headings, Open Graph, alt text, sitemap, robots and structured data |
| Lighthouse | Three mobile and desktop runs on production home, image-heavy detail and contact pages | Record median performance, accessibility, best practices and SEO scores plus LCP, CLS and TBT. Compare before and after motion and investigate regressions |

Block release for lost submissions, false confirmations, exposed data, inaccessible core paths or build failures. Agree numeric performance targets after baseline measurement.

## Phase 6B · Executed checks

The [readiness report](PRODUCTION_READINESS.md) records the hosted tests. The [frontend audit](FRONTEND_AUDIT.md) records mobile lab measurements. The five browser journeys used the production build on loopback, with a deliberately interrupted submission for the error path. The hosted checks used unique synthetic addresses, a separate temporary rate secret and a direct SQL read for confirmation. The local suite uses a separate PostgreSQL cluster.

For repeat testing, hold the first browser request before sending it to the server. Double-click the submit button. Confirm that only one request is pending, the button is disabled and the form still contains its entries. Release the request and verify the receipt and reset. Check that a duplicate preserves entries. Confirm database counts and remove the exact test records. Never send personal data in test runs.
