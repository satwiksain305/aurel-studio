# POST /api/enquiries

The [Route Handler](../src/app/api/enquiries/route.ts) accepts same-origin JSON from the homepage and contact form. [Shared Zod schemas](../src/lib/enquiry.ts) enforce [field limits](DATA_MODEL.md) and reject unknown fields, especially status, IDs and timestamps. Require strings full_name, email, phone and project_type. Optional property_type, message and source_page are strings. Optional estimated_budget is a JSON integer in INR. Omit absent values. Blank optional property and message strings normalize to absence. The optional website honeypot must be empty and is discarded.

```json
{
  "full_name": "Example Visitor",
  "email": "visitor@example.com",
  "phone": "+12025550123",
  "project_type": "renovation",
  "property_type": "residential",
  "estimated_budget": 1200000,
  "source_page": "/contact"
}
```

Trim and validate email, strip phone spaces, parentheses and hyphens and require explicit country code. Show a country-code hint. Allow only configured project and property choices and known page paths. Reject control characters except ordinary message line breaks. Render text escaped. Share the schema with React Hook Form through the Zod resolver and always repeat validation server-side.

```mermaid
sequenceDiagram
 participant V as Visitor
 participant F as Form
 participant H as Route Handler
 participant D as Supabase
 V->>F: Submit
 F->>H: Valid JSON
 H->>H: Check limits, origin, spam, schema and configuration
 alt Rejected or unavailable
 H-->>F: Safe error
 else Accepted for processing
 H->>D: Call insert function with named fields
 alt Committed and true
 D-->>H: Stored
 H-->>F: 201
 F-->>V: Announce receipt
 else Failure or uncertain result
 H-->>F: 500 or 503
 F-->>V: Retain input and explain uncertainty
 end
 end
```

| HTTP | JSON example |
|---|---|
| 201 | {"ok":true,"message":"Enquiry received."} |
| 400 | {"ok":false,"code":"invalid_json"} |
| 403 | {"ok":false,"code":"request_rejected"} |
| 409 | {"ok":false,"code":"duplicate"} |
| 413 / 415 | {"ok":false,"code":"invalid_payload"} |
| 422 | {"ok":false,"code":"validation_failed","fields":{"email":"Enter a valid email."}} |
| 429 | {"ok":false,"code":"rate_limited"} |
| 500 | {"ok":false,"code":"storage_failed"} |
| 503 | {"ok":false,"code":"unavailable"} |

## Processing rules

- Cap actual body at 16 KiB, require application/json and reject foreign origins. Use a visually hidden, non-focusable honeypot outside the business schema. Reject filled traps without fake success.
- Allow five distinct, valid writes per ten-minute window. The window begins with the first insert. The locked PostgreSQL row holds a keyed client digest and up to five keyed payload fingerprints. Repeated normalized details from that client return 409 within the window. A full bucket returns 429 with Retry-After 600. Validation errors and duplicate rollbacks do not consume a slot. Expired rows are pruned in batches of up to 100 during later inserts. No background job is configured.
- Only Vercel uses [x-vercel-forwarded-for](https://vercel.com/docs/headers/request-headers) as the client address. Require one valid IP. All non-Vercel processes share a single local bucket. Verify proxy behavior before release. Shared networks may encounter false positives. Add upstream traffic limits for high volumes of invalid requests or distributed bots. No in-memory counters or external rate service are used.
- Missing server URL, secret, limiter configuration or unavailable database returns 503. Keep secrets in ignored local environment files and approved deployment secrets. Never expose them in public variables, Git or client bundles.
- The [insert function](DATA_MODEL.md) receives explicit parameters. Only a true RPC result yields 201. A non-true result without an RPC error yields 500. Missing configuration or a failed RPC yields 503, except for 409 and 429 above. Responses use no-store. Application code logs no request data. Review provider logging separately.
- The RPC timeout is 8 seconds. Browser requests time out after 12 seconds. The application disables automatic write retries. A 503 or timeout may be ambiguous. Duplicate checks reduce repeated writes and do not guarantee exactly-once delivery across windows or different addresses.
- Disable submission while pending. Clear fields only on 201. Announce validation errors inline. On timeout explain that receipt is uncertain and avoid automatic retries because a commit may already have occurred.
