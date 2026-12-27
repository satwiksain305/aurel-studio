-- Read-only checks. Expected: RLS true, all four table privileges false,
-- RPC false for visitors and true for service_role.
select r.rolname, c.relrowsecurity as rls,
  has_table_privilege(r.oid,c.oid,'SELECT') as can_read,
  has_table_privilege(r.oid,c.oid,'INSERT') as can_insert,
  has_table_privilege(r.oid,c.oid,'UPDATE') as can_update,
  has_table_privilege(r.oid,c.oid,'DELETE') as can_delete,
  has_function_privilege(r.oid,
    'public.aurel_submit_enquiry(text,text,text,text,text,text,text,bigint,text,text)'::regprocedure,
    'EXECUTE') as can_submit
from pg_roles r cross join pg_class c
where r.rolname in ('anon','authenticated','service_role')
  and c.oid='private.enquiries'::regclass;
