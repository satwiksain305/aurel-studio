# Adapting the template for another studio

Start with a clean working copy approved for reuse. Collect the studio’s approved name, contact channels, brand files, project descriptions, image permissions, service scope and rate ranges. Keep permission records and private client details outside the public site. Use the [local setup](../README.md) to preview each group of changes.

## 1. Replace the business settings

[site.ts](../src/config/site.ts) exports `site`, `navigation` and `rates`. These values can reach visitors’ browsers. Store only public information here.

| Setting | What to enter | Where to check |
|---|---|---|
| `site.name`, `site.subline` | Studio name and short descriptor | Header, footer, About and browser titles |
| `site.tagline`, `site.city` | Footer line and verified location | Footer, homepage title and About. Adjust the surrounding copy for a studio without a public city. |
| `site.headline`, `site.description` | Two short headline strings and a sentence about the studio | Hero at 360px and desktop, homepage metadata |
| `site.email` | Monitored address suitable for public and privacy enquiries | Contact, privacy policy and footer |
| `site.phone` | Public telephone number with international prefix | Contact and footer telephone links |
| `site.whatsapp` | Verified WhatsApp number with country code, 8–15 digits, first digit nonzero | Contact builds a `wa.me` link. Verify the recipient and generic draft text without sending. |
| `site.socials` | Array of entries with `name` and verified HTTPS `url` | Footer link labels and destinations |
| `navigation` | Pairs of label and internal path | Desktop links, mobile menu and footer. Preserve the route when changing only the label. |

Keep unavailable addresses and numbers as `""` and the social list as `[]`. The footer also has a separate estimator link and a list generated from services. Review the [brand and footer](../src/components/layout/Frame.tsx), [Contact](../src/app/contact/page.tsx) and [About](../src/app/about/page.tsx) for wording specific to the demo.

## 2. Apply the brand and voice

- The wordmark uses text and a CSS arch. Edit `Brand` in [Frame.tsx](../src/components/layout/Frame.tsx) and its styles in [home.css](../src/app/home.css) for a different mark. Keep one accessible home-link name. Replace both [icon.svg](../src/app/icon.svg) and the [favicon fallback](../public/favicon.ico) for the browser tab.
- Begin with the root colours in [globals.css](../src/app/globals.css). Check the paper, text, action, hover and focus colours together. Review photo overlays and section styles in [home.css](../src/app/home.css) and [interior.css](../src/app/interior.css). Test with a keyboard and at 200% zoom.
- For new typefaces, put licensed WOFF2 files and their notices in `src/app/fonts/`. Change paths and supported weights in [layout.tsx](../src/app/layout.tsx). Preserve the `--display` and `--body` variables. Check long names and local-language glyphs.
- Edit the highlights, process and shared questions in [home.ts](../src/data/home.ts). The initial layout pairs four highlights and three process steps with icons in [Home.tsx](../src/components/sections/Home.tsx). Adjust the icons and layout together if the counts change.
- Review page introductions, consultation prompts and metadata inside `src/app/`. Search for `Aurel`, `Hyderabad`, `Demo studio`, `fictional`, `concept`, `preview`, `unavailable` and `+91`. Keep concept and preview labels wherever they still apply. Replace the [privacy draft](../src/app/privacy/page.tsx) with reviewed, accurate wording before collecting data.

## 3. Prepare image keys first

Use the [asset manifest](ASSET_MANIFEST.md) for sizes, crop checks and attribution. Save each approved WebP file in `public/images/`. Add a matching key, without its extension, to [photos.ts](../src/data/photos.ts) with an accurate description of the visible space. A key such as `sage-bedroom` resolves to `/images/sage-bedroom.webp`.

TypeScript checks keys in content records. It cannot confirm the matching file exists. Use lowercase filenames with matching case and inspect the loaded image. The homepage hero, calculator and consultation sections also use explicit image paths. Update their inline descriptions where relevant. When replacing hero.webp, regenerate hero-mobile.webp with the same focal point and check the 560px breakpoint.

## 4. Connect rooms, services and projects

A slug is the stable URL name of an entry, such as `modular-kitchens`. Keep slugs unique within each list, lowercase and hyphenated. Changing a title is enough for a wording update. Renaming a slug changes the URL and requires reviewing incoming links and bookmarks.

| Record | How to edit it | What uses it |
|---|---|---|
| [rooms.ts](../src/data/rooms.ts) | Copy a room record. The slug doubles as an image key. Set the title, description, gallery, idea, palette and practical advice. | Home room browser and `/inspiration/[room]`. A room filter appears when a project lists this room. |
| [services.ts](../src/data/services.ts) | Set slug, title, image, description, problem, scope, approach and question/answer pairs. | Services, detail pages, footer, form choices and project relationships. Update the database constraint in a new migration when changing slugs. |
| [projects.ts](../src/data/projects.ts) | Fill in a unique slug, title, Residential or Commercial category, image, summary in `description`, overview, concept, materials, rooms, services, gallery and featured flag. | Our Work, project pages, filters and related work. Optional `spaces` labels describe spaces without a room guide. |

Use existing room and service slugs in the project arrays. Choose distinct gallery keys and include at least one image. Set `featured: true` for the projects to show on Home. Aim for three to match the current desktop row. Check service and room pages for matching work. Project-level suggestions use shared services.

**Example exercise** — Open [projects.ts](../src/data/projects.ts) and trace `earth-and-light` to `kitchen` and `modular-kitchens`. Preview the kitchen guide, the modular kitchen service and the Kitchen filter. Then check that Earth & Light opens from all three. A new kitchen concept can follow the same relationships with its own slug, copy and photos.

The portfolio currently labels all work as concepts in shared cards, headings and project details. For a mixed portfolio, add an explicit status per project and render it consistently in cards, details and metadata. Verify evidence and permissions before describing any work as completed.

## 5. Set indicative rates

In [site.ts](../src/config/site.ts), change the two numbers for each package to the studio’s approved lower and upper whole-rupee rates per square foot. Keep both positive and the lower value at or below the upper value. Keep matching package names under Residential and Commercial.

For the demo Residential Premium pair `[1300, 1800]`, 1,000 ft² gives ₹13,00,000–₹18,00,000. Test an equivalent example with the new rates on Home and `/estimate`. [estimate.ts](../src/lib/estimate.ts) accepts 1–100,000 ft² with up to two decimal places and rounds the lower total down and the upper total up.

- Changing rate amounts only requires editing the table.
- When changing property or package names, check the defaults and option lists in [BudgetEstimator.tsx](../src/components/sections/BudgetEstimator.tsx) and [EstimateFromLink.tsx](../src/components/sections/EstimateFromLink.tsx). Test bookmarked URLs and the optional property choices on Contact.
- Changing currency or units also requires updating the formatter, field labels, validation, illustrative copy and the planned API contract. The optional enquiry budget is a separate customer input.

## 6. Check the client preview

Run the [local checks](../README.md), review the [five journeys](SITEMAP.md) and complete the [handover checklist](HANDOVER.md). A fresh build picks up new generated paths. Compare the old and new titles, social descriptions and alt text.

Leave `SITE_URL` unset during local customization. For an approved release, the setting takes the public HTTPS origin without a path. [metadata.ts](../src/lib/metadata.ts) reads it at build time for canonical and social URLs. It also changes sitemap and crawler behaviour. Confirm the domain before rebuilding. Crawler directives provide no access control.
