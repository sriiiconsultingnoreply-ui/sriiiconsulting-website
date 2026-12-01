# SriiiConsulting Creative Transformation and Analytics

## GA4

- Browser Measurement ID: `G-P1DNDGG9YP` (verified on the `https://sriiiconsulting.org` GA4 web stream)
- App Router page-view tracking uses the active route and excludes duplicate automatic page views.
- UTM, GCLID and FBCLID attribution is captured in session storage.
- Consent Mode defaults to denied and uses an on-page privacy choice.
- No names, email addresses, phone numbers or form content are sent to GA4.
- Browser events cover CTA interactions, contact submissions, booking requests, newsletter subscriptions, assessment starts/completions, resource downloads and accelerator applications.

## Vercel

- `@vercel/analytics` is installed and mounted globally.
- `@vercel/speed-insights` is installed and mounted globally.

## CRM analytics

- Supabase metrics remain separate from GA4 and Vercel metrics.
- GA4 Data API reporting is not available without property credentials and service access.
- The CRM clearly identifies unavailable data rather than fabricating analytics.

## Public website

- Homepage received an editorial, movement-oriented redesign.
- The logo now appears beside the “Work smarter. Not harder.” brand line.
- Smart Hustle assessment appears in the More dropdown.
- Shorty, About and Airbnb remain available in desktop and mobile navigation.
- Public pages use a coherent blue, navy and editorial visual system.
- The global Coach Sam chatbot remains available in a compact bottom-right launcher.
- Section spacing, mobile layouts and reduced-motion behavior were improved.

## CRM

- Added a distinctive SriiiConsulting navigation shell.
- Added responsive desktop and mobile CRM navigation.
- Executive dashboard now separates metrics, verified observations and available actions.
- Module routes cover contacts, enquiries, bookings, journeys, analytics, resources, AI intelligence, follow-ups, reports, automation, cleaning, integrations and settings.
- CRM records and counts come only from Supabase; unavailable data is shown honestly.

## Validation

- Tests: 8 passed.
- TypeScript: passed.
- ESLint: passed.
- Production build: passed.
- Public key routes returned HTTP 200.
- `/crm` returned the intended protected redirect.
- Sitemap and robots routes returned HTTP 200.
- No internal route links to the old website remain in active application source.

## Remaining credentials

- GA4 Data API property/service credentials are required for server-side historical reporting.
- GA4 and Vercel browser analytics require deployment and live consent testing.
- Google Search Console verification and sitemap submission remain deployment steps.
- Constant Contact, Stripe, Thinkific and direct CoachAccountable scheduling remain separate integration approvals.
