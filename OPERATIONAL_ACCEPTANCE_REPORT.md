# SriiiConsulting Operational Acceptance Report

## Status key

- PASS - verified end to end or through a direct isolated check.
- PARTIAL - components work, but the complete customer journey or external delivery is unverified.
- BLOCKED - external credential, migration, deployment or manual access is required.
- FAIL - a defect was exposed.

## Executive summary

The application source is operationally close to launch, but it is not yet fully accepted as a customer-facing ecosystem.

Primary blockers:

- The live production domain still serves old tracking with `G-00RB9ZSJYB`.
- `G-P1DNDGG9YP` is configured in the development application but not deployed.
- SMTP delivery to a safe recipient was not completed.
- GA4 reports currently contain no received activity.
- Constant Contact API and direct booking/scheduling integrations require external verification.
- The final production migration state should receive formal approval even though all new tables are currently reachable.

## Synthetic journey and operational scorecard

| Workflow | Status | Evidence and remaining gap |
|---|---|---|
| Contact submission | PARTIAL | Invalid-input and valid synthetic submission API calls were exercised. A synthetic lead/contact was stored and cleaned up. AI fallback was observed before model correction; live Groq model verification and safe email delivery remain separate. |
| Booking request | FAIL then fixed, now PARTIAL | Initial Supabase-failure test exposed a fail-open 201 response. The workflow was corrected to return storage errors. Valid synthetic booking and unavailable-Supabase failure behavior were tested. Provider confirmation and safe email delivery remain blocked. |
| Assessment completion | PASS | Anonymous assessment completion returned 202 and the source stores a journey event without identity when email is not supplied. |
| Newsletter subscription | PARTIAL | Missing-consent request returns 400. Consented delivery and marketing consent persistence require safe-recipient verification and approval. |
| Accelerator application | PARTIAL | Application UI/API structure exists and source triggers analytics. End-to-end CRM/email verification was not completed. |
| Customer contact profile | PASS | CRM contact route, profile route and timeline components exist and authenticated routes redirect correctly. |
| CRM dashboard | PARTIAL | Supabase counts and unavailable states are implemented, but no synthetic dashboard login session was used to validate rendered production records. |
| Groq lead intelligence | PASS | Live model `openai/gpt-oss-20b` returned HTTP 200 and generated structured synthetic classification. Deterministic fallback passed with Groq disabled. |
| AI persistence | PARTIAL | Code writes AI evidence/recommendations, but those optional tables are now reachable and no synthetic recommendation was persisted and visibly verified. |
| Email delivery | BLOCKED | SMTP failure behavior was verified against a closed local port. No safe-recipient real SMTP delivery was completed. |
| Team notification | BLOCKED | Internal mailbox is configured from environment; no safe recipient test was executed. |
| Duplicate contact upsert | PASS | Two exact REST upserts for the same synthetic email returned one CRM row. Synthetic row was deleted. |
| Duplicate workflow submissions | PARTIAL | Ten-minute deduplication is implemented in workflow code. Concurrent request behavior was not stress-tested. |
| SMTP retry/failure | PARTIAL | Direct SMTP connection failure returned `ESOCKET`. Application retry loop exists but was not executed end to end. |
| Groq fallback | PASS | With Groq disabled, deterministic lead classification returned a complete fallback result. |
| Supabase unavailable | PASS | Booking/contact behavior was retested after fix: booking returned failure and contact returned 502. |
| Invalid email and input | PASS | Public APIs reject invalid payloads. |
| Spam and data hygiene | PARTIAL | Malformed email, suspicious URL and repeated submission logic is implemented. Live cleaning action execution against real data was not performed. |
| Follow-up tasks | PARTIAL | Code creates tasks for non-low-priority submissions, but no synthetic follow-up row was verified after migration deployment. |
| CRM authentication | PASS | Protected routes return 307/401 as unauthenticated. |
| CRM AI authorization | PASS | AI and integration-health APIs return 401 without authentication. |
| GA4 browser implementation | PASS | Correct source ID `G-P1DNDGG9YP`, Consent Mode and non-PII events are implemented. |
| GA4 production receipt | BLOCKED | Live old site still uses `G-00RB9ZSJYB`; no new-domain traffic verified. |
| GA4 realtime/7-day/28-day/events/landing pages | BLOCKED | MCP reports are accessible and return zero rows/currently no received activity. |
| Vercel Analytics | PARTIAL | Installed and mounted in source; live production deployment reception unverified. |
| Vercel Speed Insights | PARTIAL | Installed and mounted in source; live production deployment reception unverified. |
| Constant Contact | PARTIAL | Consent-gated tracking is implemented. Subscriber API is not connected. |
| CoachAccountable | BLOCKED | Credentials exist, direct booking confirmation requires external runtime test. |
| Stripe | BLOCKED | Environment exists, webhook/checkout requires credentialed synthetic test. |
| Thinkific | BLOCKED | Not connected. |

