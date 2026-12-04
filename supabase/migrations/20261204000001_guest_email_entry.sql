-- Guest access by email only (Hagai's choice, 4 Dec 2026): a guest types their email on the sign-in page
-- and, if it is on the guest list (not revoked, not expired), sees the fund materials. No emailed code.
-- Replaces the per-person token links of 20261204000000.

drop function if exists public.guest_link_check(text, boolean);
alter table public.guest_links alter column token_hash drop not null;
update public.guest_links set token_hash = null;
update public.guest_links set email = lower(trim(email));
create unique index guest_links_live_email_idx on public.guest_links (email) where revoked_at is null;
alter table public.guest_links add constraint guest_links_email_check check (email ~ '^[^\s@A-Z]+@[^\s@A-Z]+\.[^\s@A-Z]+$');

-- Given an email, say whether it is a live guest and whose it is. `p_open` records an entry.
create or replace function public.guest_email_check(p_email text, p_open boolean default false)
returns table (name text, email text, expires_at timestamptz)
language plpgsql security definer set search_path = '' as $$
declare e text := lower(trim(coalesce(p_email, '')));
begin
  if e = '' or length(e) > 320 then return; end if;
  if p_open then
    update public.guest_links g set last_used_at = now(), opens = g.opens + 1
    where g.email = e and g.revoked_at is null and g.expires_at > now();
  end if;
  return query
    select g.name, g.email, g.expires_at from public.guest_links g
    where g.email = e and g.revoked_at is null and g.expires_at > now();
end;
$$;
revoke all on function public.guest_email_check(text, boolean) from public;
grant execute on function public.guest_email_check(text, boolean) to anon, authenticated;
