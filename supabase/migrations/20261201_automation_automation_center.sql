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

create table if not exists public.crm_ai_recommendations (
  id uuid primary key default gen_random_uuid(),
  contact_email text not null default '',
  source_type text not null default '',
  source_id text not null default '',
  observation text not null default '',
  evidence jsonb not null default '{}'::jsonb,
  recommended_action text not null default '',
  confidence decimal(3,2) not null default 0,
  human_approval_required boolean not null default true,
  status text not null default 'pending' check (status in ('pending','approved','dismissed','completed')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by text not null default ''
);

create index if not exists idx_crm_ai_recommendations_status
  on public.crm_ai_recommendations (status, created_at desc);
create index if not exists idx_crm_ai_recommendations_contact
  on public.crm_ai_recommendations (contact_email, created_at desc);

create table if not exists public.crm_approval_queue (
  id uuid primary key default gen_random_uuid(),
  action_type text not null,
  contact_email text not null default '',
  payload jsonb not null default '{}'::jsonb,
  reason text not null default '',
  status text not null default 'pending' check (status in ('pending','approved','rejected','completed','failed')),
  created_at timestamptz not null default now(),
  resolved_at timestamptz,
  resolved_by text not null default ''
);

create index if not exists idx_crm_approval_queue_status
  on public.crm_approval_queue (status, created_at desc);

create table if not exists public.crm_communication_consent (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  consent_type text not null,
  granted boolean not null default false,
  source text not null default '',
  ip_hash text not null default '',
  recorded_at timestamptz not null default now(),
  revoked_at timestamptz
);

create unique index if not exists idx_crm_communication_consent_unique
  on public.crm_communication_consent (email, consent_type);

create index if not exists idx_crm_communication_consent_email
  on public.crm_communication_consent (email, consent_type, recorded_at desc);

create table if not exists public.crm_contact_merges (
  id uuid primary key default gen_random_uuid(),
  canonical_email text not null,
  removed_email text not null,
  reason text not null,
  confidence decimal(3,2) not null default 1,
  retained_payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_crm_contact_merges_canonical
  on public.crm_contact_merges (canonical_email, created_at desc);

alter table public.crm_ai_recommendations enable row level security;
alter table public.crm_approval_queue enable row level security;
alter table public.crm_communication_consent enable row level security;
alter table public.crm_contact_merges enable row level security;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_automation_email_deliveries_touch on public.automation_email_deliveries;
create trigger trg_automation_email_deliveries_touch
before update on public.automation_email_deliveries
for each row execute procedure public.touch_updated_at();
