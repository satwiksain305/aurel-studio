# Phase 6A · Frontend audit

Local preview only. Scope includes the 21 pages in the [sitemap](SITEMAP.md). This report covers the frontend sprint after Phase 3. The workspace had no committed baseline. No live database, enquiry API, hosting or production traffic was tested.

## Prioritized findings

P1 affects completing a task or reading its controls. P2 affects clarity, loading or interaction quality. P3 tracks maintenance and release preparation.

| Priority | Initial finding | Resolution and evidence |
|---|---|---|
| P1 | The sticky mobile menu could put the last link below a short landscape viewport. | Capped its height, added scrolling, a consultation shortcut and outside-tap dismissal. At 640×320, Escape restored focus and the last action opened the consultation form. |
| P1 | Some form edges had only about 2.2 to 2.7 times the brightness contrast of the field fill. Glass also made error text dependent on the picture. | Darkened field edges and added a solid error surface. Reviewed Contact and Home at phone and desktop widths. Review contrast again on each new photo. |
| P1 | Malformed email domains and choices outside the configured lists could pass browser validation. Unknown calculator choices could silently produce a default range. | Checked repeated dots, bad phone input, invalid project and property options, optional budget and a damaged estimate URL. Unknown options require review. Server validation remains outstanding. |
| P2 | Filter rows only appeared after the browser read the URL. Direct estimator links could briefly show a different range. | The initial HTML reserves room for the filters. The calculator reports loading until it reads the link. Verified all eight filters, reset, Back and Forward and the calculator handoff. |
| P2 | The desktop underline could retain a stale selection on Back. The room buttons depended on scrollend and reduced motion left transitions on pseudo-elements. | Reset navigation state per path, track passive rail scrolling and include pseudo-elements in the motion override. Tested the rail, a live preference change and native anchor movement. |
| P2 | A single related project left a large empty column. Project titles, mobile footer, buttons and image crops were inconsistent. | Reviewed the editorial split layout on the modular kitchens service, unified project typography and sage actions, and compacted footer links on phones. |
| P2 | ScrollTrigger and GSAP loaded on pages with no offscreen reveals. Several images requested larger sizes than their layouts used. | Load GSAP on intersection, smooth only eligible desktop homepage wheel input and size gallery images by column count. The first Lighthouse pass prompted a smaller hero size hint and high priority for critical images. |
| P3 | A fresh typecheck depended on generated route declarations. ESLint 9 has a deprecation warning. | Typecheck now runs next typegen first. npm ls resolved all direct dependencies and npm audit returned zero known vulnerabilities for the project lockfile. Keep the major lint upgrade paired with compatible plugins. |

## Verification coverage

- Windows, Node 22.15.0, Next.js 16.5.3 and headless Edge. Automated checks used Playwright, axe-core and Lighthouse installed in the ignored local cache. No testing package was added to the runtime dependencies.
- Checked each page at 320, 360, 390, 768, 961, 1024, 1440 and 1920 CSS pixels for document overflow and selected component bounds. Reviewed representative screenshots. The room rail intentionally scrolls horizontally.
- All public URLs returned HTTP 200 with distinct titles, one h1, descriptions and Open Graph fields. No missing alt attributes or unknown internal paths appeared in the route scan. Unknown project, service, room and general paths returned the custom HTTP 404.
- All five customer journeys passed at 390px touch with reduced motion and 1440px desktop. No console warnings or errors appeared in the production build route and journey scans. A deliberately broken photo displayed its labelled fallback and preserved the project link.
- Gallery checks covered mouse and touch actions, arrow keys, zoom, wrapping, Escape and focus restoration. Checked the landscape dialog at 640×320. Both calculators returned ₹30,00,000–₹42,00,000 for Commercial Luxury at 1,200 ft². Rejected zero, negative, oversized, three-decimal and exponent areas.
- Both forms focused the first missing field, kept sample inputs through validation and returned the unavailable message. Tested an international name and a 2,000-character description. The focused form checks observed no outgoing form POST.

### Follow-up checks

The final axe-core 4.14.1 pass returned no violations in the configured WCAG A/AA and best-practice rules for the 21 public pages at 390 and 1440px. The scan used reduced motion. Automated rules do not cover all text over photos or screen reader behaviour. A separate local preview test caught a missing fallback favicon. Converted the existing SVG to public/favicon.ico. The follow-up browser check logged no errors or warnings. Verified outside-tap dismissal and the restored Home underline after Back.

## Local Lighthouse results

Lighthouse 12.8.2 ran against a local Next.js production build on port 3110 using headless Edge 159.0.4402.78. Each entry is the median of three sequential runs per profile, calculated independently per metric. These are simulated lab conditions on a development machine. The website has no published traffic measurements.

| Page | Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Home | Mobile | 66 | 100 | 100 | 66 | 3.89 s | 0 | 990 ms |
| Home | Desktop | 100 | 100 | 100 | 66 | 0.79 s | 0 | 22 ms |
| Urban Harmony | Mobile | 94 | 100 | 100 | 66 | 2.50 s | 0 | 103 ms |
| Urban Harmony | Desktop | 100 | 100 | 100 | 66 | 0.69 s | 0 | 7 ms |
| Contact | Mobile | 95 | 100 | 100 | 66 | 2.77 s | 0 | 148 ms |
| Contact | Desktop | 100 | 100 | 100 | 66 | 0.64 s | 0 | 14 ms |

