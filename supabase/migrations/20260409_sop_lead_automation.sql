-- SOP: event scheduling, nurture flags, quarterly KPI overrides (optional).

-- Email automation contacts (public.contacts from 20260402)
alter table public.contacts add column if not exists event_met_at timestamptz;
alter table public.contacts add column if not exists connection_type text not null default '';
alter table public.contacts add column if not exists scheduled_initial_at timestamptz;

-- CRM contact sheet (public.crm_contacts from 20260401)
alter table public.crm_contacts add column if not exists lead_received_at date;
alter table public.crm_contacts add column if not exists nurture_smore boolean not null default false;
alter table public.crm_contacts add column if not exists nurture_hit_list boolean not null default false;
alter table public.crm_contacts add column if not exists nurture_constant_contact boolean not null default false;

-- Manual quarterly adjustments / notes (computed metrics still come from app logic)
create table if not exists public.crm_quarterly_kpis (
  id text primary key,
  year int not null,
  quarter int not null check (quarter between 1 and 4),
  new_leads_override int,
  leads_contacted_override int,
  discovery_calls_override int,
  coaching_conversions_override int,
  notes text not null default '',
  updated_at timestamptz not null default now(),
  unique (year, quarter)
);

alter table public.crm_quarterly_kpis enable row level security;
