-- Add missing automation columns and ensure tombstone table exists.
-- This migration updates existing campaign automation tables to the schema expected
-- by src/lib/crm-campaign-automation.ts without recreating existing data.

create table if not exists public.crm_campaign_automation_deletions (
  id text primary key,
  deleted_at timestamptz not null default now()
);

alter table if exists public.crm_campaign_automations
  add column if not exists name text not null default '',
  add column if not exists enabled boolean not null default false,
  add column if not exists audience text not null default 'all',
  add column if not exists group_id text,
  add column if not exists mode text not null default 'sequence',
  add column if not exists single_template_id text,
  add column if not exists sequence_template_ids text[] default '{}',
  add column if not exists send_days_utc integer[] default '{}',
  add column if not exists send_dates_utc text[] default '{}',
  add column if not exists send_hour_utc integer default 14,
  add column if not exists send_minute_utc integer default 0,
  add column if not exists max_per_run integer default 150,
  add column if not exists min_gap_days integer default 2,
  add column if not exists sequence_gap_days integer[] default '{}',
  add column if not exists stop_on_statuses text[] default '{}',
  add column if not exists stop_when_replied boolean default true,
  add column if not exists updated_at timestamptz not null default now();

alter table if exists public.crm_campaign_automation_state
  add column if not exists next_template_index integer default 0,
  add column if not exists total_sent integer default 0,
  add column if not exists last_sent_at timestamptz,
  add column if not exists stopped boolean default false,
  add column if not exists stop_reason text default '',
  add column if not exists updated_at timestamptz not null default now();

alter table if exists public.crm_campaign_automation_runs
  add column if not exists mode text not null default 'scheduled',
  add column if not exists sent integer default 0,
  add column if not exists failed integer default 0,
  add column if not exists skipped integer default 0;

alter table if exists public.crm_campaign_delivery_audit
  add column if not exists template_id text not null default '',
  add column if not exists subject text not null default '',
  add column if not exists sent_at timestamptz not null default now(),
  add column if not exists run_mode text not null default 'unknown';

create index if not exists idx_crm_campaign_automation_state_campaign on public.crm_campaign_automation_state (campaign_id);
create index if not exists idx_crm_campaign_automation_state_email on public.crm_campaign_automation_state (email);
create index if not exists idx_crm_campaign_automation_runs_campaign on public.crm_campaign_automation_runs (campaign_id, run_at desc);
create index if not exists idx_crm_campaign_delivery_audit_campaign on public.crm_campaign_delivery_audit (campaign_id, sent_at desc);
