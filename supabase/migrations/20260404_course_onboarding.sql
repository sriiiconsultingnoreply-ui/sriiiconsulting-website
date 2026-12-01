-- Persistent idempotency store for enrollment onboarding state.

create table if not exists public.course_onboarding (
  key text primary key,
  client_id bigint null,
  participant_id bigint null,
  created_at timestamptz not null default now()
);

create index if not exists idx_course_onboarding_created_at
  on public.course_onboarding (created_at desc);

alter table public.course_onboarding enable row level security;
