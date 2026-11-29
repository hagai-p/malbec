-- Malbec Ventures: analytics
-- First-party events from both sites, campaign short links, and admin-only summaries.
-- Public-site visitors are anonymous: no cookies, no stored IP addresses. `visitor` is a hash of
-- (daily secret salt, IP, user agent), so the same person cannot be followed from one day to the next.
-- LP-site events carry the investor's user_id, taken from the session on the server, never from the browser.
-- Rows are written by server code with the service role; only admins can read them.

-- ------------------------------------------------------------------ events
create table public.site_events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  site text not null check (site in ('public', 'lp')),
  kind text not null check (kind in ('page_view', 'click', 'conversion', 'scroll', 'time', 'doc', 'campaign_open')),
  path text not null default '' check (char_length(path) <= 300),
  target text not null default '' check (char_length(target) <= 200),
  value integer,
  visitor text not null default '',
  visit text not null default '',
  user_id uuid references public.profiles (id) on delete cascade,
  referrer_host text not null default '',
  utm_source text not null default '',
  utm_medium text not null default '',
  utm_campaign text not null default '',
  country text not null default '',
  device text not null default ''
);
create index site_events_created_at_idx on public.site_events (created_at desc);
create index site_events_site_kind_idx on public.site_events (site, kind, created_at desc);
create index site_events_user_idx on public.site_events (user_id, created_at desc) where user_id is not null;
alter table public.site_events enable row level security;
create policy "events: admin reads" on public.site_events
  for select to authenticated using ((select private.is_admin()));

