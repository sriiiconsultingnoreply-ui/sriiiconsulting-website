-- OAuth tokens (service role only), projects, email threading metadata

create table if not exists public.crm_oauth_tokens (
  provider text primary key,
  access_token text not null default '',
  refresh_token text not null default '',
  expires_at timestamptz,
  scope text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.crm_projects (
  id text primary key,
  name text not null default '',
  status text not null default 'active',
  notes text not null default '',
  contact_id text references public.contacts(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.crm_project_tasks (
  id text primary key,
  project_id text not null references public.crm_projects(id) on delete cascade,
  title text not null default '',
  assignee text not null default '',
  due_at timestamptz,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

create index if not exists idx_crm_projects_status on public.crm_projects (status, updated_at desc);
create index if not exists idx_crm_project_tasks_project on public.crm_project_tasks (project_id, due_at);

alter table public.emails add column if not exists provider_message_id text not null default '';
alter table public.emails add column if not exists thread_id text not null default '';

drop trigger if exists trg_crm_projects_touch on public.crm_projects;
create trigger trg_crm_projects_touch
before update on public.crm_projects
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_crm_oauth_touch on public.crm_oauth_tokens;
create trigger trg_crm_oauth_touch
before update on public.crm_oauth_tokens
for each row execute procedure public.touch_updated_at();

alter table public.crm_oauth_tokens enable row level security;
alter table public.crm_projects enable row level security;
alter table public.crm_project_tasks enable row level security;
