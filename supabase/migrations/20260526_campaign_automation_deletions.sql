-- Tombstone deleted campaign automations so they cannot be resurrected from stale file cache.
create table if not exists public.crm_campaign_automation_deletions (
  id text primary key,
  deleted_at timestamptz not null default now()
);
