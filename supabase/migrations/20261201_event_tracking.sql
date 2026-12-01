-- Idempotent tracking support for public website CTA and resource events.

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

create index if not exists idx_funnel_events_created_at
  on public.funnel_events (created_at desc);
create index if not exists idx_funnel_events_page
  on public.funnel_events (page);
create index if not exists idx_funnel_events_payload_event_id
  on public.funnel_events ((payload->>'event_id'));

alter table public.funnel_events enable row level security;