-- --------------------------------------------------------------- campaigns
-- Short links: www.malbec.ventures/go/<slug> redirects to `destination` with UTM tags added.
create table public.campaigns (
  slug text primary key check (slug ~ '^[a-z0-9][a-z0-9-]{0,47}$'),
  name text not null check (char_length(name) between 1 and 120),
  channel text not null default 'other' check (channel in ('linkedin', 'deck', 'email', 'event', 'other')),
  destination text not null default '/' check (destination ~ '^/($|[^/\\])'),
  utm_source text not null default '',
  utm_medium text not null default '',
  notes text not null default '',
  archived boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.campaigns enable row level security;
create policy "campaigns: admin reads" on public.campaigns
  for select to authenticated using ((select private.is_admin()));
create policy "campaigns: admin writes" on public.campaigns
  for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

-- ------------------------------------------------------- public summary
-- One call returns everything the admin dashboard shows for the public site since `since`.
-- SECURITY INVOKER: row-level security applies, so only admins get rows back.
-- A visitor's source for the day is their first page view that came from outside (campaign, UTM
-- or referrer); conversions that day are credited to it.
create or replace function public.analytics_public(since timestamptz)
returns jsonb language sql stable security invoker set search_path = '' as $$
  with ev as (
    select * from public.site_events where site = 'public' and created_at >= since
  ),
  pv as (select * from ev where kind = 'page_view'),
  firsts as (
    select distinct on (visitor, created_at::date)
      visitor, created_at::date as day,
      coalesce(nullif(utm_campaign, ''), nullif(utm_source, ''), nullif(referrer_host, ''), 'direct') as source,
      nullif(utm_campaign, '') as campaign
    from pv
    order by visitor, created_at::date, (utm_campaign <> '' or utm_source <> '' or referrer_host <> '') desc, created_at
  ),
  conv as (select distinct visitor, created_at::date as day from ev where kind = 'conversion'),
  times as (select visit, path, sum(value) as s from ev where kind = 'time' group by visit, path)
  select jsonb_build_object(
    'totals', (select jsonb_build_object(
      'visitors', count(distinct visitor) filter (where kind = 'page_view'),
      'views', count(*) filter (where kind = 'page_view'),
      'conversions', count(*) filter (where kind = 'conversion'),
      'converters', count(distinct visitor) filter (where kind = 'conversion'),
      'email_clicks', count(*) filter (where kind = 'conversion' and target = 'email_click'),
      'linkedin_clicks', count(*) filter (where kind = 'conversion' and target = 'linkedin_click'),
      'portfolio_viewers', count(distinct visitor) filter (where kind = 'page_view' and path like '/portfolio/%'),
      'contact_viewers', count(distinct visitor) filter (where kind = 'page_view' and path = '/contact')
    ) from ev),
    'weekly', coalesce((select jsonb_agg(w order by w.week) from (
      select date_trunc('week', created_at)::date as week,
        count(distinct visitor) filter (where kind = 'page_view') as visitors,
        count(*) filter (where kind = 'page_view') as views,
        count(*) filter (where kind = 'conversion') as conversions
      from ev group by 1
    ) w), '[]'::jsonb),
    'pages', coalesce((select jsonb_agg(p order by p.views desc) from (
      select pv.path, count(*) as views, count(distinct pv.visitor) as visitors,
        coalesce(round(avg(t.s)), 0)::int as avg_seconds
      from pv left join times t on t.visit = pv.visit and t.path = pv.path
      group by pv.path order by views desc limit 25
    ) p), '[]'::jsonb),
    'sources', coalesce((select jsonb_agg(s order by s.visits desc) from (
      select f.source, count(*) as visits, count(c.visitor) as converted
      from firsts f left join conv c on c.visitor = f.visitor and c.day = f.day
      group by f.source order by visits desc limit 20
    ) s), '[]'::jsonb),
    'countries', coalesce((select jsonb_agg(c order by c.visitors desc) from (
      select coalesce(nullif(country, ''), '??') as country, count(distinct visitor) as visitors
      from pv group by 1 order by visitors desc limit 15
    ) c), '[]'::jsonb),
    'devices', coalesce((select jsonb_agg(d order by d.visitors desc) from (
      select coalesce(nullif(device, ''), 'unknown') as device, count(distinct visitor) as visitors
      from pv group by 1
    ) d), '[]'::jsonb),
    'clicks', coalesce((select jsonb_agg(k order by k.clicks desc) from (
      select target, kind, count(*) as clicks from ev where kind in ('click', 'conversion')
      group by target, kind order by clicks desc limit 20
    ) k), '[]'::jsonb),
    'campaigns', coalesce((select jsonb_agg(x order by x.created_at desc) from (
      select c.slug, c.name, c.channel, c.destination, c.archived, c.created_at,
        (select count(*) from ev where kind = 'campaign_open' and target = c.slug) as opens,
        (select count(*) from firsts f where f.campaign = c.slug) as visits,
        (select count(*) from firsts f join conv v on v.visitor = f.visitor and v.day = f.day where f.campaign = c.slug) as converted
      from public.campaigns c
    ) x), '[]'::jsonb)
  )
  where (select private.is_admin());     -- non-admins get null, not even their own rows
$$;

