# SriiiConsulting Final Pre-Deployment Checklist

## Confirmed working configurations

### Application

- Next.js production build passes.
- TypeScript passes.
- ESLint passes.
- Automated tests pass: 11 tests.
- Main routes and protected CRM routes compile and build.
- No obsolete `G-00RB9ZSJYB` reference remains in active application source.
- Production GA4 measurement ID in active source: `G-P1DNDGG9YP`.
- Vercel Analytics is mounted.
- Vercel Speed Insights is mounted.
- Constant Contact tracking is consent-gated.

### Supabase

- Supabase URL and service-role configuration are present locally.
- Existing core CRM tables are reachable.
- All new automation tables are reachable:
  - `automation_email_deliveries`
  - `automation_runs`
  - `crm_cleaning_actions`
  - `crm_ai_recommendations`
  - `crm_approval_queue`
  - `crm_communication_consent`
  - `crm_contact_merges`
- Anonymous REST reads returned 401 for all new automation tables.
- No synthetic CRM contacts remain.

### AI

- Groq credentials and model `openai/gpt-oss-20b` are configured.
- Live synthetic model test returned HTTP 200.
- Deterministic fallback is implemented.
- Lead classification, no-write synthetic output and CRM workflow code are present.

### SMTP

- SMTP authentication verification passed.
- SMTP TLS mode is correct for the configured port:
  - Port 465 uses implicit TLS.
  - Port 587 uses STARTTLS-compatible settings.
- Sender implementation uses `noreply@sriiiconsulting.org`.
- Reply-To is configured through `CRM_MAIL_REPLY_TO`.
- Internal notification mailbox is configured through `CRM_SUPPORT_EMAIL`/`LEADS_ADMIN_EMAIL`.
- No email was sent during verification.

## Environment classification

| Configuration | Status | Action |
|---|---|---|
| Supabase | Configured and core tables verified | Add production Vercel variables |
| Groq | Configured and live synthetic test passed | Add production Vercel variables |
| SMTP | Configured and authentication passed | Safe-recipient delivery test and production variables |
| CRM authentication | Configured locally | Add production variables and rotate if needed |
| GA4 | Production stream verified; browser source corrected | Deploy and verify live receipt |
| CoachAccountable | Configured, unverified externally | External booking test |
| Constant Contact | Tracking configured; API not connected | Confirm API requirements |
| Stripe | Configured but unverified | Synthetic Stripe test |
| Thinkific | Not connected | Not required for current launch unless selected |
| Turnstile | Missing | Add before public bot protection launch if required |
| Vercel Analytics | Implemented | Production deployment |
| Vercel Speed Insights | Implemented | Production deployment |

## Migration approval recommendation

The migration appears to have already been applied to the reachable Supabase environment because all intended tables are readable with service-role credentials.

Before further changes:

- Approve a database-state confirmation and migration plan.
- Confirm that no duplicate copy of the migration should be reapplied.
- Confirm RLS/no-public-policy behavior is the intended permission model.
- Confirm the existing `touch_updated_at()` function compatibility.
- If the migration file is modified, add the consent unique index already present in the file before applying.
- No migration should be applied automatically.

## Email test requirements

Before launch, require:

- One explicitly approved safe test recipient.
- Confirmation that `noreply@sriiiconsulting.org` is accepted by the SMTP provider.
- Confirmation of the monitored Reply-To mailbox.
- Confirmation of the internal team notification mailbox.
- Customer HTML/plainttext template rendering check.
- First-name personalization check.
- Internal notification content check.
- Idempotent duplicate-send check.
- Failure audit and retry check.

No email should be sent until the recipient approves.

## Deployment requirements

- Correct SriiiConsulting remote: `git@github-sriii:sriiiconsultingnoreply-ui/sriiiconsulting-website.git`.
- Current branch: `main`.
- No secrets or credential JSON are staged.
- Synthetic customer records are not present in the worktree.
- Production build, lint, tests and typecheck pass.
- Configure production environment variables in Vercel.
- Deploy only after migration and SMTP approval.
- Verify `/sitemap.xml`, `/robots.txt` and canonical domain.
- Verify `G-P1DNDGG9YP` in browser network traffic after deployment.
- Verify `G-00RB9ZSJYB` is absent from active production code and deploy output.

## Remaining launch blockers

1. Safe SMTP test recipient approval.
2. Confirm monitored team mailbox and Reply-To values.
3. Migration approval/state confirmation.
4. Production Vercel variable setup.
5. Deployment approval.
6. Live canonical/www host behavior verification.
7. Real GA4 page and conversion event verification after deployment.
8. GA4 key-event manual approval.
9. CoachAccountable, Stripe, Constant Contact API and Thinkific launch decisions.

## Information genuinely needed

1. Approved safe test recipient email address.
2. Confirmed monitored team/Reply-To mailbox values if the existing values are not correct.
3. Approval to confirm/skip migration application.
4. Approval to deploy.
5. Decision whether Turnstile is required at launch.
6. Decision whether CoachAccountable direct booking, Stripe, Thinkific and Constant Contact API are required for the first launch.
