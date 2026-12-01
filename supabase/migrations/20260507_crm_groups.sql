-- CRM groups and contact memberships (used by Contacts > Groups and bulk email audiences).

create extension if not exists pgcrypto;

create table if not exists public.crm_groups (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists idx_crm_groups_name_unique on public.crm_groups ((lower(name)));

create table if not exists public.crm_group_members (
  id text primary key default gen_random_uuid()::text,
  group_id text not null references public.crm_groups(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now(),
  unique (group_id, email)
);

create index if not exists idx_crm_group_members_group on public.crm_group_members (group_id);
create index if not exists idx_crm_group_members_email on public.crm_group_members (email);

drop trigger if exists trg_crm_groups_touch on public.crm_groups;
create trigger trg_crm_groups_touch
before update on public.crm_groups
for each row execute procedure public.touch_updated_at();

alter table public.crm_groups enable row level security;
alter table public.crm_group_members enable row level security;
