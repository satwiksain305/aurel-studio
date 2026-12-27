# Aurel Studio development rules

- Maintain a clean, modular, reusable architecture. Prefer simple, maintainable solutions and strict TypeScript.
- Separate business configuration from application logic so clients can customize the site.
- Prioritize commercial-quality UI and UX, mobile responsiveness, accessibility and performance.
- Avoid unnecessary dependencies and resource-heavy development tools.
- Never expose secrets or commit credentials.
- Preserve unrelated files and avoid destructive operations.
- Obtain user approval before creating external resources, publishing repositories or deploying.
- Verify changes before marking tasks complete. Never fabricate implementation or test results.
- Explain important decisions in beginner-friendly language.
- Update the five project documents in docs/ throughout each phase.
- Stop at the end of each assigned phase. Report implementation, changed files, rationale, actual verification results, outstanding issues, learning points and readiness for the next phase.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
