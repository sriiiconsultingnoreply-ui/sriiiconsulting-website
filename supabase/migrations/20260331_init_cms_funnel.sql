-- SRIII Consulting: CMS + Funnel + Metrics schema
-- Run with Supabase SQL editor or migrations CLI.

create extension if not exists "pgcrypto";

create table if not exists public.knowledge_resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null default 'resource',
  author text not null default 'SriiiConsulting',
  description text not null default '',
  cta_label text not null default 'Learn more',
  href text not null,
  image_url text not null default '',
  filter text not null default 'resource',
  is_external boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.impacts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null default 'event',
  date_label text not null default '',
  time_label text not null default '',
  location text not null default '',
  price_label text not null default 'Free',
  is_free boolean not null default true,
  description text not null default '',
  spots_label text not null default '',
  image_url text not null default '',
  register_url text not null default '',
  published boolean not null default true,
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.funnel_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  page text not null default '',
  session_id text not null default '',
  referrer text not null default '',
  user_agent text not null default '',
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.page_metrics (
  id uuid primary key default gen_random_uuid(),
  page text not null,
  session_id text not null default '',
  event_name text not null,
  value_seconds int null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_audit_log (
  id uuid primary key default gen_random_uuid(),
  actor text not null default 'admin',
  entity text not null,
  entity_id text not null,
  action text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_knowledge_resources_published_sort
  on public.knowledge_resources (published, sort_order asc, created_at desc);
create index if not exists idx_impacts_published_sort
  on public.impacts (published, featured desc, sort_order asc, created_at desc);
create index if not exists idx_funnel_events_created_at
  on public.funnel_events (created_at desc);
create index if not exists idx_funnel_events_page
  on public.funnel_events (page);
create index if not exists idx_page_metrics_created_at
  on public.page_metrics (created_at desc);

-- Keep updated_at fresh on updates
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_knowledge_resources_touch on public.knowledge_resources;
create trigger trg_knowledge_resources_touch
before update on public.knowledge_resources
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_impacts_touch on public.impacts;
create trigger trg_impacts_touch
before update on public.impacts
for each row execute procedure public.touch_updated_at();

-- Optional RLS hardening: allow public read, block writes (writes happen via server key/API)
alter table public.knowledge_resources enable row level security;
alter table public.impacts enable row level security;
alter table public.funnel_events enable row level security;
alter table public.page_metrics enable row level security;
alter table public.admin_audit_log enable row level security;

drop policy if exists "public read knowledge resources" on public.knowledge_resources;
create policy "public read knowledge resources"
on public.knowledge_resources for select
using (published = true);

drop policy if exists "public read impacts" on public.impacts;
create policy "public read impacts"
on public.impacts for select
using (published = true);

-- No public write policies for admin/event tables.
