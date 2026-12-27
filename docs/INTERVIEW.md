# Aurel Studio · Interview practice

## 25 questions with answers

1. **Who is the site for?** Homeowners can start with a room. Commercial clients can start with a service or filter the portfolio. The studio is fictional.
2. **How does Next.js choose a page?** The App Router maps folders to paths. The projects index lives in src/app/projects/page.tsx. The root layout supplies the shared header and footer.
3. **What is a slug?** A stable URL key such as urban-harmony. The title can change without breaking bookmarks.
4. **How are project details generated?** generateStaticParams returns the project keys at build time. The template reads the matching record. Unknown keys return 404.
5. **Why use Server Components?** They render content and compose the page without shipping all the rendering logic to the browser.
6. **Where do you need Client Components?** ProjectFilters reads browser history, Gallery manages a dialog and ConsultationForm handles user input.
7. **What does TypeScript catch?** The project type limits room and service references to known keys. It catches a misspelled reference during type checking.
8. **Why validate at runtime too?** Browser inputs and HTTP requests can contain arbitrary values. TypeScript types disappear when the code runs.
9. **How do Tailwind and CSS work together?** Tailwind supplies layout utilities such as the footer grid. globals.css defines tokens. home.css and interior.css handle detailed layouts.
10. **How does Back restore a filter?** ProjectFilters writes the selection into the URL with pushState and reads it with useSearchParams.
11. **How does the gallery support keyboards?** A native dialog contains focus. Arrow keys change the photo. Escape closes it and focus returns to the opener.
12. **What does GSAP do?** AnimationProvider imports it when an offscreen section enters view. It animates a small vertical movement.
13. **Where does Lenis run?** On the desktop homepage for eligible wheel input. Touch and reduced-motion users keep native scrolling.
14. **How is the budget calculated?** estimate.ts converts area into hundredths, multiplies by the configured rate pair and rounds the lower and upper bounds outward.
15. **How do both calculators agree?** They use the same function and table. The full estimator reads the public selections from the query string.
16. **How is a request processed?** POST /api/enquiries checks the origin, content type and actual byte count, parses JSON and validates the schema before calling Supabase.
17. **What does Zod normalize?** It trims names, lowercases emails, removes phone formatting and converts blank optional text to absence. The form adapter converts whole-rupee strings to integers.
18. **What does Supabase provide?** Hosted PostgreSQL and a Data API. The Node route calls a named database function using server credentials.
19. **Why use a transaction?** The counter change and enquiry insert commit together. A failed insert rolls back the counter.
20. **What does RLS add?** Row policies constrain the writer. Table grants separately deny direct visitor access. The restricted function has a non-login owner with limited privileges.
21. **How does rate limiting work across instances?** PostgreSQL locks one row per keyed address digest. It permits five distinct accepted requests in ten minutes. A full bucket returns 429.
22. **How do you handle duplicates?** A synchronous lock protects the form during validation. A database fingerprint catches a repeat from the same address during the window and returns 409.
23. **How do you protect credentials?** Keep secrets in ignored local settings and server environment variables. Scan the staged files and browser bundles. Public demo mode needs no database credentials.
24. **What does GitHub add to Git?** Git records local revisions. GitHub hosts a remote copy for review. The public source excludes the demonstration photos pending redistribution clearance.
25. **What did profiling show?** Initial JavaScript transfers fell from 213 to 184 kB after deferring validation. The mobile hero appeared earlier, but the final six-run median was 80.5. Main-thread blocking still varies.

## Five-minute interview explanation

### 0:00–1:00 · The problem

Aurel Studio is a self-initiated project for a fictional interior design studio in Hyderabad. I wanted to solve a practical problem for visitors who know what they like but might struggle to describe the service they need. A homeowner might start by looking at a bedroom. Someone planning an office might already know that they need commercial interiors. I designed both paths to lead toward a consultation.

The site has four concept projects, five services and five room guides. Each guide combines a photograph with a practical decision. For example, the kitchen guide asks readers to consider how doors and drawers open across a walkway. That gives them something concrete to discuss with a designer.

### 1:00–2:00 · The interface

I used Cormorant Garamond for the headings and Manrope for the body and controls. The palette uses warm ivory, sage and olive. The mobile layout gives the hero a separate crop, changes the navigation into a compact menu and stacks the form fields. I kept the room browser horizontal so a phone visitor can move between rooms with a swipe.

One interaction I like is the portfolio filter. When I select Commercial, the URL records that choice. I can open Urban Harmony and press Back to see the same selection. The gallery uses a native dialog with arrow keys, zoom and Escape. Closing the gallery returns focus to the original image button.

### 2:00–3:00 · The code

I used Next.js App Router, React and strict TypeScript. The project, room and service records sit in typed data files. A single template generates each group of detail pages. This lets a studio add a project by editing its content and relationships, then rebuilding. Next.js generates the known routes ahead of time and returns a custom 404 for unknown keys.

The estimator is another example of reuse. Both entry points call one pure function. It checks the area and rate pair, then rounds the range outwards. A commercial project of 1,200 square feet in the Luxury package gives an illustrative range of thirty to forty-two lakh rupees. The full estimator carries the selection forward. The visitor decides whether to share a separate budget.

### 3:00–4:00 · Enquiries and security

The forms share React Hook Form and Zod. The browser helps people correct mistakes. The server repeats the checks, validates the request origin and limits the JSON body to sixteen kibibytes. The server uses a private Supabase credential to call a PostgreSQL function.

That function locks a counter row, checks for duplicates and enforces a five-request limit over ten minutes. It writes the counter and the enquiry in one transaction. The enquiry table is private and uses Row Level Security. Visitors cannot read it or call the insert function directly. A verified insert produces HTTP 201. Only then does the form show a receipt and clear the inputs. The portfolio setting lets visitors try validation locally without storing their details.

### 4:00–5:00 · Evidence and lessons

I found a timing problem when testing two clicks in quick succession. Both could start validation before React updated the button. I moved the lock to the start of the submit event. I also kept the inputs enabled during validation so focus could reach the first error.

I tested both forms against hosted Supabase with synthetic details. I verified the stored values, checked duplicate and rate-limit responses, then removed the five test rows and their counter. Browser tests exercised twenty-one pages at eight widths. Automated accessibility checks returned zero violations across forty-two scans.

The main remaining performance challenge is mobile startup. Deferring validation reduced initial JavaScript transfer. The mobile hero appeared sooner, but the local Lighthouse median was still eighty point five. I would use a physical phone to investigate the long tasks and review the gallery with a screen reader before commercial delivery.

## Code to open during practice

[Page generation](../src/app/projects/[slug]/page.tsx) · [Filters](../src/components/sections/ProjectFilters.tsx) · [Gallery](../src/components/sections/Gallery.tsx) · [Motion](../src/components/animations/AnimationProvider.tsx) · [Estimator](../src/lib/estimate.ts) · [Validation](../src/lib/enquiry.ts) · [API](../src/app/api/enquiries/route.ts) · [Database](../supabase/migrations/20261227095515_enquiries.sql) · [Measurements](FRONTEND_AUDIT.md)
