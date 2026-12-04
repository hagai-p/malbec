-- Guest activity (Hagai's request, 4 Dec 2026): record each guest's entries, the pages they view and
-- their sign-outs, for the admin. Guests are told on every page that their visits are recorded.
-- Also: LP sign-outs in activity_log.

create table public.guest_events (
  id bigint generated always as identity primary key,
  guest_id uuid not null references public.guest_links (id) on delete cascade,
  kind text not null check (kind in ('enter', 'page_view', 'sign_out')),
  target text not null default '' check (length(target) <= 200),
  created_at timestamptz not null default now()
);
create index guest_events_guest_idx on public.guest_events (guest_id, created_at desc);
alter table public.guest_events enable row level security;
create policy "guest events: admin reads" on public.guest_events
  for select to authenticated using ((select private.is_admin()));
-- Written only through the functions below, which check that the guest is live.

-- Entry check (unchanged answer); an entry is now also logged as an event.
create or replace function public.guest_email_check(p_email text, p_open boolean default false)
returns table (name text, email text, expires_at timestamptz)
language plpgsql security definer set search_path = '' as $$
declare e text := lower(trim(coalesce(p_email, ''))); gid uuid;
begin
  if e = '' or length(e) > 320 then return; end if;
  if p_open then
    update public.guest_links g set last_used_at = now(), opens = g.opens + 1
    where g.email = e and g.revoked_at is null and g.expires_at > now()
    returning g.id into gid;
    if gid is not null then insert into public.guest_events (guest_id, kind) values (gid, 'enter'); end if;
  end if;
  return query
    select g.name, g.email, g.expires_at from public.guest_links g
    where g.email = e and g.revoked_at is null and g.expires_at > now();
end;
$$;

-- A page view or sign-out by a live guest. Anything else is ignored.
create or replace function public.guest_track(p_email text, p_kind text, p_target text default '')
returns void
language plpgsql security definer set search_path = '' as $$
declare e text := lower(trim(coalesce(p_email, ''))); gid uuid;
begin
  if p_kind not in ('page_view', 'sign_out') or e = '' or length(e) > 320 then return; end if;
  select g.id into gid from public.guest_links g
  where g.email = e and g.revoked_at is null and g.expires_at > now();
  if gid is null then return; end if;
  insert into public.guest_events (guest_id, kind, target) values (gid, p_kind, left(coalesce(p_target, ''), 200));
  update public.guest_links set last_used_at = now() where id = gid;
end;
$$;
revoke all on function public.guest_track(text, text, text) from public;
grant execute on function public.guest_track(text, text, text) to anon, authenticated;

-- LP sign-outs.
alter table public.activity_log drop constraint activity_log_kind_check;
alter table public.activity_log add constraint activity_log_kind_check
  check (kind in ('login', 'logout', 'page_view', 'document_view', 'attestation', 'interest'));
