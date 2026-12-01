-- Manual follow-up log (for teams not linking company Gmail to CRM).
alter table if exists public.crm_contacts
  add column if not exists last_manual_follow_up_at timestamptz null;

comment on column public.crm_contacts.last_manual_follow_up_at is
  'When someone logged a manual follow-up touch (email/call outside CRM). Resets follow-up queue silence clock.';
