-- Optional target due date for CRM projects (name + context, not task due dates)
alter table public.crm_projects add column if not exists due_at timestamptz;