## Migration review

Migration: [20261201_automation_automation_center.sql](/C:/Users/User/Documents/sriiiconsulting-website/supabase/migrations/20261201_automation_automation_center.sql)

Created tables now reachable:

- `automation_email_deliveries`
- `automation_runs`
- `crm_cleaning_actions`
- `crm_ai_recommendations`
- `crm_approval_queue`
- `crm_communication_consent`
- `crm_contact_merges`

Safety review:

- No destructive drop/truncate/delete statements.
- RLS is enabled on all new tables.
- No public write policies are created.
- Service-role server code bypasses RLS.
- Indexes cover status, recipient, workflow, contact, timestamp and email fields.
- No foreign keys are added to existing CRM records; all links use logical IDs/emails for compatibility.
- Existing `lead_submissions` and `crm_contacts` remain canonical.
- Rollback can drop the seven new tables and trigger if a migration is fully reversed.
- Existing `touch_updated_at()` function/triggers should be checked before applying to avoid conflicts, although `create or replace function` and a named trigger are used safely.

Recommendation:

All seven tables are already reachable in the deployed Supabase environment, so this migration appears to have been applied externally. Formal approval is still required before any further production migration or schema change.

## Synthetic evidence and cleanup

- Synthetic contact lead ID `5d8fc184-062f-41ad-8e9a-4571116667ee` was removed.
- Synthetic booking lead ID `ee0ffa05-f299-47a2-aaec-ed352d831670` was removed.
- Synthetic CRM contact `synthetic-acceptance@example.invalid` was removed.
- Synthetic follow-up tasks for these IDs were removed.
- Synthetic exact-dedup contact `synthetic-dedup@example.invalid` was inserted twice and remained only once, then removed.
- Remaining synthetic CRM contact count: zero.

No real customer data was knowingly retained.

## GA4 evidence

- MCP account discovery succeeded.
- Property `325907782` details succeeded.
- 7-day report: row_count 0.
- 28-day event report: row_count 0.
- Landing-page report: row_count 0.
- Realtime: row_count 0.
- Only `purchase` is a key event.
- No custom contact/booking/assessment/newsletter/accelerator key events are currently found.

## Final launch recommendation

Ready for controlled internal use:

- CRM routes and authentication.
- Public routes/build.
- Groq fallback and live model configuration.
- Contact/booking validation and CRM upsert logic.
- Duplicate exact-email upsert.
- AI and Supabase server-only routes.

Blocked before public launch:

- Deploy the new application to `https://sriiiconsulting.org`.
- Replace the live old site's GA4 ID.
- Verify www redirect behavior.
- Complete SMTP safe-recipient and team-notification delivery.
- Verify real website-to-CRM/GA4 synthetic journey after deployment.
- Complete CoachAccountable confirmation, Constant Contact API and Stripe testing.

Smallest launch action set:

1. Deploy approved build.
2. Verify production GA4 measurement `G-P1DNDGG9YP` and Consent Mode.
3. Run one safe synthetic production visit and one real no-PII test event.
4. Apply or confirm migration in production with explicit approval.
5. Complete one safe SMTP delivery test and one AI lead test.
6. Confirm key events manually in GA4.
