-- Lightweight CRM (SOP fields + outreach log). Server uses service role only.

create table if not exists public.crm_contacts (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text not null default '',
  phone text not null default '',
  platform_source text not null default '',
  how_met text not null default '',
  interest_area text not null default '',
  conversation_notes text not null default '',
  admin_note text not null default '',
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.crm_outreach (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  template_id text not null default '',
  subject text not null default '',
  sent_at timestamptz not null default now()
);

create index if not exists idx_crm_outreach_email_sent on public.crm_outreach (email, sent_at desc);
create index if not exists idx_crm_contacts_email on public.crm_contacts (email);
create index if not exists idx_crm_contacts_status on public.crm_contacts (status);

drop trigger if exists trg_crm_contacts_touch on public.crm_contacts;
create trigger trg_crm_contacts_touch
before update on public.crm_contacts
for each row execute procedure public.touch_updated_at();

alter table public.crm_contacts enable row level security;
alter table public.crm_outreach enable row level security;
