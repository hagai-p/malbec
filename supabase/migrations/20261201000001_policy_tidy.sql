-- Malbec Ventures: tidy row-level security (performance advisor, 30 Nov 2026)
-- The admin "write" policies were `for all`, so they also applied to SELECT and overlapped with the
-- read policies (two permissive policies evaluated on every read). Split them into insert/update/delete.
-- Access is unchanged: admins still read and write everything; LPs read only what they could before.

-- profiles
drop policy "profiles: admin writes" on public.profiles;
create policy "profiles: admin inserts" on public.profiles
  for insert to authenticated with check ((select private.is_admin()));
create policy "profiles: admin updates" on public.profiles
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "profiles: admin deletes" on public.profiles
  for delete to authenticated using ((select private.is_admin()));

-- documents
drop policy "documents: admin writes" on public.documents;
create policy "documents: admin inserts" on public.documents
  for insert to authenticated with check ((select private.is_admin()));
create policy "documents: admin updates" on public.documents
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "documents: admin deletes" on public.documents
  for delete to authenticated using ((select private.is_admin()));

-- updates
drop policy "updates: admin writes" on public.updates;
create policy "updates: admin inserts" on public.updates
  for insert to authenticated with check ((select private.is_admin()));
create policy "updates: admin updates" on public.updates
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "updates: admin deletes" on public.updates
  for delete to authenticated using ((select private.is_admin()));

-- campaigns
drop policy "campaigns: admin writes" on public.campaigns;
create policy "campaigns: admin inserts" on public.campaigns
  for insert to authenticated with check ((select private.is_admin()));
create policy "campaigns: admin updates" on public.campaigns
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "campaigns: admin deletes" on public.campaigns
  for delete to authenticated using ((select private.is_admin()));

-- index the DD invite → pitch foreign key
create index if not exists dd_invites_pitch_id_idx on public.dd_invites (pitch_id);
