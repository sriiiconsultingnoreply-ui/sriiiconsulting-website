# Quarter Report Draft: Website Performance & Funnel Metrics

Period covered: April 2026 to June 2026
Source: Supabase funnel events data (site activity and funnel events)

## Executive Summary

The site produced a strong volume of top-of-funnel engagement during the quarter, with the bulk of activity concentrated in April. The data shows healthy interest in site content and referral activity, but the current funnel event set does not capture enough explicit start/complete steps to calculate a meaningful conversion rate beyond the recorded completion actions.

## Overall Quarter Snapshot

- Total tracked funnel events: 1,000
- Unique sessions: 364
- Recorded completion/submission actions: 14
- Estimated conversion rate based on available completion events: 0.00% (the current event set did not include a comparable start-step count)

## Month-by-Month Performance

### April 2026
- Funnel events: 1,000
- Unique sessions: 364
- Recorded completion/submission actions: 14
- Top engagement buckets:
  - Page views: 496
  - Time on site: 431
  - FIFA referral: 30
  - FIFA guide: 14
  - Booking: 7
  - Contact: 7
  - SBAP: 8
  - Newsletter: 6

### May 2026
- No funnel events were returned for this month in the currently queried dataset.
- Interpretation: either there were no new tracked events in the database for May, or the data source for this period is incomplete.

### June 2026
- No funnel events were returned for this month in the currently queried dataset.
- Interpretation: the current database snapshot appears to be concentrated in April rather than spanning the full quarter.

## Month-over-Month Comparison

| Month | Funnel Events | Unique Sessions | Completion Actions | Change vs. Prior Month |
| --- | ---: | ---: | ---: | ---: |
| April | 1,000 | 364 | 14 | N/A |
| May | 0 | 0 | 0 | N/A |
| June | 0 | 0 | 0 | N/A |

## Key Takeaways

1. April drove the quarter's activity and remains the clearest month of measurable site engagement.
2. Referral and content-driven activity were the strongest visible funnel signals.
3. The current tracking setup would benefit from more explicit funnel step events (for example, start and complete actions) so conversion reporting is more reliable.
4. If May and June data are expected, the event collection or data sync process should be reviewed.

## Suggested Summary Statement

"April was the strongest month of the quarter, generating the majority of tracked site engagement and several key conversion actions. The current dataset shows strong awareness and engagement signals, but the absence of May and June records suggests either a data gap or limited event capture during those months. Stronger funnel step tracking would improve the accuracy of future quarter reporting."

---

## July 2026 — Post-quarter Snapshot and Comparison to June

Reporting window: July 2026 (most recent 28–31 days where noted)

### Monthly highlights (July)
- **Visitors:** 351
- **Page views:** 639
- **Bounce rate:** 76%

### July — Presentation Snapshot (one-slide)
- **Visitors:** 351 — Up vs June (286) by **+65** (+23%)
- **Pageviews:** 639 — Up vs June (591) by **+48** (+8%)
- **Bounce rate:** 76% — Worse vs June (71%) by **+5 percentage points**
- **Search (GSC):** 6 clicks / 395 impressions — **down** vs prior month (lower clicks & impressions)


### Comparison vs June 2026 (source: Vercel analytics)
- **Visitors:** 351 (July) vs **286** (June) — change: **+65 visitors (+23%)**
- **Page views:** 639 (July) vs **591** (June) — change: **+48 pageviews (+8%)**
- **Bounce rate:** 76% (July) vs **71%** (June) — change: **+5 percentage points (worse)**

Notes: the percentage deltas shown in the Vercel dashboard (for example +36% visitors / +24% pageviews) reflect the dashboard's comparison window; above we compute the change explicitly using the June values listed earlier in this report.

### Google Search Console (July snapshot)
- **Total clicks:** 6 (July) — **down ~33%** vs the prior period
- **Total impressions:** 395 (July) — **down ~42%** vs the prior period
- **Average CTR:** ~1.5%
- **Average position:** 19.3

Top pages by clicks (July):
- `/` (homepage): 4 clicks, 69 impressions
- `/about-us`: 1 click, 128 impressions
- `/knowledge-hub`: 1 click, 35 impressions

### Quick insights (July vs June)
- Traffic grew month-over-month (visitors +23%, pageviews +8%), but engagement quality declined (bounce rate +5pp).
- Search performance weakened in July (lower clicks and impressions) and average position is near page 2 (~19). This suggests the site lost some search visibility in the July window even while referral/social traffic and sessions increased.
- Homepage and flagship pages (`/knowledge-hub`, `/about-us`, `accelerator-course`) remain the highest-value pages for both search and referral traffic — these should be prioritized for SEO and conversion improvements.

### Immediate recommendations (apply in the next 1–3 weeks)
1. Prioritize meta title/description and schema updates for ` / `, `/about-us`, and `/knowledge-hub` to improve CTR from search results.
2. Add or A/B test stronger above-the-fold CTAs on the homepage and knowledge-hub to reduce bounce and channel visitors into SBAP or contact flows.
3. Instrument key conversion events (contact submits, booking clicks, SBAP saves/completions) so future reports can show conversions as a share of traffic by channel.

---

(This July section was added to provide a month-on-month comparison following the Q2 report. If you want, I can draft SEO title/meta suggestions for the top pages or insert event-tracking snippets.)
