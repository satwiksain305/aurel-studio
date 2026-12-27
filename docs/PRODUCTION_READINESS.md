# Aurel Studio · Phase 6B readiness

**Phase 6B evidence.** The local production build used the dedicated Aurel Studio Supabase project. See the [current release decisions](RELEASE.md) for the public portfolio and commercial handover.

## Evidence

| Area | Result |
|---|---|
| Hosted submission | The local Next.js server reached the hosted gateway. Home at 390px and Contact at 1440px each produced a single HTTP 201 after a double click. The pending state kept fields intact until the response. Receipts and reset followed confirmed writes. The stored rows matched the source pages, normalized contact fields and optional values. |
| Cleanup | The two form submissions and three additional valid requests produced five synthetic rows. A duplicate returned 409 and the sixth distinct attempt returned 429 with Retry-After 600. Verified removal of the five exact test IDs and one test counter. Follow-up counts were zero. All project calls targeted Aurel Studio exclusively. |
| Access | The hosted grant report showed RLS enabled and no direct enquiry grants for anon, authenticated or service_role. Only service_role among those roles can invoke the RPC. Anonymous REST requests against the private schema returned 406 for all four operations, and the RPC returned 401. Supabase security advisors returned no findings. |
| API | Hosted checks rejected malformed email, a filled trap and oversized input. The isolated suite passed 19 rejection tests, missing configuration, failed storage, connection loss and six-row cleanup. A failed browser network request preserved the entered data. |
| Performance | The final six mobile Lighthouse runs had a median of 80.5 against the target of 90. The fresh baseline was 85. The mobile hero appeared sooner at the median, but blocking time increased. See the [full results](FRONTEND_AUDIT.md). |
| Build | ESLint, TypeScript, calculator tests and Next.js production build passed. The build generated 27 static outputs and the dynamic Node.js endpoint. npm audit reported zero known vulnerabilities. |
| Browser | Edge verified 21 pages at eight widths, four 404 paths, five journeys on two profiles, all eight filters, keyboard gallery controls, FAQ, menu, reduced motion and estimator handoff. Normal route checks had no console errors. Deliberately blocked requests and the duplicate response produced the expected browser resource errors. See [measurements and limitations](FRONTEND_AUDIT.md). |
| Secrets | Git ignored local environment files, key paths, npm credentials and Vercel settings. The index, application source, client JavaScript, CSS and rendered output were checked for active secret values and credential patterns. No matches. The repository has no commits. |
| Headers | Local responses included MIME sniffing protection, frame restrictions, a referrer policy, camera, microphone and location restrictions, and CSP limits on frames, forms, base URLs and objects. Powered-by was absent. The CSP leaves script execution unrestricted. |

## Vercel preparation

1. When approved, use the Next.js preset, Node 22, npm ci and npm run build at the repository root. Keep the Node route and standard build output. Review [Next.js support](https://vercel.com/docs/frameworks/full-stack/nextjs).
2. Configure server variables for the intended environment only. Use SUPABASE_URL, SUPABASE_SECRET_KEY, ENQUIRY_RATE_SECRET and ENQUIRY_ORIGIN. Use a separate test database and secrets for preview. Set ENQUIRY_ORIGIN to the exact HTTPS origin serving the form. The route relies on Vercel's VERCEL system variable and a single trusted x-vercel-forwarded-for address. Verify those assumptions before accepting requests. [Vercel request headers](https://vercel.com/docs/headers/request-headers)
3. Leave SITE_URL unset for previews. The local build served a crawler block and an empty sitemap. Set SITE_URL to the approved public HTTPS origin before the public build. Rebuild after changing it. Check the production robots file, the 21 canonical sitemap entries, page titles, descriptions, absolute canonical links and Open Graph titles, descriptions and images. Fetch the images and inspect social previews. Verify indexing through the owner's search tools after approval.
4. Check TLS, HSTS, response headers, provider logs, origin enforcement and request limits on the deployed host. Run synthetic smoke tests and targeted cleanup. The database limits successful writes per address. Upstream controls for invalid floods and distributed abuse require deployment review. Confirm retention, deletion, operator access, monitored contact and the privacy notice before receiving customer details.
5. Confirm commercial display and redistribution permissions for every one of the 19 demonstration images and the derived mobile crop. Replace low-resolution project covers, galleries and the consultation background with approved originals. Verify font and icon notices. [Image inventory](ASSET_MANIFEST.md)
6. Review real-device performance, Safari, Firefox, keyboard zoom and screen reader behavior. Check the approved domain and repeat the [test plan](TESTING_STRATEGY.md). Keep ownership and rollback details in the [handover checklist](HANDOVER.md).
