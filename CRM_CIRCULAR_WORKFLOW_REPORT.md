# SriiiConsulting CRM Circular Workflow Report

## How the CRM worked before

The existing CRM had useful lead capture and storage infrastructure:

- Website submissions were stored through `processSubmission`.
- Contact, booking, assessment, newsletter, accelerator, and Shorty plan routes created or updated `crm_contacts` and `lead_submissions`.
- CTA and resource activity was recorded in `funnel_events`.
- Lead submissions were analysed by Groq with a deterministic fallback.
- Acknowledgement and team notification emails used SMTP with Supabase idempotency.
- Cleaning and AI routes existed, but they were mostly inspection/report functions.
- The dashboard showed table counts but did not show real follow-up, engagement, qualification, or recommendation status.
- The Vercel cron referenced a route that did not exist, so scheduled continuous CRM processing was not running.
- Email replies and engagement did not feed back into lead reassessment.
- AI recommendations were stored, but there was no working approval or next-action workflow.

## How it works after the changes

The cycle now uses existing Supabase and Groq infrastructure:

1. Website submissions and CTA/resource activity enter `lead_submissions`, `crm_contacts`, and `funnel_events`.
2. The CRM cycle inspects real contact, submission, event, delivery, and outreach data.
3. Malformed addresses and spam signals are marked for review or quarantine.
4. Real submission and booking signals update contact qualification status.
5. The system creates pending AI recommendations and due team tasks without sending marketing email.
6. Delivered-email, open, click, and reply data can reassess whether a lead needs follow-up.
7. Sam approves, dismisses, starts, or completes actions in the CRM.
8. The updated status and engagement feed into the next cycle.

No automatic personalized marketing email is sent by the cycle. Existing transactional acknowledgement emails remain idempotent and spam-protected.

## What was fixed

- Added `/api/cron/crm-cycle`.
- Added a manual “Run CRM cycle” control on the CRM dashboard.
- Added a shared CRM cycle library with deterministic lead scoring.
- Added spam/quarantine and malformed-address status updates.
- Added pending AI recommendation deduplication.
- Added human-approved team tasks.
- Added engagement reassessment using delivery, open, click, and reply records.
- Added provider-neutral signed email engagement webhook at `/api/crm/email-events`.
- Added outreach recording for sent transactional visitor emails.
- Added action handlers for recommendation approval/dismissal and task lifecycle.
- Added CRM dashboard counts for 7-day activity, pending recommendations, open tasks, and email delivery status.
- Improved CRM module mappings for follow-ups, insights, automation, cleaning, and integrations.
- Added an outbound email consent and team-action model that does not attempt to send before approval.

## Continuous-cycle behavior

The cycle is scheduled daily in `vercel.json` and can also be run manually from the authenticated CRM dashboard.

The data loop is now:

Website/submission activity → Supabase CRM tables → cleaning/qualification → AI or deterministic recommendations → human approval → team task → engagement tracking → reassessment → next action.

## Manual, automated, and mock status

### Automated

- Submission storage
- Contact upsert
- Funnel event storage
- Groq lead analysis with fallback
- Duplicate acknowledgment-email suppression
- Spam suppression
- CRM cycle qualification
- Team-task creation
- Signed engagement webhook intake
- Dashboard live counts

### Manual

- CRM login and session management
- Recommendation approval or dismissal
- Task start and completion
- Cleaning restoration
- Personalized follow-up composition and delivery
- Outreach provider configuration

### Missing or external

- Constant Contact API and response tracking
- Google Analytics Data API reporting
- CoachAccountable API connection
- Email provider open/click/reply webhooks
- Real-time provider delivery events
- Coaching delivery and accountability, intentionally excluded

## Safeguards

- Turnstile protects public form submissions.
- Spam probability blocks follow-up email when it reaches the existing threshold.
- Transactional emails use idempotency keys.
- CRM cycle creates recommendations and tasks but does not send personalized marketing email.
- Human approval is required for follow-up actions.
- The circular cycle has no destructive contact deletion.
- Exact email duplicates are flagged rather than silently merged.

## Testing

The project test suite includes:

- CRM cycle source and route coverage.
- Signed provider-neutral email webhook coverage.
- Existing submission, CTA, and CRM route tests.

Verification completed:

- TypeScript typecheck passed.
- ESLint passed with no source errors; four existing warnings remain in `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`.
- Test suite passed 19/19.
- Production build passed and generated the CRM cycle, CRM actions, and signed email-events routes.

Safe test data may use a Supabase test email or CRM test contact. The cycle is read/qualification-oriented and does not send a personalized email. Existing transactional submission routes are not to be used with real customer addresses for safe testing.

## Latest CRM fixes

- CRM journey navigation and CRM journey module were removed; the old CRM journey route redirects to analytics.
- CRM timestamps use readable dates and times.
- CRM pages now use a consistent blue, black, and white palette.
- CRM navigation styles are consistent across every module, including Settings, Automation, Cleaning, and follow-up pages.
- Data cleaning now scans canonical CRM source tables, normalizes valid contacts, removes malformed/placeholder emails, removes exact submission duplicates, and removes suspicious spam/link records.
- AI intelligence now scans `crm_contacts`, `lead_submissions`, `funnel_events`, `crm_outreach`, email deliveries, team tasks, and recommendations. It does not depend on the AI insight table being populated first.
- If Groq is unavailable, the AI page provides deterministic findings calculated from real CRM data instead of pretending AI is connected.
- Analytics now displays event and page summaries rather than raw customer journey activity.
- The failing Constant Contact browser tracker script was removed; no CRM API tracking is claimed until provider integration is configured.
- CRM journey functionality was removed from navigation and module routing.
- Analytics displays readable event/page summaries rather than raw customer journey activity.
- Data cleaning scans every canonical CRM table and removes malformed, duplicate, placeholder, and suspicious entries deterministically.
- AI analysis uses real canonical CRM source tables; deterministic verified findings remain available without Groq.

## Outstanding items

- Configure `CRON_SECRET` and redeploy to authorize the Vercel scheduled cycle.
- Configure `CRM_EMAIL_WEBHOOK_SECRET` and the SMTP/provider webhook to send signed open/click/reply events.
- Apply the CRM migration that adds outreach engagement columns.
- Decide which SMTP or Constant Contact provider will provide reply/engagement webhooks.
- Connect CoachAccountable only for handoff, not CRM duplication.
- Provide real consent and suppression sources for any future marketing follow-up automation.

## Functional verdict

The complete local application cycle is functional for data collection, cleaning, qualification, recommendations, human approval, team next actions, and engagement webhook ingestion. It is not yet fully end-to-end without external email-provider webhook configuration. Real personalized follow-up delivery should remain blocked until approval and consent/provider integration are explicitly configured.
