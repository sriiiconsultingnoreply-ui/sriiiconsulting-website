-- Create campaign automation tables used by the CRM automation system
-- Generated to match the fields expected by src/lib/crm-campaign-automation.ts

create table if not exists public.crm_campaign_automations (
  id text primary key,
  name text not null default '',
  enabled boolean not null default false,
  audience text not null default 'all',
  group_id text,
  mode text not null default 'sequence',
  single_template_id text,
  sequence_template_ids text[] default '{}',
  send_days_utc integer[] default '{}',
  send_dates_utc text[] default '{}',
  send_hour_utc integer default 14,
  send_minute_utc integer default 0,
  max_per_run integer default 150,
  min_gap_days integer default 2,
  sequence_gap_days integer[] default '{}',
  stop_on_statuses text[] default '{}',
  stop_when_replied boolean default true,
  updated_at timestamptz not null default now()
);

create index if not exists idx_crm_campaign_automations_updated on public.crm_campaign_automations (updated_at desc);

create table if not exists public.crm_campaign_automation_state (
  state_key text primary key,
  campaign_id text not null,
  email text not null,
  next_template_index integer default 0,
  total_sent integer default 0,
  last_sent_at timestamptz,
  stopped boolean default false,
  stop_reason text default '',
  updated_at timestamptz not null default now()
);

create index if not exists idx_crm_campaign_automation_state_campaign on public.crm_campaign_automation_state (campaign_id);
create index if not exists idx_crm_campaign_automation_state_email on public.crm_campaign_automation_state (email);

create table if not exists public.crm_campaign_automation_runs (
  id bigserial primary key,
  campaign_id text not null,
  run_at timestamptz not null default now(),
  mode text not null default 'scheduled',
  sent integer default 0,
  failed integer default 0,
  skipped integer default 0
);

create index if not exists idx_crm_campaign_automation_runs_campaign on public.crm_campaign_automation_runs (campaign_id, run_at desc);

create table if not exists public.crm_campaign_delivery_audit (
  id text primary key,
  campaign_id text not null,
  email text not null,
  template_id text not null,
  subject text not null default '',
  sent_at timestamptz not null default now(),
  run_mode text not null default 'unknown'
);

create index if not exists idx_crm_campaign_delivery_audit_campaign on public.crm_campaign_delivery_audit (campaign_id, sent_at desc);