LCP measures when the largest visible element appears. CLS measures unexpected layout movement. TBT estimates how long the main thread is blocked by long tasks. The local robots rule disallows crawling while SITE_URL is unset, explaining the crawlability failure. The sitemap has no public entries. Keep this safeguard until release.

**Open P2 · mobile homepage.** Lighthouse identified the hero as the largest element. At 390px and 1.75 device pixel ratio, the browser selected a 1,200px file. Its optimized WebP body measured 106,132 bytes compared with 219,638 bytes for the 1,920px candidate. At 1440px desktop it selected 140,978 bytes. In the two three-run batches the mobile homepage median LCP fell from 4.23 s to 3.89 s. Performance fell from 76 to 66 as median blocking time rose from 332 to 990 ms. Final mobile scores ranged from 61 to 80. This is not a demonstrated overall speed improvement. A diagnostic trace included long tasks in Next.js startup, script evaluation and layout. Repeat on an idle machine and a representative phone, inspect initialization of below-fold controls and compare against a dedicated portrait hero once approved photography is available.

## Phase 6B · Mobile homepage

Lighthouse 12.8.2 ran against the local production build in Edge 159 using the default mobile profile. Each batch used three sequential runs. The earlier Phase 6A score of 66 predates the new baseline. The table reports independent medians. Times are milliseconds.

| Build | Scores | Median | LCP | TBT | CLS | Speed Index | FCP | Script evaluation | Main thread |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 83, 85, 86 | 85 | 3862 | 222 | 0 | 900 | 817 | 748 | 1783 |
| First optimization | 86, 88, 91 | 88 | 3547 | 121 | 0 | 894 | 894 | 635 | 1621 |
| Smaller candidate with preload, reverted | 80, 82, 87 | 82 | 3682 | 281 | 0 | 883 | 774 | 931 | 2058 |
| Final build, first batch | 78, 75, 79 | 78 | 3654 | 447 | 0 | 1271 | 823 | 809 | 2659 |
| Final build, repeat | 82, 92, 88 | 88 | 3581 | 231 | 0 | 920 | 814 | 741 | 1889 |
| Final build, all six | — | 80.5 | 3618 | 306 | 0 | 1135 | 818 | 778 | 2093 |

The final six runs had median accessibility and best practices scores of 100 and SEO of 66 with crawlers intentionally blocked. **The mobile performance target of 90 remains open.** The pooled LCP improved by 244 ms while TBT rose by 84 ms. Different runs of the same build varied materially. The final median of 80.5 includes both batches.

- The hero was the largest element. The narrow-screen crop uses the same source photo and keeps the sofa and flowers in frame. The 828px mobile request transferred about 107 kB, close to the original 1200px transfer. A separate Edge trace at 390px recorded two image decode events totalling about 55 ms across the page. It could not isolate the hero's share. Both local fonts loaded at high priority with about 60 kB combined.
- Deferring Zod and its resolver until focus or submission reduced the first run's script transfers from 213 kB to 184 kB. The server still renders the form. Script evaluation and Next.js startup accounted for substantial long tasks. The trace groups hydration with other framework work. Native lazy loading still fetched nine below-fold images near the viewport. Room and project images now have low fetch priority.
- The desktop wheel handler is gated by pointer, viewport and motion preferences. GSAP loads on intersection. The mobile startup requests excluded Lenis. A desktop wheel test and a live reduced-motion change passed. The next performance investigation should isolate hydration and the photo overlay on a representative phone.

## Public portfolio · hosted Lighthouse

Lighthouse 12.8.2 ran in headless Edge 159 against the [public Vercel site](https://aurel-studio-liard.vercel.app/). Home mobile uses the median of three runs. Other entries are single runs. Times are milliseconds. These lab tests use a public demo with local validation.

| Page | Profile | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Home | Mobile | 71 | 100 | 100 | 66 | 2825 | 1013 | 0 |
| Home | Desktop | 97 | 100 | 100 | 92 | 736 | 127 | 0 |
| Urban Harmony | Mobile | 75 | 100 | 100 | 66 | 1827 | 568 | 0 |
| Urban Harmony | Desktop | 99 | 100 | 100 | 66 | 580 | 82 | 0 |
| Contact | Mobile | 76 | 100 | 100 | 66 | 1497 | 1144 | 0.001 |
| Contact | Desktop | 99 | 100 | 100 | 92 | 731 | 88 | 0 |

Mobile Home scored 71, 64 and 81. Its median LCP improved from 3618 to 2825 ms compared with Phase 6B. Blocking time increased from 306 to 1013 ms. The slowest trace included a 2191 ms unattributed task. A framework script also appeared in both repeat traces. This variation limits attribution to hosting or code. Check a physical phone before further changes. The public robots file returned HTTP 200 with Disallow: / throughout. Lighthouse reported crawlability or robots issues under the intentional indexing block.

## Remaining release checks

Test with real phones, Safari, Firefox, a screen reader, keyboard zoom and approved full-resolution images. Confirm rights for all [19 demonstration assets](ASSET_MANIFEST.md). Keep the preview blocked from crawlers until a public origin is approved. Run the separate [integration checks](TESTING_STRATEGY.md) after Phase 4. A clean automated scan cannot establish complete accessibility or production readiness.
