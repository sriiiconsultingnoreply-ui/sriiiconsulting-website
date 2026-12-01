-- CRM Platform Extensions Phase 2 & 3: HR, Finance, Client Portal, AI, Analytics
-- Migration: 20260412_crm_business_modules.sql

-- HR Module Tables
create table if not exists public.crm_employees (
  id text primary key,
  name text not null default '',
  email text not null unique,
  role text not null default '',
  department text not null default '',
  hire_date date,
  salary decimal(10,2),
  status text not null default 'active',
  manager_id text references public.crm_employees(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.crm_time_off (
  id text primary key,
  employee_id text not null references public.crm_employees(id) on delete cascade,
  type text not null default 'vacation', -- vacation, sick, personal
  start_date date not null,
  end_date date not null,
  status text not null default 'pending', -- pending, approved, rejected
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.crm_performance_reviews (
  id text primary key,
  employee_id text not null references public.crm_employees(id) on delete cascade,
  reviewer_id text references public.crm_employees(id) on delete set null,
  review_date date not null,
  rating integer check (rating >= 1 and rating <= 5),
  comments text not null default '',
  goals text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Finance Module Tables
create table if not exists public.crm_invoices (
  id text primary key,
  client_id text references public.contacts(id) on delete set null,
  project_id text references public.crm_projects(id) on delete set null,
  amount decimal(10,2) not null,
  currency text not null default 'USD',
  status text not null default 'draft', -- draft, sent, paid, overdue
  due_date date,
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.crm_expenses (
  id text primary key,
  employee_id text references public.crm_employees(id) on delete set null,
  project_id text references public.crm_projects(id) on delete set null,
  amount decimal(10,2) not null,
  currency text not null default 'USD',
  category text not null default '',
  description text not null default '',
  receipt_url text not null default '',
  status text not null default 'pending', -- pending, approved, rejected
  expense_date date not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.crm_payments (
  id text primary key,
  invoice_id text references public.crm_invoices(id) on delete set null,
  amount decimal(10,2) not null,
  currency text not null default 'USD',
  method text not null default '', -- bank_transfer, credit_card, paypal, etc.
  transaction_id text not null default '',
  payment_date date not null,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Client Portal Module Tables
create table if not exists public.crm_client_users (
  id text primary key,
  client_id text references public.contacts(id) on delete cascade,
  name text not null default '',
  email text not null unique,
  role text not null default 'viewer', -- viewer, editor, admin
  status text not null default 'active',
  last_login timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.crm_client_documents (
  id text primary key,
  client_id text references public.contacts(id) on delete cascade,
  project_id text references public.crm_projects(id) on delete set null,
  name text not null default '',
  file_url text not null default '',
  file_type text not null default '',
  file_size integer,
  uploaded_by text references public.crm_client_users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.crm_client_updates (
  id text primary key,
  client_id text references public.contacts(id) on delete cascade,
  project_id text references public.crm_projects(id) on delete set null,
  title text not null default '',
  content text not null default '',
  type text not null default 'update', -- update, milestone, issue
  priority text not null default 'normal', -- low, normal, high, urgent
  status text not null default 'unread', -- unread, read
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- AI Module Tables
create table if not exists public.crm_ai_insights (
  id text primary key,
  type text not null default '', -- lead_scoring, email_suggestion, prediction
  target_id text not null default '', -- contact_id, email_id, etc.
  insight text not null default '',
  confidence decimal(3,2), -- 0.00 to 1.00
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now(),
  expires_at timestamptz
);

create table if not exists public.crm_ai_predictions (
  id text primary key,
  type text not null default '', -- churn_risk, deal_probability, response_time
  target_id text not null default '',
  prediction text not null default '',
  probability decimal(3,2), -- 0.00 to 1.00
  factors jsonb not null default '{}',
  created_at timestamptz not null default now(),
  expires_at timestamptz
);

create table if not exists public.crm_ai_analyses (
  id text primary key,
  type text not null default '', -- sentiment, topic, intent
  source_type text not null default '', -- email, note, meeting
  source_id text not null default '',
  result jsonb not null default '{}',
  confidence decimal(3,2),
  created_at timestamptz not null default now()
);

-- Analytics Module Tables
create table if not exists public.crm_analytics_reports (
  id text primary key,
  name text not null default '',
  type text not null default '', -- revenue, leads, projects, hr, custom
  config jsonb not null default '{}',
  schedule text not null default 'manual', -- manual, daily, weekly, monthly
  last_run timestamptz,
  created_by text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.crm_analytics_dashboards (
  id text primary key,
  name text not null default '',
  description text not null default '',
  config jsonb not null default '{}',
  is_public boolean not null default false,
  created_by text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.crm_metrics (
  id text primary key,
  name text not null default '',
  category text not null default '', -- sales, marketing, operations, finance
  value decimal(15,2),
  unit text not null default '',
  period_start timestamptz not null,
  period_end timestamptz not null,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

-- Integrations Module Tables (extending existing oauth_tokens)
create table if not exists public.crm_integrations (
  id text primary key,
  provider text not null default '', -- zoom, gmail, outlook, zapier
  name text not null default '',
  config jsonb not null default '{}',
  status text not null default 'inactive', -- inactive, active, error
  last_sync timestamptz,
  error_message text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Indexes for performance
create index if not exists idx_crm_employees_department on public.crm_employees (department, status);
create index if not exists idx_crm_employees_manager on public.crm_employees (manager_id);
create index if not exists idx_crm_time_off_employee on public.crm_time_off (employee_id, start_date);
create index if not exists idx_crm_performance_reviews_employee on public.crm_performance_reviews (employee_id, review_date desc);

create index if not exists idx_crm_invoices_client on public.crm_invoices (client_id, status, due_date);
create index if not exists idx_crm_expenses_employee on public.crm_expenses (employee_id, expense_date desc);
create index if not exists idx_crm_expenses_project on public.crm_expenses (project_id, status);
create index if not exists idx_crm_payments_invoice on public.crm_payments (invoice_id, payment_date desc);

create index if not exists idx_crm_client_users_client on public.crm_client_users (client_id, status);
create index if not exists idx_crm_client_documents_client on public.crm_client_documents (client_id, created_at desc);
create index if not exists idx_crm_client_updates_client on public.crm_client_updates (client_id, status, created_at desc);

create index if not exists idx_crm_ai_insights_type_target on public.crm_ai_insights (type, target_id, created_at desc);
create index if not exists idx_crm_ai_predictions_type_target on public.crm_ai_predictions (type, target_id, created_at desc);
create index if not exists idx_crm_ai_analyses_source on public.crm_ai_analyses (source_type, source_id, created_at desc);

create index if not exists idx_crm_analytics_reports_type on public.crm_analytics_reports (type, last_run desc);
create index if not exists idx_crm_metrics_category_period on public.crm_metrics (category, period_start, period_end);
create index if not exists idx_crm_integrations_provider on public.crm_integrations (provider, status);

-- Updated at triggers
drop trigger if exists trg_crm_employees_touch on public.crm_employees;
create trigger trg_crm_employees_touch
before update on public.crm_employees
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_crm_time_off_touch on public.crm_time_off;
create trigger trg_crm_time_off_touch
before update on public.crm_time_off
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_crm_performance_reviews_touch on public.crm_performance_reviews;
create trigger trg_crm_performance_reviews_touch
before update on public.crm_performance_reviews
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_crm_invoices_touch on public.crm_invoices;
create trigger trg_crm_invoices_touch
before update on public.crm_invoices
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_crm_expenses_touch on public.crm_expenses;
create trigger trg_crm_expenses_touch
before update on public.crm_expenses
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_crm_payments_touch on public.crm_payments;
create trigger trg_crm_payments_touch
before update on public.crm_payments
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_crm_client_users_touch on public.crm_client_users;
create trigger trg_crm_client_users_touch
before update on public.crm_client_users
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_crm_client_documents_touch on public.crm_client_documents;
create trigger trg_crm_client_documents_touch
before update on public.crm_client_documents
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_crm_client_updates_touch on public.crm_client_updates;
create trigger trg_crm_client_updates_touch
before update on public.crm_client_updates
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_crm_integrations_touch on public.crm_integrations;
create trigger trg_crm_integrations_touch
before update on public.crm_integrations
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_crm_analytics_reports_touch on public.crm_analytics_reports;
create trigger trg_crm_analytics_reports_touch
before update on public.crm_analytics_reports
for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_crm_analytics_dashboards_touch on public.crm_analytics_dashboards;
create trigger trg_crm_analytics_dashboards_touch
before update on public.crm_analytics_dashboards
for each row execute procedure public.touch_updated_at();

-- Row Level Security
alter table public.crm_employees enable row level security;
alter table public.crm_time_off enable row level security;
alter table public.crm_performance_reviews enable row level security;
alter table public.crm_invoices enable row level security;
alter table public.crm_expenses enable row level security;
alter table public.crm_payments enable row level security;
alter table public.crm_client_users enable row level security;
alter table public.crm_client_documents enable row level security;
alter table public.crm_client_updates enable row level security;
alter table public.crm_ai_insights enable row level security;
alter table public.crm_ai_predictions enable row level security;
alter table public.crm_ai_analyses enable row level security;
alter table public.crm_analytics_reports enable row level security;
alter table public.crm_analytics_dashboards enable row level security;
alter table public.crm_metrics enable row level security;
alter table public.crm_integrations enable row level security;