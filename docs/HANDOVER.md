# Commercial template handover checklist

Use a separate copy for each studio. These boxes track future acceptance. The [release guide](RELEASE.md) covers the public portfolio configuration, client deployment and maintenance. Record the reviewer, date, revision and evidence for each sign-off. Keep any private approval records outside the public package.

## Client preview · content owner and designer

- [ ] Confirm the studio name, approved mark, colours, typefaces, service area and tone. Review the [business settings](CLIENT_CUSTOMIZATION.md).
- [ ] Review every title, caption, FAQ and service deliverable with the owner. Identify fictional work and remove unsupported claims.
- [ ] Confirm each external destination belongs to the business. Check phone, email, social profiles and WhatsApp links without sending test messages.
- [ ] Confirm all rate pairs, inclusions, currency, units and the indicative estimate disclaimer.
- [ ] Record image sources, releases, usage limits and redistribution terms in the [asset manifest](ASSET_MANIFEST.md). Check font and icon notices and source distribution permissions.
- [ ] Replace undersized crops and review text contrast, framing, gallery zoom and alternative text on phones and large screens.

## Local technical review · developer

- [ ] Install from the lockfile in a clean approved copy. Run the [sequential checks](../README.md) and record the Node and npm versions and command results.
- [ ] Walk all [customer journeys](SITEMAP.md) and verify direct links, reload, browser history, missing images, invalid slugs and filter recovery.
- [ ] Inspect 360, 390, 768, 1024 and 1440px, landscape and 200% zoom. Include real-device, keyboard, reduced-motion and screen reader checks.
- [ ] Test gallery navigation, Escape and focus return. Check mobile menu closure and visible form errors on both pages.
- [ ] Compare both calculators with approved sample ranges. Include invalid, fractional and extreme areas. Confirm that only a verified insert produces a receipt.
- [ ] Review dependency issues, browser console output, page titles, image sizes and local build performance. Keep measurements with their test conditions.

## Before accepting enquiries · Phase 4 and integration review

- [ ] Agree who receives enquiries, who may read them, storage location, retention, deletion and customer communication policy. Approve the privacy text and monitored contact.
- [ ] Approve the isolated test environment, field rules, service and property choices, abuse controls and [submission contract](API_SPECIFICATION.md).
- [x] Implement server validation, database permissions and storage using the [data model](DATA_MODEL.md). Keep privileged credentials server-only.
- [ ] Use synthetic records to verify one permitted insert, blocked direct access, invalid requests, rate limits, timeouts and storage failures. Confirm a receipt appears only after verified storage.
- [x] Verify both forms against the hosted database with synthetic details. See the [Phase 6B report](PRODUCTION_READINESS.md).

## Package and publication · separate owner approvals

- [ ] Deliver agreed source, lockfile, documentation, approved assets, notices and any required attribution. Exclude local caches, build outputs, dependency directories, secrets, private notes, personal data and other clients’ material.
- [ ] Confirm who owns source access, domain, hosting, maintenance and rollback. Transfer credentials through an approved private channel separately.
- [ ] Agree what may be shown publicly in a portfolio. Secure explicit approval for repository publication and deployment separately.
- [ ] Before an approved release, set the verified public origin, rebuild and review canonical URLs, Open Graph images, sitemap and robots rules.
- [ ] After an authorized release, verify the public journeys, capture actual results, agree support responsibilities and obtain owner acceptance.

## Acceptance record

| Review | Owner | Revision and date | Evidence or unresolved issue |
|---|---|---|---|
| Content and assets | Pending | — | — |
| Local technical review | Pending | — | — |
| Enquiry integration | Tested | Phase 6B | Hosted writes and cleanup verified. Review release settings before accepting customer data. |
| Publication and transfer | Pending | Portfolio sprint | Public source approved. Confirm image display permissions before the portfolio upload. Commercial transfer requires its own approval. |
