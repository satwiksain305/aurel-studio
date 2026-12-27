# Asset manifest

The 19 AI-generated demonstration visuals and one mobile crop in [public/images](../public/images/) share the same rights review. The approved reference guided their art direction. No client originals, stock licences or evidence of redistribution rights were supplied. Keep the concepts labelled and confirm rights before commercial use or packaging.

The owner confirmed display permission for the public portfolio website. The 20 hosted files matched their local originals. Redistribution and commercial delivery require separate clearance. The public source omits these files and the screenshot set.

Current dimensions are measured source pixels. The replacement sizes below are suggested starting points for new originals. Screens can display a different crop depending on the breakpoint.

## Phase 2 · homepage and shared images

| File | Subject and use | Current | Suggested original | Priority |
|---|---|---|---|---|
| hero.webp | Sunlit linen sofa and garden, Home and residential interiors | 1922×818 | 1920×818 | Low |
| hero-mobile.webp | Home hero crop for narrow displays, derived from hero.webp | 900×818 | 900×818 | Low |
| living-room.webp | Neutral seating, renovation and Window Seat | 520×321 | 1440×900 | Medium |
| kitchen.webp | Olive cabinetry, kitchen guide | 520×321 | 1440×900 | Medium |
| bedroom.webp | Pendant lighting, bedroom guide and Window Seat | 520×321 | 1440×900 | Medium |
| dining-room.webp | Round table, dining guide and Quiet Residence | 520×321 | 1440×900 | Medium |
| home-office.webp | Walnut desk, office guide | 520×321 | 1440×900 | Medium |
| quiet.webp | Curved seating, Quiet Residence | 520×321 | 1440×900 | High |
| earth.webp | Terracotta kitchen, Earth & Light | 520×321 | 1440×900 | High |
| urban.webp | Glazed office partitions, Urban Harmony | 520×321 | 1440×900 | High |
| estimate.webp | Breakfast table, both calculators and dining guide | 960×640 | 960×640 | Low |
| consultation.webp | Lounge with palm, Home and Contact backgrounds | 520×321 | 2400×800 | High |

## Phase 3 · concept and supporting images

The eight additions were exported from two generated contact sheets.

| File | Subject and use | Current | Suggested original | Priority |
|---|---|---|---|---|
| sage-bedroom.webp | Sage headboard, bedroom guide and Quiet Residence | 762×506 | 1800×1200 | High |
| copper.webp | Copper pans, kitchens and Earth & Light | 762×506 | 1800×1200 | High |
| study.webp | Window desk, Window Seat and home office | 762×506 | 1800×1200 | High |
| banquette.webp | Upholstered nook, dining guide and Earth & Light | 762×506 | 1800×1200 | High |
| workstations.webp | Desks, commercial interiors and Urban Harmony | 762×506 | 1800×1200 | High |
| meeting.webp | Oval table, Urban Harmony | 762×506 | 1800×1200 | High |
| reception.webp | Reception lounge, Urban Harmony | 762×506 | 1800×1200 | High |
| samples.webp | Material board, About and turnkey service | 762×506 | 1500×1000 | Medium |

## Replacement workflow

The browser mark is separate from the 19 photographs. Keep [the SVG icon](../src/app/icon.svg) and its [48px ICO fallback](../public/favicon.ico) in sync when rebranding.

1. Start with the wide consultation background and the three 520×321 project covers. Source sharper originals for the gallery and zoom view. Enlarging an existing crop cannot recover missing detail.
2. Favour natural light, realistic proportions, warm wood and neutral fabrics. Frame the hero so the headline remains legible on the left. Check the mobile crop and both consultation layouts separately.
3. Keep original masters and private metadata outside `public/`. Export optimized WebP copies and review the actual file sizes. Use the same key or update all referring records as described in the [customization guide](CLIENT_CUSTOMIZATION.md).
4. Match [captions](../src/data/photos.ts) and any inline alt text to each new photograph. Use empty alt text for decorative backgrounds. Inspect the image at card, detail and zoom sizes. Check the failed-image message as a separate case.

## Fonts, mark and icons

- Cormorant Garamond and Manrope are local Latin variable fonts sourced through Fontsource. Keep the bundled SIL Open Font License 1.1 notices for [Cormorant Garamond](../src/app/fonts/cormorant-garamond-LICENSE.txt) and [Manrope](../src/app/fonts/manrope-LICENSE.txt). Confirm glyph coverage when localizing.
- The arch and text wordmark are assembled in [Frame.tsx](../src/components/layout/Frame.tsx) with CSS. The [tab icon](../src/app/icon.svg) is separate. Obtain the receiving studio’s branding approval.
- Interface icons come from `lucide-react`. Include applicable third-party notices with any distributed package.

## Rights record for each replacement

Keep the evidence in the authorized client records. Record a reference here only when it is safe to share.

| Filename | Creator or provider | Evidence reference | Permitted uses and limits | Attribution | Redistribution permission | Reviewer and date |
|---|---|---|---|---|---|---|
| Pending client supply | — | — | — | — | Unverified | — |

Confirm website display, portfolio display and redistribution in a client starter separately. Exclude assets without permission for the intended use.
