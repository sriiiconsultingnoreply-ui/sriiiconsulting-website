-- SriiiConsulting automation and delivery audit.
-- Uses existing lead_submissions, crm_contacts, crm_team_tasks, funnel_events
-- and crm_ai_insights as the canonical source of customer and automation data.

create table if not exists public.automation_email_deliveries (
  id uuid primary key default gen_random_uuid(),
  idempotency_key text not null unique,
  email_type text not null default '',
  recipient text not null,
  subject text not null default '',
  status text not null check (status in ('pending','sent','failed','cancelled')),
  attempts integer not null default 0,
  provider_message_id text not null default '',
  failure_reason text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_automation_email_deliveries_status
  on public.automation_email_deliveries (status, created_at desc);
create index if not exists idx_automation_email_deliveries_recipient
  on public.automation_email_deliveries (recipient, created_at desc);

create table if not exists public.automation_runs (
  id uuid primary key default gen_random_uuid(),
  workflow text not null,
  status text not null check (status in ('running','succeeded','failed','pending_approval')),
  source_id text not null default '',
  result jsonb not null default '{}'::jsonb,
  error text not null default '',
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create index if not exists idx_automation_runs_workflow
  on public.automation_runs (workflow, started_at desc);

create table if not exists public.crm_cleaning_actions (
  id uuid primary key default gen_random_uuid(),
  action text not null check (action in ('quarantine','restore','merge','delete','flag')),
  contact_email text not null,
  reason text not null,
  confidence decimal(3,2) not null default 0,
  source_id text not null default '',
  recoverable boolean not null default true,
  created_at timestamptz not null default now(),
  restored_at timestamptz
);

create index if not exists idx_crm_cleaning_actions_email
  on public.crm_cleaning_actions (contact_email, created_at desc);

alter table public.automation_email_deliveries enable row level security;
alter table public.automation_runs enable row level security;
alter table public.crm_cleaning_actions enable row level security;
