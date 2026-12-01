-- Lead submissions captured from site forms (Supabase-only tracking source).

create table if not exists public.lead_submissions (
  id text primary key,
  type text not null default 'other',
  name text not null default '',
  email text not null default '',
  phone text not null default '',
  source text not null default '',
  page text not null default '',
  notes text not null default '',
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_lead_submissions_created_at
  on public.lead_submissions (created_at desc);
create index if not exists idx_lead_submissions_email
  on public.lead_submissions (email);
create index if not exists idx_lead_submissions_type
  on public.lead_submissions (type);

alter table public.lead_submissions enable row level security;
