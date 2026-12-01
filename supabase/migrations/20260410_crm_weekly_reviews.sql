-- Weekly operating review (3-person team) + CEO blocker escalation

create table if not exists public.crm_weekly_reviews (
  id text primary key,
  week_key text not null,
  member_id text not null,
  member_label text not null default '',
  payload jsonb not null default '{}'::jsonb,
  blocker_summary text not null default '',
  escalate_to_ceo boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (week_key, member_id)
);

create index if not exists idx_crm_weekly_reviews_week on public.crm_weekly_reviews (week_key desc);
create index if not exists idx_crm_weekly_reviews_escalate on public.crm_weekly_reviews (escalate_to_ceo, updated_at desc);

alter table public.crm_weekly_reviews enable row level security;
