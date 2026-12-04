-- Malbec Ventures: personal guest links to the fund materials (chosen by Hagai, 4 Dec 2026).
-- For partners and consultants who are not investors: one link per person, with an expiry date,
-- revocable at any time. A guest sees the LP fund materials read-only, with their name on every page;
-- never the portal, the admin, data-room files or any form. Only the SHA-256 of each token is stored.

create table public.guest_links (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null default '',
  token_hash text not null unique check (token_hash ~ '^[0-9a-f]{64}$'),
  expires_at timestamptz not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  last_used_at timestamptz,
  opens int not null default 0
);
alter table public.guest_links enable row level security;
create policy "guest links: admin reads" on public.guest_links
  for select to authenticated using ((select private.is_admin()));
create policy "guest links: admin inserts" on public.guest_links
  for insert to authenticated with check ((select private.is_admin()));
create policy "guest links: admin updates" on public.guest_links
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "guest links: admin deletes" on public.guest_links
  for delete to authenticated using ((select private.is_admin()));

-- The only way in for a visitor without a session: given the hash of a token, say whether it is a
-- live link and whose it is. Reveals nothing without a valid 256-bit token. `p_open` counts an opening.
create or replace function public.guest_link_check(p_hash text, p_open boolean default false)
returns table (name text, email text, expires_at timestamptz)
language plpgsql security definer set search_path = '' as $$
begin
  if p_hash !~ '^[0-9a-f]{64}$' then return; end if;
  if p_open then
    update public.guest_links g set last_used_at = now(), opens = g.opens + 1
    where g.token_hash = p_hash and g.revoked_at is null and g.expires_at > now();
  end if;
  return query
    select g.name, g.email, g.expires_at from public.guest_links g
    where g.token_hash = p_hash and g.revoked_at is null and g.expires_at > now();
end;
$$;
revoke all on function public.guest_link_check(text, boolean) from public;
grant execute on function public.guest_link_check(text, boolean) to anon, authenticated;
