-- Add CRM email template CTA fields so Supabase saves match the current app model.
alter table if exists public.crm_email_templates
  add column if not exists show_schedule_call_button boolean not null default false,
  add column if not exists cta_button_label text not null default '',
  add column if not exists cta_button_url text not null default '';
