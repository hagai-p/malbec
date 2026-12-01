-- Investor portal: same tidy as 20261201000001_policy_tidy (performance advisor, 1 Dec 2026).
-- Split the admin `for all` policies so they no longer overlap the read policies. Access is unchanged.

drop policy "holdings: admin writes" on public.holdings;
create policy "holdings: admin inserts" on public.holdings
  for insert to authenticated with check ((select private.is_admin()));
create policy "holdings: admin updates" on public.holdings
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "holdings: admin deletes" on public.holdings
  for delete to authenticated using ((select private.is_admin()));

drop policy "investor documents: admin writes" on public.investor_documents;
create policy "investor documents: admin inserts" on public.investor_documents
  for insert to authenticated with check ((select private.is_admin()));
create policy "investor documents: admin updates" on public.investor_documents
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "investor documents: admin deletes" on public.investor_documents
  for delete to authenticated using ((select private.is_admin()));
