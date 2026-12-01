-- Team plans + tasks (dashboard) — persisted for serverless; service role only.

create table if not exists public.crm_team_plans (
  scope text not null check (scope in ('week', 'month')),
  key text not null,
  content text not null default '',
  updated_at timestamptz not null default now(),
  primary key (scope, key)
);

create table if not exists public.crm_team_tasks (
  id text primary key,
  title text not null default '',
  assignee text not null default 'Team',
  due_at timestamptz not null default now(),
  status text not null default 'todo' check (status in ('todo', 'in_progress', 'done')),
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_crm_team_tasks_due on public.crm_team_tasks (due_at asc);
create index if not exists idx_crm_team_tasks_status on public.crm_team_tasks (status, updated_at desc);

drop trigger if exists trg_crm_team_tasks_touch on public.crm_team_tasks;
create trigger trg_crm_team_tasks_touch
before update on public.crm_team_tasks
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_crm_team_plans_touch on public.crm_team_plans;
create trigger trg_crm_team_plans_touch
before update on public.crm_team_plans
for each row execute procedure public.touch_updated_at();

alter table public.crm_team_plans enable row level security;
alter table public.crm_team_tasks enable row level security;
