create table if not exists public.crm_email_template_deletions (
  id text primary key,
  deleted_at timestamptz not null default now()
);

alter table public.crm_email_template_deletions enable row level security;