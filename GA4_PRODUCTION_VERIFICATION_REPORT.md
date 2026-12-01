# SriiiConsulting GA4 Production Verification Report

## Verified configuration

- GA4 account: SriiiConsulting
- Account ID: `195323445`
- Property: `www.sriiiconsulting.org - GA4`
- Property ID: `325907782`
- Property timezone: `America/Los_Angeles`
- Verified production web stream:
  - URL: `https://sriiiconsulting.org`
  - Stream ID: `4767101488`
  - Measurement ID: `G-P1DNDGG9YP`
- Additional verified www stream:
  - URL: `www.sriiiconsulting.org`
  - Stream ID: `3879363168`
  - Measurement ID: `G-MJWC3SCFZM`

## Live production verification

The live `https://sriiiconsulting.org` site currently serves the old implementation and contains `G-00RB9ZSJYB`.

The new development application contains `G-P1DNDGG9YP` and has not been deployed to the production domain.

`https://www.sriiiconsulting.org` returned HTTP 403 during verification. No canonical www redirect was verified.

## Tracking implementation status

The development application:

- Loads `G-P1DNDGG9YP`.
- Initialises Consent Mode with analytics denied by default.
- Sends manual page views only after analytics consent is granted.
- Uses `send_page_view:false` to avoid automatic plus manual page-view duplication.
- Routes App Router navigation through a path-based page-view event.
- Includes UTM, GCLID and FBCLID attribution values only after consent.
- Sends no names, emails, phone numbers or form contents in GA4 event parameters.
- Loads Vercel Analytics and Vercel Speed Insights.
- Loads Constant Contact tracking only after analytics consent is granted.

## Conversion event implementation

| Event | Implementation trigger | Status |
|---|---|---|
| `generate_lead` | Successful contact, booking and accelerator actions | Implemented in source; not received/confirmed by GA4 |
| `booking_request` | Successful booking API response | Implemented in source; not received/confirmed by GA4 |
| `assessment_complete` | Assessment completion | Implemented in source; not received/confirmed by GA4 |
| `newsletter_signup` | Successful consented newsletter API response | Implemented in source; not received/confirmed by GA4 |
| `accelerator_signup` | Successful accelerator application response | Implemented in source; not received/confirmed by GA4 |
| `contact_form_submit` | Successful contact API response | Implemented in source; not received/confirmed by GA4 |

Each successful action triggers once in the success branch. It is not triggered on validation or failed API responses.

No personal form values are included in these event parameters.

GA4 MCP reports currently show no incoming rows or realtime users. These events must not be marked as key events until received and verified in GA4.

## MCP reporting results

- Realtime report: accessible; no active users.
- 7-day report: accessible; no rows returned.
- Property details: accessible.
- Account summaries: accessible.
- Key events: only `purchase` is currently configured.
- No custom Sriii conversion key events were found.

No reporting is being fabricated. Zero rows are consistent with development-site-only activity and the live domain still running old tracking.

## CRM analytics readiness

Available:

- Supabase contact, lead, booking, journey and funnel event counts.
- CRM modules for contacts, enquiries, bookings, journeys, downloads and automation.
- AI analysis based on verified Supabase records.

Unavailable until credentials/deployment:

- GA4 Data API historical reporting in the CRM.
- Real GA4 visitors, acquisition, landing pages and conversion metrics.
- Vercel Core Web Vitals reporting in the CRM.

Zero CRM values must not be interpreted as zero until the deployed event pipeline is active.

## CRM migration status

Three automation tables were missing from the deployed schema:

- `automation_email_deliveries`
- `automation_runs`
- `crm_cleaning_actions`

Migration file:

- [20261201_automation_automation_center.sql](/C:/Users/User/Documents/sriiiconsulting-website/supabase/migrations/20261201_automation_automation_center.sql)

It adds these tables plus AI recommendations, approval queue, communication consent and contact merge audit support.

The migration is not applied to production. Existing data and configuration were not modified.

## Stream recommendation

Use `G-P1DNDGG9YP` for the canonical `https://sriiiconsulting.org` domain after deployment.

The `G-MJWC3SCFZM` stream should remain unchanged until a verified www redirect or separate www tracking requirement is confirmed.

Do not delete either stream.

## Timezone

The property currently uses `America/Los_Angeles`. `America/New_York` is more appropriate for Philadelphia operations.

Changing timezone requires explicit approval because historical report boundaries and scheduled reporting may shift.

No timezone change was made.

## Manual GA4 settings required

After the new production build receives verified events:

- Mark `generate_lead` as a key event.
- Mark `booking_request` as a key event.
- Mark `assessment_complete` as a key event.
- Mark `newsletter_signup` as a key event.
- Mark `accelerator_signup` as a key event.
- Mark `contact_form_submit` as a key event.
- Optionally create one aggregate lead key event only after duplicate behavior is confirmed.

## Outstanding risks

- Live production domain has not received the new GA4 implementation.
- The live domain still uses `G-00RB9ZSJYB`.
- www redirect behavior is not verified.
- Consent banner is visible but consent-state behavior requires browser verification after deployment.
- GA4 reporting may remain zero until the new deployment is live and receives real activity.
- Supabase automation migration is prepared but not applied.
- CRM can operate from existing Supabase lead/contact/event tables.

## Removed address

No active `hello@sriiiconsulting.com` address remains in the application source. Public contact addresses now use `coach.reed@sriiiconsulting.org`.

## Vercel analytics

Vercel Analytics and Vercel Speed Insights are implemented in [layout.tsx](/C:/Users/User/Documents/sriiiconsulting-website/src/app/layout.tsx) and included in the production build.
