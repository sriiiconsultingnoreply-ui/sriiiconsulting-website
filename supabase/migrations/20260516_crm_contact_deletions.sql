-- Tombstone emails removed from CRM UI so they stay hidden when rebuilt from leads/funnel (serverless has no shared .data file).
create table if not exists public.crm_contact_deletions (
  email text primary key,
  deleted_at timestamptz not null default now(),
  reason text
);

create index if not exists crm_contact_deletions_deleted_at_idx on public.crm_contact_deletions (deleted_at desc);

comment on table public.crm_contact_deletions is
  'Contacts explicitly deleted in CRM; buildCrmContacts skips these emails even if still present in lead_submissions or funnel_events.';
