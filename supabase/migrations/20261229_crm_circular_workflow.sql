alter table if exists public.crm_outreach
  add column if not exists opened_at timestamptz,
  add column if not exists clicked_at timestamptz,
  add column if not exists replied_at timestamptz,
  add column if not exists response_type text not null default '',
  add column if not exists provider_message_id text not null default '';

create index if not exists idx_crm_outreach_engagement
  on public.crm_outreach (email, sent_at desc);
