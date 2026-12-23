-- Shareable access links (Hagai, 22 Dec 2026). A potential investor opens a link, gives first name, surname
-- and email, confirms the email with a one-time link, and gets the LP site for a set number of days
-- (14 by default). When it ends they can ask for an extension, which an admin approves or declines.
-- Registrants are ordinary rows in `profiles`, so row-level security already ends their access on time.

create table public.access_links (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  code text not null unique check (length(code) >= 20),
  max_registrations int not null default 100 check (max_registrations between 1 and 1000),
  access_days int not null default 14 check (access_days between 1 and 365),
  expires_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.access_links enable row level security;
create policy "access links: admin reads" on public.access_links
  for select to authenticated using ((select private.is_admin()));
create policy "access links: admin inserts" on public.access_links
  for insert to authenticated with check ((select private.is_admin()));
create policy "access links: admin updates" on public.access_links
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "access links: admin deletes" on public.access_links
  for delete to authenticated using ((select private.is_admin()));

alter table public.profiles
  add column access_link_id uuid references public.access_links (id) on delete set null,
  add column access_days int check (access_days between 1 and 365);
create index profiles_access_link_idx on public.profiles (access_link_id);

-- The clock starts the first time a link registrant becomes active (email confirmed). Only from
-- 'invited', so an admin's later "no expiry" or a restore after suspension never restarts it.
create or replace function private.start_access_window()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.access_link_id is not null and new.status = 'active' and old.status = 'invited'
     and new.access_expires_at is null then
    new.access_expires_at := now() + make_interval(days => coalesce(new.access_days, 14));
  end if;
  return new;
end;
$$;
create trigger profiles_start_access_window
  before update on public.profiles
  for each row execute function private.start_access_window();

create table public.extension_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  requested_at timestamptz not null default now(),
  decided_at timestamptz,
  decision text check (decision in ('approved', 'declined')),
  days int
);
-- One open request per person.
create unique index extension_requests_open_idx on public.extension_requests (user_id) where decided_at is null;
create index extension_requests_user_idx on public.extension_requests (user_id);
alter table public.extension_requests enable row level security;
create policy "extension requests: read own or admin" on public.extension_requests
  for select to authenticated using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy "extension requests: admin inserts" on public.extension_requests
  for insert to authenticated with check ((select private.is_admin()));
create policy "extension requests: admin updates" on public.extension_requests
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "extension requests: admin deletes" on public.extension_requests
  for delete to authenticated using ((select private.is_admin()));
