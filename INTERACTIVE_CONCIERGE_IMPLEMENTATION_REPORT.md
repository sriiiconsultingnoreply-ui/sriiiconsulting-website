# Interactive Concierge Implementation Report

## Creative direction

The concierge is a premium illustrated business guide rather than a chatbot character. It uses a professional suit-inspired avatar, a subtle hand-pointing gesture, animated speech card, restrained blue/green/yellow accents, and smooth page guidance. It complements the existing Coach Sam chat instead of competing with it.

## Character design

The guide is built from lightweight CSS shapes and animation, so it has no stock photograph, no large image payload, and no runtime asset dependency. Its presence is expressive without appearing childish.

## Visitor journeys

- Business idea: readiness check, resource library, coaching consultation.
- Existing side hustle: accelerator and business coaching.
- Established business: business coaching and accelerator.
- Needs direction: focused follow-up choices, predefined navigation, and optional Groq context.

## Navigation behavior

The concierge:

- Opens once after a short welcome delay on the homepage.
- Uses session storage to remember the selected journey and current step.
- Scrolls to and highlights relevant page elements.
- Supports back, skip, restart, close, and a launcher reopen control.
- Navigates with the existing Next.js router and preserves all routes and forms.

## Desktop and mobile

Desktop: the concierge sits in the lower-left, while Coach Sam remains in the lower-right. On mobile: the concierge uses a compact bottom-width panel and Coach Sam is hidden while the concierge is open.

## AI integration

The direction journey has predefined route recommendations and never depends on AI for navigation. An optional Groq follow-up endpoint can add contextual wording. If Groq or the network is unavailable, the predefined route remains intact.

## Analytics

The implementation tracks concierge opened, welcome interaction, visitor category selected, journey started/completed, destination highlighted, recommended CTA clicked, tour skipped, and tour abandoned. Events contain category and destination metadata only, never form or personal information.

## Accessibility

The panel has a dialog label, keyboard-operable controls, live-region content, visible progress, and Back/Skip/Restart/Close actions. Reduced-motion settings disable character and highlight animation.

## Performance

The character is CSS-only and the concierge loads with no new npm dependency or image request. It does not auto-run AI calls or create layout shifts.

## Turnstile deployment fix

Turnstile script loading now requests Cloudflare's explicit render API. Verification accepts the canonical production hostname and optional configured hostnames, with `NEXT_PUBLIC_SITE_URL` as a production fallback. A non-secret `/api/turnstile-status` diagnostics route reports whether server secret and public site key are configured.

Deployment operators must set both Cloudflare variables in the Vercel production environment and register the exact production domains in the Cloudflare Turnstile widget:

- `TURNSTILE_SECRET`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_HOSTNAMES=sriiiconsulting.org,www.sriiiconsulting.org`
- `NEXT_PUBLIC_SITE_URL=https://sriiiconsulting.org`

After changing Vercel environment variables, redeploy so the public site-key value is baked into the production bundle.

## Testing

Use the project commands below:

- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run build`

Verification completed:

- TypeScript typecheck: passed.
- ESLint: passed with four existing warnings in `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`; no project source errors.
- Node tests: 15 passed.
- Production build: passed, including all public pages and concierge/Turnstile API routes.
