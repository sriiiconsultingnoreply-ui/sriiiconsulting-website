## Stripe Webhook Setup (Supabase Edge Functions)

This repo now uses two Supabase Edge Functions:

- `create-stripe-checkout` -> creates Stripe Checkout sessions from `/enroll`
- `stripe-webhook` -> verifies Stripe webhook signatures and relays paid events to Next API

### 1) Deploy functions

```bash
supabase functions deploy create-stripe-checkout
supabase functions deploy stripe-webhook
```

### 2) Set secrets in Supabase

```bash
supabase secrets set STRIPE_SECRET_KEY=sk_live_xxx
supabase secrets set STRIPE_PRICE_ID=price_xxx
supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_xxx
supabase secrets set NEXT_STRIPE_WEBHOOK_RELAY_URL=https://your-site.com/api/payments/stripe/webhook
supabase secrets set STRIPE_WEBHOOK_SHARED_SECRET=your_random_shared_secret
```

### 3) Configure Stripe webhook endpoint

In Stripe Dashboard -> Developers -> Webhooks:

- Endpoint URL: `https://YOUR_PROJECT_REF.functions.supabase.co/stripe-webhook`
- Events:
  - `checkout.session.completed`
  - `checkout.session.async_payment_succeeded`

Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.

### 4) Configure Next app env

Set in your Next runtime env:

- `NEXT_PUBLIC_SUPABASE_FUNCTIONS_URL=https://YOUR_PROJECT_REF.functions.supabase.co`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key`
- `STRIPE_WEBHOOK_SHARED_SECRET=same_value_as_supabase_secret`

When Stripe marks a session paid, webhook relay posts to
`/api/payments/stripe/webhook`, which records lead + funnel payment events.
