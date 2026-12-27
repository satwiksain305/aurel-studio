# Product requirements · Version 1

Homeowners, apartment owners, new buyers and renovating families should imagine daily life in a space and discover preferred styles. Commercial owners need to assess service fit. Use familiar room names, readable labels and obvious next steps for first-time visitors.

The primary outcome is a stored consultation request with contact details and project intent. Build confidence through concept projects, clear scope, process and indicative cost. Booking means requesting follow-up. The secondary goal is a reusable full-stack portfolio product that another studio can customize through configuration.

## Essential acceptance criteria

- Complete the [page inventory and five journeys](SITEMAP.md) across screen sizes using keyboard or touch. Follow the [design direction](DESIGN_SYSTEM.md).
- Visitors can filter work, inspect imagery, compare services and estimate before sharing contact details.
- Both forms use the [submission contract](API_SPECIFICATION.md), show privacy information, mark optional fields, prevent repeated clicks while pending, focus errors and retain entries on failure. WhatsApp is a separate contact option.
- Meet the [quality checks](TESTING_STRATEGY.md). Accounts, payments, admin dashboards and CMS are deferred options requiring future approval.

## Estimator proposal

Use a pure function in src/lib/ for both entry points. Pass property type, package, area and a configurable rate table. These invented ranges in INR per ft² are development examples only.

| Type | Essential | Premium | Luxury |
|---|---|---|---|
| Residential | 900–1,200 | 1,300–1,800 | 2,000–3,000 |
| Commercial | 1,000–1,400 | 1,600–2,200 | 2,500–3,500 |

Require a listed pair and decimal area of 1–100,000 ft² with up to two decimal places. Reject blank, negative, exponential or non-finite inputs, missing rates, unsafe products and nonpositive or reversed whole-rupee rates. Clear stale results on edit.

Convert area to integer hundredths, multiply by each rate and divide by 100. Round minimum down and maximum up to whole rupees. Format in en-IN. Residential Premium at 1,000 ft² gives ₹13,00,000–₹18,00,000. Show “Illustrative estimate only. A final quotation depends on scope and materials.” Keep the visitor’s optional budget separate.
