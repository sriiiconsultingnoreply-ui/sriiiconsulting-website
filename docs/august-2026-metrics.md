<style>
/* Presentation-focused styles (applies when rendered to HTML) */
body { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; line-height: 1.45; color: #0b1220; }
.hero { display: flex; gap: 1rem; align-items: center; margin: .5rem 0 1.25rem 0; }
.kpi { display: flex; gap: 1rem; flex-wrap: wrap; }
.card { background: #fff; border: 1px solid #e6eef8; border-radius: 8px; padding: 12px 14px; box-shadow: 0 6px 18px rgba(11,18,32,0.04); min-width: 160px; }
.card .label { color: #6b7280; font-size: 12px; margin-bottom: 6px; }
.card .value { font-weight: 700; font-size: 20px; color: #032b5c; }
.trend { color: #0b6b37; font-weight: 700; }
.warning { color: #b45309; font-weight: 700; }
.decline { color: #b91c1c; font-weight: 700; }
table.metrics { border-collapse: collapse; width: 100%; margin: 8px 0; }
table.metrics th, table.metrics td { padding: 8px 10px; border: 1px solid #eef6ff; text-align: left; }
table.metrics th { background: #f3f9ff; color: #05263b; }
.note { background: #fff8e6; border-left: 4px solid #ffb020; padding: 10px; margin: 8px 0; }
.answer { background: #eef8f4; border-left: 4px solid #16825d; padding: 12px 14px; margin: 12px 0; }
</style>

# August 2026 Website Metrics — Full Report

**Reporting period:** August 2026 snapshot. **Comparison period:** July 2026. **Sources:** Vercel Analytics and Google Search Console.

---

## Executive Conclusion

August performance presents a mixed picture: **reach declined materially, while engagement quality and search click efficiency improved**.

- Visitors fell from 351 to 140: **-211 (-60%)**.
- Pageviews fell from 639 to 270: **-369 (-58%)**.
- Bounce rate improved from 76% to 69%: **-7 percentage points**.
- Google Search clicks increased from 6 to 9: **+50%**.
- Search impressions decreased slightly from 395 to 379: **-4%**.
- Search CTR increased from approximately 1.5% to 2.4%: **+0.9 percentage points**.
- Average search position moved from 19.3 to 21.1: **weaker overall ranking position**.

<div class="answer"><strong>Management conclusion:</strong> The immediate business issue is insufficient qualified reach, not a fundamental failure of the website experience. The smaller August audience was more engaged, and search generated more clicks per impression. The priority is to restore traffic through stronger organic visibility and repeatable referral activity while protecting the improved bounce rate.</div>

---

## Snapshot — Key August KPIs

<div class="hero">
	<div class="kpi">
		<div class="card"><div class="label">Visitors</div><div class="value">140</div></div>
		<div class="card"><div class="label">Pageviews</div><div class="value">270</div></div>
		<div class="card"><div class="label">Bounce rate</div><div class="value">69%</div></div>
		<div class="card"><div class="label">GSC clicks / impressions</div><div class="value">9 / 379</div></div>
		<div class="card"><div class="label">Search CTR</div><div class="value">2.4%</div></div>
		<div class="card"><div class="label">Average position</div><div class="value">21.1</div></div>
	</div>
</div>

**Executive message:** August requires a traffic recovery plan. Engagement improved, but the current volume is not sufficient to support reliable lead generation.

---

## August vs July — Vercel website performance

<table class="metrics" aria-label="August versus July website performance">
	<thead>
		<tr><th>Metric</th><th>August</th><th>July</th><th>Change</th><th>What it means</th></tr>
	</thead>
	<tbody>
		<tr><td>Visitors</td><td>140</td><td>351</td><td class="decline">-211 (-60%)</td><td>Reach contracted significantly.</td></tr>
		<tr><td>Pageviews</td><td>270</td><td>639</td><td class="decline">-369 (-58%)</td><td>Less total content consumption.</td></tr>
		<tr><td>Bounce rate</td><td>69%</td><td>76%</td><td class="trend">-7pp (better)</td><td>August visitors were more likely to continue beyond the first page.</td></tr>
	</tbody>
</table>

### Executive interpretation

The fall in pageviews broadly matches the fall in visitors, rather than indicating a new collapse in engagement. Approximate pageviews per visitor remained similar: **1.93 in August vs 1.82 in July**. The evidence therefore points to a top-of-funnel acquisition problem: the site is retaining a reasonable proportion of visitors, but too few qualified visitors are arriving.

---

## Google Search Console — August performance

### Search overview

<table class="metrics" aria-label="August Google Search Console performance">
	<thead>
		<tr><th>Metric</th><th>August</th><th>July</th><th>Change</th><th>Reading</th></tr>
	</thead>
	<tbody>
		<tr><td>Total clicks</td><td>9</td><td>6</td><td class="trend">+50%</td><td>More searchers clicked through.</td></tr>
		<tr><td>Total impressions</td><td>379</td><td>395</td><td class="warning">-4%</td><td>Search visibility was broadly flat to slightly lower.</td></tr>
		<tr><td>Average CTR</td><td>2.4%</td><td>~1.5%</td><td class="trend">+0.9pp</td><td>Listings earned clicks more efficiently.</td></tr>
		<tr><td>Average position</td><td>21.1</td><td>19.3</td><td class="warning">+1.8 positions</td><td>Average ranking moved lower; many terms remain page 2 or beyond.</td></tr>
	</tbody>
</table>

<div class="answer"><strong>Search interpretation:</strong> Search click efficiency improved, but visibility remains limited. The site is receiving clicks when it appears, yet it is not ranking prominently or consistently across enough relevant searches. SEO investment should focus on expanding qualified impressions and moving priority pages from positions 11–30 toward page 1.</div>

### Top queries supplied

| Query | Clicks | Impressions | Average position |
|---|---:|---:|---:|
| sriii | 0 | 43 | 7.7 |
| side hustle course | 0 | 15 | 15.5 |
| sri consulting | 0 | 8 | 32.6 |
| side hustle accelerator | 0 | 7 | 7.4 |
| she's rich and recognized course | 0 | 6 | 21.7 |
| influence mastery training for service-based businesses | 0 | 6 | 53.7 |
| group influence mastery for service-based businesses near me | 0 | 6 | 94.2 |
| the side hustle accelerator | 0 | 5 | 5.4 |
| business coach Philadelphia | Not supplied | Not supplied | Not supplied |

**Query takeaway:** The supplied query detail shows visibility for branded and product-related terms, but no clicks within that subset. This indicates an opportunity to improve titles, descriptions, and message match. Non-branded service terms remain materially weaker, especially those ranking below position 30.

### Top pages supplied

| Page | Clicks | Impressions | Average position |
|---|---:|---:|---:|
| `/` | 7 | 88 | 8.2 |
| `/about-us` | 1 | 91 | 13.2 |
| `/accelerator-course` | 1 | 83 | 13.3 |
| `/services` | 0 | 63 | 27.2 |
| `/knowledge-hub` | 0 | 51 | 34.1 |
| `/impacts` | 0 | 33 | 46.8 |
| `/contact` | 0 | 32 | 5.5 |
| `/booking` | 0 | 11 | 8.4 |
| `/fifa-airbnb-referral` | 0 | 10 | 9.0 |
| `/shorty-business-action-plan` | 0 | 9 | 23.1 |

<div class="note"><strong>Data check:</strong> The supplied page-level impressions add to 471, while the Search Console overview shows 379 impressions. This usually means the page table and overview were copied from different date ranges, properties, filters, or report views. The click totals reconcile to 9. Confirm the date range and property before using page-level impressions for official reporting.</div>

**Page takeaway:** Organic search is highly concentrated in the homepage, which generated 7 of 9 supplied clicks. `/about-us` and `/accelerator-course` have meaningful visibility but need stronger click-through. `/services` and `/knowledge-hub` are visible but rank too low to generate clicks consistently. This concentration creates avoidable dependence on one page.

---

## Traffic sources, routes, geography, and devices

### Routes visited in Vercel

| Route | Visitors |
|---|---:|
| `/` | 76 |
| `/booking` | 20 |
| `/contact` | 20 |
| `/crm/login` | 11 |
| `/fifa-airbnb-referral` | 10 |
| `/services` | 8 |
| `/shorty-business-action-plan` | 8 |

The homepage accounted for approximately **54% of reported visitors** (76 of 140). Booking and contact each received 20 visitors, which is a useful signal of continued high-intent activity. Route counts are not additive because one visitor can appear on multiple routes.

### Referrers

- `61f3.edulnk.com`: 24 visitors
- `google.com`: 14 visitors
- `m.facebook.com`: 2 visitors
- `duckduckgo.com`: 1 visitor
- `facebook.com`: 1 visitor
- `l.facebook.com`: 1 visitor

EduLnk was the largest named referrer, while Google was the second-largest. The supplied referrer list accounts for 43 visitors; the remaining visitors are not identified in the provided breakdown.

### Geography

- United States: 60%
- South Africa: 16%
- Singapore: 4%
- Botswana: 3%
- Brazil: 2%
- Other / not listed: approximately 15%

### Devices

- Desktop: 78%
- Mobile: 22%
- Tablet: 1%

**Audience takeaway:** August traffic was primarily desktop and US-based, with South Africa as a meaningful secondary audience. The booking and contact journeys should be reviewed on both desktop and mobile, with desktop as the primary optimization focus given the audience mix.

---

## Business Implications

1. **Acquisition is the primary risk.** Visitors and pageviews declined by roughly 60%, reducing the pool available for enquiries, bookings, and conversions.
2. **The audience that arrived was comparatively healthier.** Bounce rate improved from 76% to 69%, while pageviews per visitor remained broadly stable.
3. **Search performance is efficient but too small.** Clicks rose from 6 to 9 and CTR reached 2.4%, but impressions declined and average position moved to 21.1.
4. **Organic performance is concentrated in one page.** The homepage generated 7 of 9 supplied clicks, leaving the business exposed to fluctuations in one URL.
5. **The strongest opportunity is non-branded discovery.** Branded terms perform better than service-oriented terms, which remain below page 1 in several cases.
6. **The immediate objective is recovery with quality preserved.** Increase qualified traffic through SEO and referrals without returning to the prior 76% bounce rate.
7. **Reporting governance must improve.** The page-level impression data does not reconcile with the overview total and should be standardized before it informs executive decisions.

---

## Management Priorities

### Immediate — 0 to 2 weeks

- **A1 — Establish one Search Console reporting standard.** Confirm property, date range, search type, and filters before publishing page-level data. Owner: Analytics / Owner.
- **A2 — Improve search conversion on priority pages.** Rewrite titles and descriptions for `/`, `/about-us`, and `/accelerator-course` around the queries already generating impressions. Owner: Content.
- **A3 — Protect high-intent journeys.** Review `/booking` and `/contact` on desktop and mobile, including page speed, form completion, and CTA visibility. Owner: Product / Dev.

### Short — 2 to 6 weeks

- **B1 — Build non-branded search visibility.** Publish or improve content for “side hustle course,” “side hustle accelerator,” “business coach Philadelphia,” and related service terms. Owner: Content.
- **B2 — Diversify organic entry points.** Improve `/services` and `/knowledge-hub`, add internal links from the homepage and relevant articles, and clarify the primary action on each page. Owner: Content / Dev.
- **B3 — Rebuild qualified referral traffic.** Review the EduLnk partnership and identify repeatable campaigns or partner links. Owner: Growth.

### Medium — 6 to 12 weeks

- **C1 — Connect traffic to business outcomes.** Report `contact_submit`, `booking_click`, `sbap_save`, and `sbap_complete` against visitors and landing pages. Owner: Dev / Analytics.
- **C2 — Recover volume without sacrificing quality.** Return to at least 250 monthly visitors while keeping bounce rate below 72%, then work toward the previous 351-visitor level.

---

## September measurement targets

- Visitors: recover from 140 to **250+**, with a path back to 350.
- Pageviews: recover from 270 to **450+**.
- Bounce rate: maintain **below 72%**.
- GSC clicks: grow from 9 to **15+**.
- GSC impressions: grow from 379 to **500+**.
- Search CTR: maintain **2.4% or higher**.
- Average position: improve from 21.1 to **below 18**, then toward page 1 for priority terms.
- Homepage dependence: increase clicks from pages beyond `/` so the homepage contributes less than 78% of organic clicks.

---

## Appendix — raw numbers and data notes

### Vercel August snapshot

- Visitors: 140
- Pageviews: 270
- Bounce rate: 69%
- Routes: `/` 76, `/booking` 20, `/contact` 20, `/crm/login` 11, `/fifa-airbnb-referral` 10, `/services` 8, `/shorty-business-action-plan` 8
- Referrers: `61f3.edulnk.com` 24, `google.com` 14, `m.facebook.com` 2, `duckduckgo.com` 1, `facebook.com` 1, `l.facebook.com` 1
- Countries: United States 60%, South Africa 16%, Singapore 4%, Botswana 3%, Brazil 2%
- Devices: Desktop 78%, Mobile 22%, Tablet 1%

### Google Search Console August snapshot

- Total clicks: 9
- Total impressions: 379
- Average CTR: 2.4%
- Average position: 21.1
- Top-page clicks: homepage 7, `/about-us` 1, `/accelerator-course` 1

### July comparison baseline

- Visitors: 351
- Pageviews: 639
- Bounce rate: 76%
- GSC clicks: 6
- GSC impressions: 395
- GSC CTR: approximately 1.5%
- GSC average position: 19.3

**Limitations:** The supplied August screenshot and tables may represent different Search Console date ranges or views. The top-page impression discrepancy should be resolved before using those impression values for a formal board or client report. No July-to-August conversion count is available because CRM event instrumentation is not yet included in the supplied data.

---

File: [docs/august-2026-metrics.md](docs/august-2026-metrics.md)
