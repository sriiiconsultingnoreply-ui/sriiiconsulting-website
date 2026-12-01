# Production Readiness Report

## Passed

- Tests: 11 passed.
- TypeScript: passed.
- ESLint: passed.
- Production build: passed.
- Public route invalid-input probes rejected with 400.
- CRM routes require auth and return 307/401.
- CRM AI and integration-health APIs require auth.
- SBAP fallback returned safely.
- Legacy email address removed from active source.
- Migration contains no destructive SQL.
- No production data or DNS was changed.

## Blocking deployment items

1. Apply `20261201_automation_automation_center.sql` after approval.
2. Deploy the new application to the canonical domain.
3. Replace the live old site's `G-00RB9ZSJYB` implementation with `G-P1DNDGG9YP`.
4. Verify canonical/wwww hosting behavior.
5. Complete SMTP safe-recipient delivery test.
6. Confirm Reply-To and internal team mailbox.
7. Supply/verify GA4 Data API credentials for CRM reporting.
8. Enable Google key events manually after real events are received.
9. Confirm CoachAccountable and Constant Contact API requirements.

## Security

- MCP and GA4 remain read-only.
- Groq and Supabase secrets remain server-side.
- CRM auth is signed HTTP-only.
- Public forms use validation, honeypots and targeted limits.
- Marketing requires newsletter consent.

## Go/no-go

Application source is ready for a controlled deployment. Live production GA4, migration deployment and external email/scheduling verification remain uncompleted.