-- ----------------------------------------------------------- LP summary
-- Per investor: activity in the scoring window (r_*) and before it (o_*), used for the engagement
-- score (weights live in apps/web/src/content/analytics.ts); plus reading time per section and
-- per data-room document since `since`. Admins are excluded throughout.
create or replace function public.analytics_lp(since timestamptz, window_days integer default 30)
returns jsonb language sql stable security invoker set search_path = '' as $$
  with lps as (select id from public.profiles where role = 'lp'),
  ev as (select e.* from public.site_events e join lps on lps.id = e.user_id where e.site = 'lp'),
  act as (select a.* from public.activity_log a join lps on lps.id = a.user_id),
  cut as (select now() - make_interval(days => window_days) as at)
  select jsonb_build_object(
    'people', coalesce((select jsonb_agg(jsonb_build_object(
      'user_id', p.id, 'full_name', p.full_name, 'email', p.email, 'firm', p.firm, 'status', p.status,
      'last_seen_at', p.last_seen_at,
      'r_days', d.r_days, 'o_days', d.o_days,
      'r_minutes', e.r_minutes, 'o_minutes', e.o_minutes,
      'r_email', e.r_email, 'o_email', e.o_email,
      'r_sections', a.r_sections, 'o_sections', a.o_sections,
      'r_docs', a.r_docs, 'o_docs', a.o_docs,
      'sections_all', a.sections_all, 'docs_all', a.docs_all,
      'signed_in', coalesce(a.signed_in, false),
      'interest_at', i.interest_at,
      'last_event', greatest(e.last_event, a.last_act)
    )) from public.profiles p
      cross join cut
      cross join lateral (
        select count(distinct x.created_at::date) filter (where x.created_at >= cut.at) as r_days,
               count(distinct x.created_at::date) filter (where x.created_at < cut.at) as o_days
        from (select created_at from ev where user_id = p.id union all select created_at from act where user_id = p.id) x
      ) d
      cross join lateral (
        select round(coalesce(sum(value) filter (where kind = 'time' and created_at >= cut.at), 0) / 60.0, 1) as r_minutes,
               round(coalesce(sum(value) filter (where kind = 'time' and created_at < cut.at), 0) / 60.0, 1) as o_minutes,
               count(*) filter (where kind = 'conversion' and target = 'email_click' and created_at >= cut.at) as r_email,
               count(*) filter (where kind = 'conversion' and target = 'email_click' and created_at < cut.at) as o_email,
               max(created_at) as last_event
        from ev where user_id = p.id
      ) e
      cross join lateral (
        select count(distinct target) filter (where kind = 'page_view' and created_at >= cut.at) as r_sections,
               count(distinct target) filter (where kind = 'page_view' and created_at < cut.at) as o_sections,
               count(distinct target) filter (where kind = 'document_view' and created_at >= cut.at) as r_docs,
               count(distinct target) filter (where kind = 'document_view' and created_at < cut.at) as o_docs,
               count(distinct target) filter (where kind = 'page_view') as sections_all,
               count(distinct target) filter (where kind = 'document_view') as docs_all,
               bool_or(kind = 'login') as signed_in,
               max(created_at) as last_act
        from act where user_id = p.id
      ) a
      cross join lateral (select max(created_at) as interest_at from public.lp_interest where user_id = p.id) i
      where p.role = 'lp'
    ), '[]'::jsonb),
    'sections', coalesce((select jsonb_agg(s order by s.seconds desc) from (
      select path, count(distinct user_id) as readers, sum(value) as seconds
      from ev where kind = 'time' and created_at >= since and path not like '/lp/data-room/%'
      group by path
    ) s), '[]'::jsonb),
    'documents', coalesce((select jsonb_agg(x order by x.readers desc) from (
      select d.title, count(distinct e.user_id) as readers,
        coalesce(sum(e.value) filter (where e.kind = 'time'), 0) as seconds,
        max(e.value) filter (where e.kind = 'doc') as furthest_page,
        max(case when e.target ~ '^[0-9]{1,5}$' then e.target::int end) filter (where e.kind = 'doc') as pages
      from ev e join public.documents d on e.path = '/lp/data-room/' || d.id::text
      where e.created_at >= since
      group by d.title
    ) x), '[]'::jsonb)
  )
  where (select private.is_admin());     -- non-admins get null, not even their own rows
$$;

revoke all on function public.analytics_public(timestamptz) from public, anon;
revoke all on function public.analytics_lp(timestamptz, integer) from public, anon;
grant execute on function public.analytics_public(timestamptz) to authenticated;
grant execute on function public.analytics_lp(timestamptz, integer) to authenticated;

-- ---------------------------------------------------------------- retention
-- Anonymous public-site events are kept for 13 months. LP events stay with the investor's record
-- (deleted with the profile). If pg_cron is not available, run the delete by hand (docs/runbook.md).
do $outer$
begin
  create extension if not exists pg_cron;
  perform cron.schedule(
    'analytics-retention', '17 3 * * *',
    $job$delete from public.site_events where site = 'public' and created_at < now() - interval '13 months'$job$
  );
exception when others then
  raise notice 'pg_cron not available; schedule the analytics retention delete manually';
end
$outer$;
