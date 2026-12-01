-- CRM email automation tables: contacts, emails, email_events

create table if not exists public.contacts (
  id text primary key,
  first_name text not null default '',
  last_name text not null default '',
  email text not null unique,
  phone text not null default '',
  status text not null default 'lead',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.emails (
  id text primary key,
  contact_id text not null references public.contacts(id) on delete cascade,
  subject text not null default '',
  body text not null default '',
  html_body text not null default '',
  kind text not null default 'manual',
  sent_at timestamptz not null default now(),
  follow_up_of_email_id text not null default ''
);

create table if not exists public.email_events (
  id text primary key,
  email_id text not null references public.emails(id) on delete cascade,
  event_type text not null,
  "timestamp" timestamptz not null default now(),
  metadata jsonb not null default '{}'::jsonb
);

create index if not exists idx_contacts_email on public.contacts (email);
create index if not exists idx_contacts_status on public.contacts (status);
create index if not exists idx_emails_contact_sent on public.emails (contact_id, sent_at desc);
create index if not exists idx_emails_kind_sent on public.emails (kind, sent_at desc);
create index if not exists idx_email_events_email_time on public.email_events (email_id, "timestamp" desc);
create index if not exists idx_email_events_type_time on public.email_events (event_type, "timestamp" desc);

drop trigger if exists trg_contacts_touch on public.contacts;
create trigger trg_contacts_touch
before update on public.contacts
for each row execute procedure public.touch_updated_at();

alter table public.contacts enable row level security;
alter table public.emails enable row level security;
alter table public.email_events enable row level security;
