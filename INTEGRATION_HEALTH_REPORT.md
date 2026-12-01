# Integration Health Report

## Supabase

Status: Configured locally and existing core CRM tables were reachable.

Missing deployed tables:
- `automation_email_deliveries`
- `automation_runs`
- `crm_cleaning_actions`

The migration is prepared but not applied.

## Groq

Status: Configured in local environment.

Fallback is implemented if credentials or provider requests fail.

## SMTP

Status: Configured locally.

Sender: `noreply@sriiiconsulting.org`

Safe test recipient delivery is not yet complete.

## CoachAccountable

Status: Credentials/configuration present, direct booking confirmation not runtime verified.

## Constant Contact

Status: Consent-gated tracking snippet is implemented.

Marketing API/subscriber API connection is not implemented.

## Stripe

Status: Environment values exist; checkout/webhook behavior requires credential and synthetic test verification.

## Thinkific

Status: Not connected.

## Google Analytics

Status: Browser implementation and MCP read access operational.

Property: `325907782`

Production measurement ID: `G-P1DNDGG9YP`

GA4 reports currently show zero incoming activity.

## Vercel Analytics

Status: Implemented through `@vercel/analytics`.

Production reception requires deployment.

## Vercel Speed Insights

Status: Implemented through `@vercel/speed-insights`.

Production reception requires deployment.
