# Aurel Studio

[Open the public portfolio](https://aurel-studio-liard.vercel.app/) · [Case study](docs/CASE_STUDY.md) · [Release checks](docs/RELEASE.md)

A responsive portfolio and consultation preview for a fictional interior design studio in Hyderabad. A visitor can start with a room, inspect a concept, compare services and estimate a budget in rupees. The template keeps studio settings, photographs and project copy separate from reusable pages.

**Public portfolio.** Both forms validate sample details in the browser. The hosted demo rejects writes. The full-stack configuration connects a Next.js endpoint to a restricted Supabase database function. Use only synthetic inputs during testing. Rates and the privacy policy are illustrative. See the [deployment readiness report](docs/PRODUCTION_READINESS.md).

## Run locally

The public source includes the application, migration, tests and documentation. The original demonstration photographs and screenshots stay local pending rights clearance. To reproduce the visual layout, supply approved images under the filenames in the [asset manifest](docs/ASSET_MANIFEST.md). The app uses image fallbacks for missing files.

For a portfolio demonstration set `PORTFOLIO_DEMO=1` before building and running. Leave `SITE_URL` and database settings empty. The forms validate sample details locally and the API rejects submissions. Use the full-stack configuration only for an authorized environment. [Deployment and handover](docs/RELEASE.md)

Use Node.js 22 and npm 11 to match the original Windows development setup. Run these commands in PowerShell from the directory containing [package.json](package.json). On a fresh copy, `npm.cmd ci` installs the versions pinned by [package-lock.json](package-lock.json). Skip installation if that dependency tree is already present.

```powershell
npm.cmd ci
npm.cmd run dev -- --hostname 127.0.0.1 --port 3100
```

Open [the homepage](http://127.0.0.1:3100/). Stop the server with Ctrl+C. Browsing works without credentials. For submissions follow the [Supabase setup guide](docs/SUPABASE_SETUP.md). Leave `SITE_URL` unset for local work.

## Explore the frontend

| Start | What to try |
|---|---|
| [Room inspiration](http://127.0.0.1:3100/inspiration/living-room) | Compare finishes, open a related concept, enlarge a photo, use arrow keys and close with Escape. |
| [Our Work](http://127.0.0.1:3100/projects) | Filter four concept projects by category or room. Open a project, then use Back to restore the filter. |
| [Services](http://127.0.0.1:3100/services) and [About](http://127.0.0.1:3100/about) | Compare five scopes of work, read their FAQs and follow the three-step design process. |
| [Estimate](http://127.0.0.1:3100/estimate) | Select a space type and package, enter square feet and compare the range with the home calculator. |
| [Contact](http://127.0.0.1:3100/contact) and [Privacy](http://127.0.0.1:3100/privacy) | Use sample details to try the form and review the policy template. External contact links require verified business settings. |

See the [complete route map](docs/SITEMAP.md) and [latest verification record](docs/PROGRESS.md).

## Technology and ownership

| Layer | Tools and purpose |
|---|---|
| Pages | Next.js 16 App Router, React 19 and strict TypeScript. Typed records generate known project, service and room pages. |
| Presentation | Tailwind CSS 4 and project CSS, local Cormorant Garamond and Manrope, Lucide icons and Next.js Image. |
| Interaction | React state, native dialogs, IntersectionObserver, GSAP and desktop homepage wheel smoothing with Lenis. Motion respects the visitor’s system preference. |
| Enquiries | React Hook Form, shared Zod rules, a server-only Supabase client and a PostgreSQL insert function with rate and duplicate checks. |
| Checks | ESLint with the Next.js configuration, TypeScript and a local Next.js build. |

## Check a change

Run commands sequentially on a memory-constrained laptop. The typecheck script generates Next.js route types before checking TypeScript, including on a fresh copy.

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd run start -- --hostname 127.0.0.1 --port 3110
```

After a successful build, inspect the [local build](http://127.0.0.1:3110/). To submit there set ENQUIRY_ORIGIN to that exact origin before starting the server. Use `npm.cmd run test:estimate` and the [isolated integration test instructions](docs/SUPABASE_SETUP.md). See the [test plan](docs/TESTING_STRATEGY.md) and [frontend audit](docs/FRONTEND_AUDIT.md).

## Adapt for another studio

1. Follow the [customization guide](docs/CLIENT_CUSTOMIZATION.md) for branding, contact details, photos, services, rates and metadata.
2. Read the [architecture](docs/ARCHITECTURE.md) and [asset manifest](docs/ASSET_MANIFEST.md) before changing templates or distributing media.
3. Use the [case study](docs/CASE_STUDY.md) for a portfolio walkthrough, the [interview guide](docs/INTERVIEW.md) for practice and the [handover checklist](docs/HANDOVER.md) to track remaining approvals.

Review source distribution rights, client permissions and individual asset licences before sharing a client package.
