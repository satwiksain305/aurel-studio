# Aurel Studio · Supabase setup

## Dedicated hosted project

1. Open the [Supabase dashboard](https://supabase.com/dashboard) and choose a dedicated, empty Aurel Studio project. To create one, choose New project, your organization and a suitable region, save the generated database password privately and review costs before confirming. Do not reuse another application's database.
2. Confirm the project name and reference in the dashboard. Check existing schemas, roles and migration history first. The [migration](../supabase/migrations/20261227095515_enquiries.sql) assumes Supabase roles and an unused aurel_writer role and private.enquiries table. Leave private out of the Data API exposed schemas. The public schema must be available to PostgREST. Aurel Studio already has this migration applied. Skip step 3 for that project.
3. Have the connected Supabase tool apply that migration once to the approved target, or run the complete SQL file in that project's SQL Editor as postgres. Choose only one method. A manual SQL Editor run does not register CLI history. If adopting the CLI later, reconcile history before pushing. Stop on any collision or error and inspect it. Never reset the project.
4. Keep a single ignored .env.local at the workspace root. A blank [.env.example](../.env.example) lists the names. For a fresh copy only, copy the template if .env.local is absent. Never overwrite existing values or paste keys into chat. Restart Next.js after local changes.

| Server setting | Source |
|---|---|
| SUPABASE_URL | Project URL in Connect. Use the HTTPS origin only, ending in .supabase.co. |
| SUPABASE_SECRET_KEY | Dedicated server secret under Settings → API Keys. Never use a publishable key. Do not use a browser prefix. |
| ENQUIRY_RATE_SECRET | Independent random secret shared by every server instance in this environment. Generate at least 32 random bytes with a password manager. Rotation resets the effective buckets. |
| ENQUIRY_ORIGIN | Exact browser origin including scheme and port, without a trailing slash. The template uses http://127.0.0.1:3100. Set separately for each authorized environment. |
| SITE_URL | Optional approved public origin for metadata. Leave unset during local testing. |

Anyone with the privileged Supabase key may be able to bypass normal row restrictions. Restrict dashboard access, never log or commit keys, and rotate any exposed secret. Review [Supabase key handling](https://supabase.com/docs/guides/api/api-keys), [Data API grants](https://supabase.com/docs/guides/api/securing-your-api) and [database function permissions](https://supabase.com/docs/guides/database/functions).

## Verify the hosted integration

The dedicated Aurel Studio project has migration 20261227095515 applied. Phase 6B verified the local application against the hosted gateway. The server received HTTP 200 from the Data API. Both forms received HTTP 201, and a restricted SQL read verified their stored values. Three additional synthetic writes filled a separate test bucket. The sixth distinct attempt returned 429. The cleanup matched the five recorded IDs, test identity and run marker plus the exact test counter. A follow-up count returned zero for both.

Anonymous requests using the publishable key received 406 for each private-schema operation and 401 for the public RPC. The SQL permission report also showed that authenticated users lacked table and RPC access. Keep private outside exposed schemas.

Use synthetic details only. Run the app at the configured origin. Submit once per form with a unique, recorded example.com test address. Inspect the 201 response and verify the row in private.enquiries as an authorized operator by filtering on the exact synthetic address. Confirm source, normalized columns and defaults. Check anonymous and authenticated access using the [permission checks](../supabase/tests/permissions.sql). Independently check the hosted Data API with a publishable key. Verify neither private rows nor the submission function are accessible. Never use real customer data for tests. Clean up only the exact synthetic IDs created by the test. Keep personal information out of reports.

No notification, calendar booking or customer login is configured. Agree staff access, retention and deletion, a monitored contact, abuse thresholds and provider settings before accepting real requests.

## Reproduce the isolated Windows test

The optional harness creates its own PostgreSQL 17 cluster under the Windows temporary directory, with local credentials generated in memory. It starts PostgREST, a loopback path adapter for /rest/v1 and a local Next.js build. The test process overrides Supabase settings with loopback-only values. It does not exercise Supabase's hosted gateway or management plane. Use free loopback ports 3114 and 55158–55160, Node 22, Edge and the project dependencies. From PowerShell in the workspace use the following commands.

```powershell
npm.cmd install --prefix .npm-cache/pg17 --no-save --ignore-scripts @embedded-postgres/windows-x64@17.12.0-beta.19 pg
npm.cmd install --prefix .npm-cache/tools playwright-core
Invoke-WebRequest -Uri 'https://github.com/PostgREST/postgrest/releases/download/v12.2.12/postgrest-v12.2.12-windows-x86-64.zip' -OutFile .npm-cache/postgrest12.zip
Expand-Archive -LiteralPath .npm-cache/postgrest12.zip -DestinationPath .npm-cache/postgrest12
npm.cmd run build
npm.cmd run test:enquiries
```

The optional tools live outside the application lockfile. Reuse an existing tool cache when available. The harness stops its own processes. The generated PostgreSQL directory may remain in the temporary folder. Review the [test source](../tests/verify-enquiries.mjs) for exact cases. Run npm.cmd run test:estimate separately for calculation checks. Node 22.15 may report experimental type stripping and module detection warnings on that test command.
