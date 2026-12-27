# Aurel Studio · Interior design portfolio and enquiry system

**Self-initiated concept project · Fictional Hyderabad studio · Synthetic enquiries only**

The [public portfolio](https://aurel-studio-liard.vercel.app/) demonstrates validation with sample inputs. The full-stack version was verified separately against hosted Supabase. [Hosted measurements](FRONTEND_AUDIT.md)

## Portfolio description

I built Aurel Studio to help homeowners and commercial clients explore interiors by room, compare services and estimate a budget before requesting a consultation. The Next.js and TypeScript application connects 21 responsive pages to a Supabase enquiry workflow. Visitors can close a gallery, return to their filtered projects and continue from an estimate without re-entering their choices.

## Résumé bullets

- Built 21 responsive pages in Next.js and TypeScript using three reusable templates for projects, services and room guides.
- Implemented a shared INR estimator and a validated enquiry API with PostgreSQL rate limits, duplicate detection and restricted database permissions.
- Verified both forms against hosted Supabase, tested five customer journeys on two browser profiles and ran 42 automated accessibility scans.

## LinkedIn project description

I built Aurel Studio as a self-initiated full-stack project for a fictional interior design practice. My favourite detail is how the site remembers a visitor’s portfolio filter when they go Back. I also connected the consultation forms to Supabase and verified the saved records with synthetic data. The project gave me practical experience with Next.js, TypeScript, accessible galleries and database permissions.

Aurel Studio explores how an interior design practice could help a visitor move from a photograph they like to a conversation about their own space. The fictional Hyderabad studio gives the project a setting. The four interiors are labelled concepts created for this demonstration.

## The design question

A homeowner may know they want a quieter bedroom without knowing which service to ask for. A business owner may already be looking for a commercial interiors team. How can the same site give both people a useful starting point?

## Three decisions to demonstrate

### Begin with a room

Browse by Room uses familiar names. A bedroom guide pairs photographs with practical decisions such as leaving enough space for wardrobe doors. The Quiet Residence places those details in a wider design concept. Visitors can enlarge photographs and return to the same point in the gallery.

### Let visitors change their minds

Our Work keeps the selected filter in the URL. Open Commercial, visit Urban Harmony, then go Back. The visitor can continue browsing the commercial selection. A separate services path explains deliverables and common questions for people who already know what help they want.

### Explain cost before asking for details

Both estimators use the same rate table and calculation. The full estimator carries forward the area, space type and package. It shows an illustrative range and explains which choices influence the final quotation. Contact details remain separate. The form displays a receipt only when the database confirms storage.

## Implementation and trade-offs

- The interface pairs editorial serif headlines with plain-language labels and warm interior imagery. Olive controls distinguish actions from the photographs.
- Three Next.js templates render four projects, five services and five room guides from typed records. A studio can update entries without duplicating page layouts. Content changes require rebuilding the site.
- Local WebP images avoid a dependency on a remote gallery. Some crops are small enough to lose detail during zoom. The [asset manifest](ASSET_MANIFEST.md) prioritizes replacements.

## Visual system and responsive layout

The homepage uses Cormorant Garamond for editorial headings and Manrope for form labels and body text. Ivory surfaces, sage buttons and olive accents keep attention on the interiors. A translucent gradient makes the headline legible without a separate panel. The narrow-screen hero uses a crop centred on the flowers and sofa. Mobile visitors get a compact menu, a scrollable room rail and single-column fields. Desktop visitors see three featured projects side by side. Reduced motion switches off animated transitions.

## Architecture and enquiry workflow

Next.js App Router generates the known detail pages from typed records. React Client Components handle filters, galleries, estimates and forms. Tailwind and shared CSS control layout. GSAP loads for section reveals and Lenis handles desktop homepage wheel scrolling. The app keeps personal fields in a POST body. React Hook Form and Zod validate entries, then the server validates again, checks the origin, rejects filled spam traps and caps the body at 16 KiB.

The server calls a restricted Supabase function. A PostgreSQL transaction locks the visitor’s digest row and permits up to five distinct submissions per ten minutes. It rejects repeated details and inserts the enquiry into a separate private table. Both tables use Row Level Security. A confirmed insert triggers the receipt and reset. A network interruption preserves the form because the server may have committed before the connection failed. [Architecture](ARCHITECTURE.md) · [Data model](DATA_MODEL.md)

## Technical challenges and evidence

The first double-click test exposed overlapping validation. Moving the lock ahead of validation kept one request pending. Keeping inputs enabled until the network request allowed focus to reach the first invalid field. Both forms returned 201 against hosted Supabase. I checked the saved rows, tested duplicates and limits, then removed all five synthetic enquiries and their test counter.

Edge checks covered 21 pages across eight widths, four 404 paths and five journeys. Axe reported zero violations in 42 scans. Deferring form validation reduced initial script transfers from 213 kB to 184 kB. The final six local mobile Lighthouse runs had a median of 80.5. The hero appeared sooner, while main-thread blocking varied and the score stayed below 90. [Measurements](FRONTEND_AUDIT.md)

## Private screenshot inventory

Eight PNG captures are stored locally under .npm-cache/portfolio. The first four are 1440×960 and the others are 390×844. Use the filenames below to match captions. Obtain display rights or replace the imagery before publishing any captures.

| File | Caption |
|---|---|
| 01-home.png | Desktop introduction, studio services and room browsing |
| 02-commercial.png | Commercial filter narrows the portfolio to Urban Harmony |
| 03-service.png | Modular kitchens with the scope of work |
| 04-estimate.png | Illustrative Commercial Luxury range for 1,200 ft² |
| 05-mobile-home.png | Mobile hero crop and compact navigation |
| 06-bedroom.png | Bedroom guide and gallery |
| 07-gallery.png | Urban Harmony lightbox with navigation and zoom |
| 08-contact.png | Mobile consultation form with optional fields |

## Demonstration walkthrough

1. Open Home at desktop width and explain the fictional studio. Switch to a phone width to show the compact menu and room rail.
2. Open Bedroom, choose a related project and enlarge a photograph. Use the arrow keys and Escape to show focus restoration.
3. Select Commercial in Our Work, open Urban Harmony and use Back to restore the filter. Compare its design notes with the Modular kitchens service page.
4. Enter Commercial, Luxury and 1,200 ft² on Home. Open the full estimator and point out the same ₹30,00,000–₹42,00,000 range. Follow the consultation link to see the property selection.
5. Submit an empty form to show focus and errors. Explain the verified 201 response using the test record. Reserve actual submissions for authorized synthetic testing. Close with the mobile performance measurements and release checklist.

## Future improvements

Test with physical phones and screen readers, measure the hosted preview, and replace small gallery images with approved originals. Confirm the studio’s privacy practices and asset permissions before sharing the work. [Release checklist](HANDOVER.md)
