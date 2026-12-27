# Phase 4 database specification

The [migration](../supabase/migrations/20261227095515_enquiries.sql) creates private.enquiries and private.enquiry_limits. Keep private outside exposed API schemas. All enquiry columns are required unless marked optional. The [API](API_SPECIFICATION.md) normalizes strings and checks configured choices. When changing service or property keys, add a new migration to update the matching database constraints.

| Column | Type | Constraint or default |
|---|---|---|
| id | uuid | Primary key, generated with gen_random_uuid() |
| full_name | varchar(100) | 1–100 characters, allow international names |
| email | varchar(254) | 3–254, valid email at API |
| phone | varchar(16) | Normalized plus sign followed by 8–15 digits, first digit nonzero |
| project_type | varchar(64) | Configured service slug, lowercase letters, digits and internal hyphens |
| property_type | varchar(32) | Optional residential or commercial |
| estimated_budget | bigint | Optional whole INR 1–1,000,000,000 supplied by visitor |
| message | varchar(2000) | Optional plain text |
| source_page | varchar(200) | Optional known internal pathname, omit query and fragment |
| status | varchar(16) | Check new, contacted, qualified or closed. Default new |
| created_at | timestamptz | Database now() |
| updated_at | timestamptz | Database now(), refresh on every update via trigger |

Use a composite index on (status, created_at DESC) for newest leads in each queue. The primary key handles individual lookup. Allow repeat enquiries from the same address. Keep lifecycle changes with authorized operators only.

## Access model

The service_role can execute public.aurel_submit_enquiry. Its aurel_writer owner has no login or direct enquiry reads. It has column-level INSERT and the permissions needed to lock and update the separate digest table. The function raises PT409 for duplicates and PT429 for a full window. A failed insert rolls back the counter update. Both tables use RLS. Keep secret keys server-only. Run [the read-only grant report](../supabase/tests/permissions.sql) after any permission change.

Enable RLS and revoke table and schema access from PUBLIC, anon and authenticated. Give visitors no policies or direct insert, read, update or delete permissions. Use a dedicated non-login, non-owner function owner with schema usage, insert on permitted fields and an insert-only RLS policy. Server-controlled fields use defaults.

Expose one narrow security-definer function with a fixed empty search path, fully qualified objects, typed parameters and static SQL. Revoke default PUBLIC and browser execute grants in the migration transaction. Grant execute only to the backend role. Return a boolean after exactly one insert without selecting the row. Roll back on failure. Keep the privileged Supabase secret server-only. Its broad privileges make isolation essential even with RLS.

Review retention, deletion, authorized staff access and privacy wording before collecting leads. Verify grants and denial cases in an approved test environment before live use. See [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) and [function privileges](https://supabase.com/docs/guides/database/functions).
