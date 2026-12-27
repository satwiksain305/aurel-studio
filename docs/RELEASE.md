# Release and handover

## Readiness and owner actions

| Use | Status | Minimum owner action |
|---|---|---|
| Private development | Local application and dedicated database verified with synthetic requests. | Use the local preview for review. Keep private files in the workspace. |
| Public source | Published on main. The public copy excludes demonstration images and screenshots. | Review the [source repository](https://github.com/satwiksain305/aurel-studio). |
| Public portfolio | Personal demonstration using browser validation. The owner confirmed display permission for the generated visuals and mobile crop. | Keep the fictional studio and illustrative rates labelled. Review the public link after verification. |
| Commercial delivery | Customization guide and migration prepared. | Approve client brand, service content, rates, monitored contacts, privacy text, storage region, access, retention and deletion. Supply redistribution rights for every delivered asset. Arrange a device and screen reader review. |

The owner confirmed website display for 19 concept images and the derived mobile crop. Redistribution and commercial clearance remain separate. Keep screenshots private until cleared. Replace low-resolution project covers with 1440×900 originals, gallery images with 1800×1200 originals and the consultation background with a 2400×800 image. See the [asset inventory](ASSET_MANIFEST.md).

## Personal portfolio on Vercel

The Aurel Studio Hobby project uses Next.js, Node 22, npm ci and npm run build. Portfolio mode is configured for preview and production. The project has no database secrets. The public website requires approved images in the deployment upload. The GitHub source alone renders fallbacks.

1. Use the approved free personal workspace. Confirm the plan and usage limits. The first deployment can receive a public production domain. Check the exact files and asset permissions before uploading. Use the Next.js preset, Node 22, npm ci and npm run build. For a direct upload use only the reviewed Git tree and individually approved image files. Exclude local environment files, caches and test records. [Deployment behavior](https://vercel.com/docs/cli/deploy)
2. Set PORTFOLIO_DEMO to 1 at build and runtime. Omit the Supabase settings, ENQUIRY_ORIGIN and SITE_URL. Both forms validate locally and the server rejects POST with 403. Keep the fictional identity and demo notices visible. The free link should work in a signed-out browser. For a private preview instead, verify Vercel Authentication before sending any files and test anonymous denial on each URL. [Deployment protection](https://vercel.com/docs/deployment-protection)
3. Check the 21 pages, 404s, images, menus, filters, gallery focus, calculator, forms, console and security headers. Confirm both forms make zero POSTs. Verify the direct rejection, crawler block and empty sitemap. Test on a phone and with a screen reader. Record Lighthouse scores, LCP, TBT and CLS for mobile and desktop Home, Urban Harmony and Contact. Compare against the [local measurements](FRONTEND_AUDIT.md).

## Client deployment

Start with the [customization guide](CLIENT_CUSTOMIZATION.md). Use a separate client-owned Supabase project and apply the migration once. Keep the private schema outside the Data API. Configure SUPABASE_URL, SUPABASE_SECRET_KEY, ENQUIRY_RATE_SECRET and ENQUIRY_ORIGIN as server variables. Use the exact HTTPS form origin. Leave PORTFOLIO_DEMO unset for live enquiries. Keep secrets in the host's secure settings. Follow the [setup instructions](SUPABASE_SETUP.md).

Vercel supplies VERCEL. Verify that the trusted forwarded address reaches the API, foreign origins fail, repeated requests return 409 and the sixth distinct write returns 429. Confirm both stored rows under operator access and remove only synthetic records and their test counter. Verify permission denials. Review provider logs and upstream abuse controls. [Request headers](https://vercel.com/docs/headers/request-headers)

After approval for indexing set SITE_URL to the final HTTPS origin and rebuild. Check the 21 sitemap entries, robots rules, canonical URLs and Open Graph images. Test the preferred domain and redirects. Confirm search visibility through the owner's search console.

## Maintenance

The studio owns content accuracy, enquiry follow-up, deletion and rights records. The developer maintains dependency updates, database migrations, backups, credential rotation and browser tests. Agree review dates, support contacts, incident ownership and rollback procedures at handover. Keep the last verified release available and review migration compatibility before restoring an earlier build. [Handover checklist](HANDOVER.md)
