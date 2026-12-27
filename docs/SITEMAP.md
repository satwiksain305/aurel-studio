# Sitemap and journeys

Header order follows Home (/), Our Work (/projects), Services (/services), About (/about) and Contact (/contact). The header action leads to /contact#enquiry. Explore Projects scrolls to /#projects and View All Projects opens /projects.

| Route | Task |
|---|---|
| / | Choose a path through the sequence below |
| /projects | Filter responsive image cards by category, read summaries, reset to All and open details |
| /projects/[slug] | Inspect overview, concept, materials, design characteristics, gallery and accessible lightbox. Explore related work or request consultation |
| /services | Compare residential interiors, commercial interiors, renovation, modular kitchens and turnkey interior solutions |
| /services/[slug] | Check overview, scope, deliverables, process and related concepts. Request consultation |
| /inspiration/[room] | Browse living-room, bedroom, kitchen, dining-room or home-office imagery, design advice and related projects |
| /about | Understand studio philosophy, response to client needs and process. Request consultation |
| /contact | Preview the shared form with optional property and budget fields. Contact information and WhatsApp appear when configured |
| /estimate | Calculate a range and proceed to consultation |
| /privacy | Read the demo privacy template linked from the footer and forms |

Unknown paths and unrecognized identifiers show a custom 404 linking home and work. Slow transitions show accessible loading feedback. Unexpected failures offer retry and Home.

## Homepage order

1. Responsive header provides orientation.
2. Immersive hero introduces the promise and leads to featured work.
3. Service highlights establish fit.
4. Browse by room starts discovery in familiar spaces.
5. Featured projects illustrate complete concepts.
6. Three-step process explains what follows contact.
7. Embedded estimator tests affordability and links to the full tool.
8. FAQ accordion resolves hesitations.
9. Enquiry form validates and submits a request to the server.
10. Footer offers secondary links, contact and privacy.

```mermaid
flowchart LR
 H[Home] --> A[Browse by room] --> I[Room inspiration] --> P[Project details] --> F[Consultation form]
 H --> B[Our Work] --> Filter[Choose filter] --> P
 H --> C[Services] --> S[Service details] --> F
 H --> D[Estimator] --> R[Full estimator] --> F
 Any[Any page] --> E[Contact] --> F
 F --> V[Validate locally] --> API[Submit to the enquiry API]
 API --> Result[Receipt or actionable error]
```

| Journey | Friction and response |
|---|---|
| A · Designs | Avoid specialist terms. Restore browsing focus after closing images |
| B · Portfolio | Preserve the selected filter through Back and Forward |
| C · Services | Clarify overlapping offers with comparable scope descriptions |
| D · Budget | Carry property, package and area into the full estimator |
| E · Contact | Support autofill, inline corrections and explicit submission feedback |

## Generated detail routes

- /projects/ — the-quiet-residence, earth-and-light, urban-harmony, the-window-seat
- /services/ — residential-interiors, commercial-spaces, renovation, modular-kitchens, turnkey-interiors
- /inspiration/ — living-room, kitchen, bedroom, dining-room, home-office
