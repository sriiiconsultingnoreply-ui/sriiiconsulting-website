<style>
/* Presentation-focused styles (applies when rendered to HTML) */
body { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; line-height:1.45; color: #0b1220; }
.hero { display:flex; gap:1rem; align-items:center; margin: .5rem 0 1.25rem 0; }
.kpi { display:flex; gap:1rem; flex-wrap:wrap; }
.card { background:#fff; border:1px solid #e6eef8; border-radius:8px; padding:12px 14px; box-shadow:0 6px 18px rgba(11,18,32,0.04); min-width:160px }
.card .label { color:#6b7280; font-size:12px; margin-bottom:6px }
.card .value { font-weight:700; font-size:20px; color:#032b5c }
.trend { color:#0b6b37; font-weight:700 }
table.metrics { border-collapse:collapse; width:100%; margin:8px 0; }
table.metrics th, table.metrics td { padding:8px 10px; border:1px solid #eef6ff; text-align:left }
table.metrics th { background:#f3f9ff; color:#05263b }
.note { background:#fff8e6; border-left:4px solid #ffb020; padding:10px; margin:8px 0; }
.section { margin-top:18px }
.muted { color:#55606a }
.owners { font-size:13px }
</style>

# July 2026 Website Metrics — Full Report

**Reporting period:** July 2026 — monthly snapshot (Vercel Analytics + Google Search Console). This document is formatted for presentation handouts and slide copy.

---

## Executive Summary

July 2026: sessions increased while organic search and on-site engagement softened.

- Visitors: 351 (+23% vs June)
- Pageviews: 639 (+8% vs June)
- Bounce rate: 76% (worse)
- GSC: 6 clicks / 395 impressions (CTR ~1.5%, avg position ~19.3)

Summary: Growth came from referrals/social; search visibility and conversion instrumentation need attention.

---

## Snapshot — Key KPIs (slide-ready)

<div class="hero">
	<div class="kpi">
		<div class="card"><div class="label">Visitors (sessions)</div><div class="value">351</div></div>
		<div class="card"><div class="label">Pageviews</div><div class="value">639</div></div>
		<div class="card"><div class="label">Bounce rate</div><div class="value">76%</div></div>
		<div class="card"><div class="label">GSC clicks / impressions</div><div class="value">6 / 395</div></div>
		<div class="card"><div class="label">Avg GSC position</div><div class="value">19.3</div></div>
	</div>
</div>

Use the above as the single-slide summary: traffic up, search & engagement down.

---

## Month-over-month comparison (July vs June)

<table class="metrics" aria-label="Month over month">
	<thead>
		<tr><th>Metric</th><th>July</th><th>June</th><th>Delta</th></tr>
	</thead>
	<tbody>
		<tr><td>Visitors (sessions)</td><td>351</td><td>286</td><td class="trend">+65 (+23%)</td></tr>
		<tr><td>Pageviews</td><td>639</td><td>591</td><td class="trend">+48 (+8%)</td></tr>
		<tr><td>Bounce rate</td><td>76%</td><td>71%</td><td style="color:#b91c1c">+5pp (worse)</td></tr>
		<tr><td>GSC clicks</td><td>6</td><td>~9</td><td style="color:#b91c1c">-33%</td></tr>
		<tr><td>GSC impressions</td><td>395</td><td>~680</td><td style="color:#b91c1c">-42%</td></tr>
	</tbody>
</table>

Notes: Vercel measures overall site sessions; GSC reports search-origin clicks only. Small windows can create noisy month-to-month changes.

---

## Top pages & landing behavior (high-level)

| Page (path) | GSC clicks | Notes |
|---|---:|---|
| / (Home) | 4 | Primary landing page — highest visits and impressions |
| /about-us | 1 | Strong impressions; low clicks |
| /knowledge-hub | 1 | Important content hub; SEO opportunity |
| /sbap (Side Business Action Plan) | — | High referral interest; conversion candidate |
| /fifa-airbnb-referral | — | Referral-driven traffic spike (partner/viral) |

Implication: prioritize homepage + flagship pages for snippet improvements and conversion CTAs.

---

## Traffic sources & geography (what drove growth)

- Top referrers: Facebook (l.facebook.com / m.facebook.com), EduLnk (partner), organic Google (smaller share)
- Geography (sample): US ~40%, Singapore ~25%, South Africa ~9%, Vietnam ~5%
- Device mix: Desktop-dominant (~72%) — maintain strong desktop UX while ensuring mobile CTAs work.

---

## Engagement & conversion signals

<div class="note">Bounce rate rose to 76% — many sessions did not progress beyond a single page. Conversion instrumentation is incomplete for July; event tracking is required to report conversion rates by channel.</div>

Immediate instrumentation (high priority): track `contact_submit`, `booking_click`, `sbap_save`, `sbap_complete` so conversions appear in next-month reports.

---

## Search performance & SEO opportunities

- Low clicks (6) vs impressions (395) — average position ~19.3; many pages sit on page 2.
- Query mix: branded + long-tail ("sriii", "side hustle hub", "business coaching Philadelphia").

Priority SEO actions:

1. Update title tags & meta descriptions for: `/`, `/about-us`, `/knowledge-hub`, `/services`, `/accelerator-course` (improve CTR).
2. Add structured data where applicable: Organization, BreadcrumbList, Article/FAQ.
3. Publish 2 targeted Knowledge Hub posts (keyword-focused) and add internal links to flagship pages.

---

## Insights & interpretation

1. Growth came from referrals/social rather than organic search.
2. Increased bounce rate suggests mismatch between referrer intent and landing content — test hero messaging/CTAs.
3. Improve on-page SEO + content cadence to move prioritized pages into page 1 (positions < 10).
4. Desktop-heavy audience: optimize desktop funnels for high-value conversions; keep mobile testing ongoing.

---

## Recommendations & prioritized next steps

Immediate (0–2 weeks)

- A1 — Update meta titles & descriptions for top 5 pages. Owner: Content. ETA: 1 week.
- A2 — Add above-the-fold CTA linking to SBAP/contact on homepage & knowledge-hub. Owner: Product / Dev. ETA: 1 week.
- A3 — Instrument core conversion events (`contact_submit`, `booking_click`, `sbap_save`, `sbap_complete`). Owner: Dev / Analytics. ETA: 2 weeks.

Short (2–6 weeks)

- B1 — Publish 2 SEO-focused Knowledge Hub posts and internal linking. Owner: Content. ETA: 3–4 weeks.
- B2 — A/B test homepage hero message/CTA to reduce bounce. Owner: Growth. ETA: 4–6 weeks.

Medium (6–12 weeks)

- C1 — Technical performance audit (Lighthouse) and LCP/CLS fixes. Owner: Dev. ETA: 6–12 weeks.

---

## Targets — August baseline

- Visitors: +10–15% → 386–403
- Pageviews per session: +10%
- Bounce rate: <65% (target)
- GSC clicks: 6 → 20+
- Avg position: 19.3 → <12 for prioritized pages

---

## Appendix — raw numbers & notes

- Data sources: Vercel Analytics (sessions, pageviews, referrers, device, geo) and Google Search Console (search clicks, impressions, CTR, avg position).
- July (Vercel): visitors 351, pageviews 639, bounce rate 76%.
- June (Vercel snapshot): visitors 286, pageviews 591, bounce rate 71%.
- GSC July snapshot: clicks 6, impressions 395, CTR ~1.5%, avg position 19.3.

Limitations: CRM/internal event data (Supabase) contain richer funnel signals; July conversion counts are not available in site-level snapshots used here. Small sample sizes can be noisy — prefer multi-week baselines.

---

Next steps I can take for you:

- Generate a PDF export of this report and attach it.
- Convert into a single-slide summary for presentation.
- Produce suggested title/meta description updates for the top 5 pages now.

File: [docs/july-2026-metrics.md](docs/july-2026-metrics.md)
