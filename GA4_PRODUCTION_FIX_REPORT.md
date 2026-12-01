# GA4 Production Fix Report

## Existing source correction

- Development application uses `G-P1DNDGG9YP`.
- The obsolete `G-00RB9ZSJYB` reference remains only in prior historical report/test references; it is absent from active application code.
- Consent Mode defaults denied.
- Manual page views avoid automatic/manual duplication.
- Vercel and Constant Contact trackers are active application components.

## Live production mismatch

The deployed live site still contains `G-00RB9ZSJYB`. This workspace is not deployed.

The production stream verified in GA4 is `G-P1DNDGG9YP`.

## Stream findings

- Canonical stream: `https://sriiiconsulting.org`, stream ID `4767101488`, measurement ID `G-P1DNDGG9YP`.
- www stream: `www.sriiiconsulting.org`, stream ID `3879363168`, measurement ID `G-MJWC3SCFZM`.
- www returned 403 during verification, so a redirect could not be verified.
- Neither stream had received data in the past 48 hours.

## Event status

- `generate_lead`: implemented for successful contact, booking and accelerator paths.
- `booking_request`: implemented after successful booking response.
- `assessment_complete`: implemented after assessment completion.
- `newsletter_signup`: implemented after successful consented signup.
- `accelerator_signup`: implemented after successful accelerator submission.
- `contact_form_submit`: implemented after successful contact response.
- Page views and CTA/resource events: implemented.

All conversion event receipt remains unverified in GA4 because live traffic is absent or deployment is not updated.

## Deployment requirement

Deploy the development application to the canonical domain and verify realtime reports. No DNS or GA4 configuration change was made.
