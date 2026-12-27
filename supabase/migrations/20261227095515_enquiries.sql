-- Apply once to a dedicated project as postgres. A naming collision stops the transaction.
begin;
create schema if not exists private;
create role aurel_writer nologin noinherit nosuperuser nobypassrls;
grant aurel_writer to postgres;
grant usage on schema private to aurel_writer;

create table private.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name varchar(100) not null check (btrim(full_name) <> '' and full_name !~ '[[:cntrl:]]'),
  email varchar(254) not null check (email = lower(email) and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'),
  phone varchar(16) not null check (phone ~ '^[+][1-9][0-9]{7,14}$'),
  project_type varchar(64) not null check (project_type in
    ('residential-interiors','commercial-spaces','renovation','modular-kitchens','turnkey-interiors')),
  property_type varchar(32) check (property_type in ('residential','commercial')),
  estimated_budget bigint check (estimated_budget between 1 and 1000000000),
  message varchar(2000) check (btrim(message) <> ''),
  source_page varchar(200) check (source_page in ('/', '/contact')),
  status varchar(16) not null default 'new' check (status in ('new','contacted','qualified','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index enquiries_queue on private.enquiries (status, created_at desc);

create function private.aurel_touch() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := clock_timestamp();
  return new;
end;
$$;
revoke all on function private.aurel_touch() from public, anon, authenticated, service_role;
create trigger enquiries_touch before update on private.enquiries
for each row execute function private.aurel_touch();

-- One row per keyed visitor digest. Only this small table permits writer reads.
create table private.enquiry_limits (
  client_hash text primary key check (client_hash ~ '^[a-f0-9]{64}$'),
  expires_at timestamptz not null,
  fingerprints text[] not null default '{}' check (cardinality(fingerprints) <= 5)
);
create index enquiry_expiry on private.enquiry_limits (expires_at);
alter table private.enquiries enable row level security;
alter table private.enquiry_limits enable row level security;
revoke all on private.enquiries, private.enquiry_limits from public, anon, authenticated, service_role;
grant insert (full_name,email,phone,project_type,property_type,estimated_budget,message,source_page)
  on private.enquiries to aurel_writer;
create policy aurel_insert on private.enquiries for insert to aurel_writer with check (true);
grant select,insert,update,delete on private.enquiry_limits to aurel_writer;
create policy aurel_counters on private.enquiry_limits for all to aurel_writer using (true) with check (true);

create function public.aurel_submit_enquiry(
  p_client text, p_fingerprint text, p_full_name text, p_email text, p_phone text,
  p_project_type text, p_property_type text, p_estimated_budget bigint,
  p_message text, p_source_page text
) returns boolean language plpgsql security definer set search_path = '' as $$
declare
  seen text[];
  inserted integer;
begin
  if p_fingerprint is null or p_fingerprint !~ '^[a-f0-9]{64}$' then
    raise exception 'invalid fingerprint';
  end if;
  -- Acquire the client row lock before testing the budget, even on simultaneous first requests.
  insert into private.enquiry_limits as l (client_hash, expires_at)
    values (p_client, now() + interval '10 minutes')
    on conflict (client_hash) do update set
      expires_at = case when l.expires_at <= now() then excluded.expires_at else l.expires_at end,
      fingerprints = case when l.expires_at <= now() then '{}'::text[] else l.fingerprints end
    returning fingerprints into seen;
  if cardinality(seen) >= 5 then
    raise sqlstate 'PT429' using message = 'rate_limited';
  end if;
  if p_fingerprint = any(seen) then
    raise sqlstate 'PT409' using message = 'duplicate';
  end if;
  update private.enquiry_limits set fingerprints = array_append(seen, p_fingerprint)
    where client_hash = p_client;
  delete from private.enquiry_limits where client_hash in (
    select client_hash from private.enquiry_limits where expires_at <= now()
    order by expires_at limit 100 for update skip locked
  );
  insert into private.enquiries (full_name,email,phone,project_type,property_type,estimated_budget,message,source_page)
    values (p_full_name,p_email,p_phone,p_project_type,p_property_type,p_estimated_budget,p_message,p_source_page);
  get diagnostics inserted = row_count;
  if inserted <> 1 then raise exception 'insert failed'; end if;
  return true;
end;
$$;

grant create on schema public to aurel_writer;
alter function public.aurel_submit_enquiry(text,text,text,text,text,text,text,bigint,text,text) owner to aurel_writer;
revoke create on schema public from aurel_writer;
revoke all on function public.aurel_submit_enquiry(text,text,text,text,text,text,text,bigint,text,text)
  from public, anon, authenticated;
grant execute on function public.aurel_submit_enquiry(text,text,text,text,text,text,text,bigint,text,text)
  to service_role;
revoke aurel_writer from postgres;
notify pgrst, 'reload schema';
commit;
