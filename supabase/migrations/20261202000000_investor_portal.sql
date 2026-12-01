-- Malbec Ventures: investor portal (active investors only).
-- Prospects see the fund materials; people the admin marks as investors (portal_access) also get
-- a private portal with their own holdings per vehicle and their own documents.
-- Every row here belongs to one investor; nobody but that investor and admins can read it.
-- Writes happen only through admins (row-level security) or server code after requireAdmin().

alter table public.profiles add column if not exists portal_access boolean not null default false;

create or replace function private.is_portal_investor()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
      and p.status = 'active'
      and p.portal_access
      and (p.access_expires_at is null or p.access_expires_at > now())
  );
$$;
revoke all on function private.is_portal_investor() from public;
grant execute on function private.is_portal_investor() to authenticated;

-- ---------------------------------------------------------------- holdings
-- One row per investor per vehicle: the current position, as of a date.
create table public.holdings (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  vehicle text not null check (vehicle in ('poc', 'malbec-1')),
  commitment numeric(14, 2) not null default 0 check (commitment >= 0),
  called numeric(14, 2) not null default 0 check (called >= 0),
  paid numeric(14, 2) not null default 0 check (paid >= 0),
  distributed numeric(14, 2) not null default 0 check (distributed >= 0),
  nav numeric(14, 2) not null default 0 check (nav >= 0),
  as_of date not null default current_date,
  note text not null default '',
  updated_at timestamptz not null default now(),
  unique (user_id, vehicle)
);
alter table public.holdings enable row level security;
create policy "holdings: own investor or admin reads" on public.holdings
  for select to authenticated
  using ((user_id = (select auth.uid()) and (select private.is_portal_investor())) or (select private.is_admin()));
create policy "holdings: admin writes" on public.holdings
  for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

-- ------------------------------------------------------ investor documents
-- Personal documents: statements, capital-call and distribution notices, subscription, tax.
create table public.investor_documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  category text not null check (category in ('Statement', 'Capital call', 'Distribution', 'Subscription', 'Tax', 'Other')),
  vehicle text check (vehicle in ('poc', 'malbec-1')),
  document_date date not null default current_date,
  storage_path text not null unique,
  created_at timestamptz not null default now()
);
create index investor_documents_user_id_idx on public.investor_documents (user_id, document_date desc);
alter table public.investor_documents enable row level security;
create policy "investor documents: own investor or admin reads" on public.investor_documents
  for select to authenticated
  using ((user_id = (select auth.uid()) and (select private.is_portal_investor())) or (select private.is_admin()));
create policy "investor documents: admin writes" on public.investor_documents
  for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

-- ------------------------------------------------------------------ storage
-- Private bucket. Investors never read storage directly: the app streams a file only after
-- checking, with the investor's own session, that the document row is theirs.
insert into storage.buckets (id, name, public) values ('investor-docs', 'investor-docs', false)
  on conflict (id) do nothing;
create policy "investor-docs: admin manages" on storage.objects
  for all to authenticated
  using (bucket_id = 'investor-docs' and (select private.is_admin()))
  with check (bucket_id = 'investor-docs' and (select private.is_admin()));
