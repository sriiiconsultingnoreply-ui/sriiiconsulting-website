create table if not exists public.crm_email_templates (
  id text primary key,
  label text not null default '',
  description text not null default '',
  subject text not null default '',
  body text not null default '',
  logo_url text not null default '',
  primary_color text not null default '',
  background_color text not null default '',
  text_color text not null default '',
  button_color text not null default '',
  updated_at timestamptz not null default now()
);

create index if not exists idx_crm_email_templates_updated
  on public.crm_email_templates (updated_at desc);

alter table public.crm_email_templates enable row level security;

