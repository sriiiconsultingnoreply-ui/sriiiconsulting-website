# SriiiConsulting website

Responsive Next.js site based on the six screens in `visily-multiscreens.pdf`. Routes are `/`, `/accelerator`, `/resources`, `/about`, `/contact`, and `/assessment`; `/business-coaching` is included for the matching navigation item.

## Run locally

1. Install Node.js 20.9 or later.
2. Copy `.env.local.example` to `.env.local` and add the credentials for the services you want to use.
3. Run `npm install`, then `npm run dev`.

The contact form can send email through SMTP, save submissions to Supabase, or do both when both integrations are configured. Configure the SMTP settings (`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, and `LEADS_ADMIN_EMAIL`) in `.env.local`. Set `SMTP_SECURE=true` for implicit TLS (usually port 465); use `false` for STARTTLS (usually port 587).

For Supabase, set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`, then run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL editor. The service-role key is used only by the server and must never be exposed as a `NEXT_PUBLIC_*` variable.

For deployment, set the same variables in the hosting provider's server-side environment configuration. Never commit `.env.local` or production credentials.

## Checks

- `npm run typecheck`
- `npm run lint`
- `npm run build`
