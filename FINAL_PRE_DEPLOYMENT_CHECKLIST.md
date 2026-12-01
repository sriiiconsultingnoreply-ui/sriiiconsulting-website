# SriiiConsulting Final Pre-Deployment Checklist

Updated after the Turnstile integration and production-build endpoint probes. No deployment, DNS change, database migration, or further email send was performed.

## Verified

### Application and source

- Final `npm run lint`, `npm run typecheck`, `npm test` (11/11), and `npm run build` all passed.
- The production build includes contact, booking, newsletter, and assessment API routes.
- The four routes return HTTP 403 when POSTed without a Turnstile token against the production build. This confirms fail-closed missing-token behavior; it does not verify acceptance of a real Cloudflare token.
- Contact, booking, and newsletter routes use the existing public rate limiter. The assessment endpoint does not currently have a separate application rate limit.
- Contact, booking, and newsletter forms render Turnstile widgets. Accelerator enrollment uses the assessment endpoint with the `accelerator` action. Its honeypot is now passed to the endpoint.
- Assessment results remain client-side. The optional anonymous completion event now obtains a fresh challenge at submission time, records analytics only after a successful response, and obtains a fresh challenge on retry.
- Contact, booking, newsletter, and accelerator forms discard the single-use token and remount a fresh challenge after each attempt, so retries do not reuse spent tokens.
- Turnstile validation checks Siteverify success, the expected action, and a configured hostname. The check fails closed if server configuration is missing.
- `.env` is ignored by Git (`.gitignore` rule verified); no secret/config files are staged. Do not copy secret values into reports or source control.
- The configured Git remote is the SriiiConsulting repository and the current branch is `main`. Working-tree changes are unstaged.

### Analytics and performance source

- The application source uses GA4 measurement ID `G-P1DNDGG9YP`; the obsolete `G-00RB9ZSJYB` is absent from active `src` code.
- The application has one consent/tracking component in the root layout. GA4 production receipt, consent behavior in a real browser, and duplicate-event behavior remain unverified against the deployed site.
- Vercel Analytics and Speed Insights are mounted in the root layout; production collection is not verified until deployment.

### SMTP

- Local SMTP settings, sender (`noreply@sriiiconsulting.org`), monitored Reply-To, and internal notification recipient are configured. Values are intentionally omitted.
- SMTP authentication/TLS verification passed.
- With prior explicit approval, one verification email was sent to the approved safe recipient; the SMTP provider accepted it and returned a message ID. Inbox receipt was not independently confirmed.
- No additional email was sent during this task. End-to-end customer templates, retries, idempotency, and failure-audit behavior have not been verified.

### Supabase migration evidence

- The migration file defines seven automation/CRM tables: `automation_email_deliveries`, `automation_runs`, `crm_cleaning_actions`, `crm_ai_recommendations`, `crm_approval_queue`, `crm_communication_consent`, and `crm_contact_merges`.
- It defines status/field checks, indexes, enables RLS on all seven tables, and creates/recreates the `touch_updated_at()` function and one delivery update trigger.
- It defines no foreign keys, explicit RLS policies, or grants. Service-role access is expected to be server-side; do not expose that credential to a browser.
- The reachable Supabase project has the seven tables, and anonymous REST requests previously returned 401. That response alone does not prove database-level RLS behavior.
- The exact migration-history entry and whether the added unique consent index exists in the deployed schema were not verified. No migration was applied by this assistant.

## Local environment and integration status

Status reflects local variable presence and prior safe checks only; it is not evidence that Vercel production variables are configured.

| Integration/configuration | Local status | Production/launch status |
|---|---|---|
| Supabase | URL and service-role variables present; core and automation tables previously reachable | Vercel variables and exact migration history unverified |
| Groq | Key present; prior synthetic model call returned HTTP 200 | Vercel configuration and production execution unverified |
| SMTP | Variables present; authentication/TLS passed; one approved message accepted by provider | Vercel configuration and full email workflows unverified |
| CRM authentication | Local credentials present | Production credentials and login flow unverified |
| GA4 | Correct measurement ID in source | Live deployment/receipt unverified |
| Cloudflare Turnstile | Site key, secret, and hostname allowlist present locally; missing-token rejection tested | Real valid-token/hostname check and Vercel variables unverified |
| CoachAccountable | API variables present locally | External booking/API operation unverified |
| Stripe | Local configuration present | Checkout/webhook operation unverified |
| Constant Contact | API key and list ID missing | Deferred by user for initial launch |
| Thinkific | API key missing/not connected | Not required unless the launch depends on Thinkific |
| Vercel Analytics / Speed Insights | Source integration present | Production collection awaits deployment |

The Vercel CLI is not installed in this workspace, so Vercel authentication, project linkage, and production environment variables could not be checked through the CLI.

## Turnstile production setup — required

- The local `TURNSTILE_HOSTNAMES` currently permits `localhost`, `127.0.0.1`, `sriiiconsulting.org`, and `www.sriiiconsulting.org`. Do not copy this development allowlist to production.
- Production hostname policy selected: apex only (`sriiiconsulting.org`). Set production `TURNSTILE_HOSTNAMES` to this hostname, and verify the existing Cloudflare widget allows it. Do not include `www` while it returns HTTP 403.
- Verify in the Cloudflare dashboard that the existing widget allows each chosen production hostname and matches the configured site key.
- A Turnstile secret was shared in chat during setup. Treat it as exposed: rotate it in Cloudflare, then put the replacement only in secure local/Vercel environment settings. Do not send the replacement in chat or commit it.
- Test one valid challenge for each action (`contact`, `booking`, `newsletter`, `assessment`, and `accelerator`) on the actual deployed hostname before claiming production protection works.
- The widget was not browser-automated in this verification. Real challenge rendering, valid-token acceptance, and the Cloudflare hostname configuration remain unverified.

## Migration recommendation

Do not reapply `20261201_automation_automation_center.sql` based only on the table-presence probe. First compare the migration history and deployed schema read-only, especially the consent unique index and existing `touch_updated_at()` definition. Check for duplicate `(email, consent_type)` values before creating the unique index. Confirm service-role-only access is intentional because the migration adds no policies or grants. The trigger replacement is not data-destructive, but it can replace behavior of a shared function; review current function usage before applying. No rollback/drop script should be run without a reviewed backup and explicit approval.

## Remaining launch blockers and required actions

1. Rotate the exposed Turnstile secret and configure the replacement securely in Vercel.
2. Verify Cloudflare widget hostname allowlist is configured for the selected apex-only production policy. Run valid-token tests after deployment.
3. Configure and verify the required production environment variables in the Vercel project. Do not use the development hostnames in production.
4. Perform a read-only comparison of Supabase migration history and schema; request explicit approval before applying any migration changes.
5. Deploy only after the above configuration is approved, then verify canonical/www routing, GA4 receipt/consent/events, Vercel telemetry, forms, and booking behavior on production.

Constant Contact sync is deferred for initial launch; configure its API key and list ID later if the integration is enabled.

## Approval boundaries

- No deployment, DNS change, Supabase migration, or additional email send was performed.
- The prior SMTP verification email was sent only under the earlier explicit safe-recipient approval.
- Do not treat source-code configuration or a successful build as evidence of production operation.
