-- Point CRM email template logos at a public HTTPS URL (root-relative paths break in many clients).
update public.crm_email_templates
set
  logo_url = 'https://kommodo.ai/i/HSDUKBZSRBEDzgbjiVA6',
  updated_at = now()
where
  trim(logo_url) = ''
  or logo_url = '/assets/images/logo.png'
  or (
    trim(logo_url) <> ''
    and trim(logo_url) not ilike 'http://%'
    and trim(logo_url) not ilike 'https://%'
  );
