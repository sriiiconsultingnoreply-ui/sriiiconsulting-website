-- Public bucket for CRM uploads (images/PDFs). Apply in Supabase SQL editor if migrations are not run.
insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read site media objects" on storage.objects;
create policy "Public read site media objects"
on storage.objects for select
to public
using (bucket_id = 'site-media');
