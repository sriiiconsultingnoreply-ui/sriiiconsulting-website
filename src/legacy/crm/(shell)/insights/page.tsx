import type { Metadata } from "next";
import Link from "next/link";

import { funnelBucketLabel, getFunnelStats } from "@/lib/funnel-store";

import funnelStyles from "../funnel/funnel.module.css";
import styles from "./insights.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Insights · CRM",
  robots: { index: false, follow: false },
};

type PageProps = {
  searchParams?: Promise<{ from?: string; to?: string }>;
};

function EmptyFunnel() {
  return <div className={funnelStyles.empty}>No tracked data yet.</div>;
}

function dateInputValue(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export default async function CrmInsightsPage({ searchParams }: PageProps) {
  const params = (await searchParams) || {};
  const now = new Date();
  const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const from = params.from || dateInputValue(currentMonthStart);
  const to = params.to || dateInputValue(now);

  const stats = await getFunnelStats({ from: from || undefined, to: to || undefined });

  const clearDatesHref = "/crm/insights";

  const topFunnels = Object.entries(stats.funnelCounts).sort((a, b) => b[1] - a[1]);
  const topEvents = Object.entries(stats.eventCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
  const keyFunnelSummary: Array<[string, number]> = Object.entries(stats.funnelCounts)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([k, n]) => [funnelBucketLabel(k), n]);
  const exportUrl = `/api/funnel/export${from || to ? `?${new URLSearchParams({ ...(from ? { from } : {}), ...(to ? { to } : {}) }).toString()}` : ""}`;
  const trendCols = Math.max(1, stats.trend.length);

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.heroKicker}>Tracking &amp; reporting</p>
        <h1 className={styles.heroTitle}>Insights</h1>
        <p className={styles.heroLead}>
          Website activity and conversion signals tracked directly from the site. The page opens to the current month;
          use the date filter to review another period.
        </p>
        <Link href="/crm" className={styles.heroBack}>
          ← CRM dashboard
        </Link>
        <nav className={styles.toc} aria-label="On this page">
          <a href="#site-funnel">Site funnel</a>
          <Link href="/crm/submissions">Form inbox</Link>
        </nav>
      </header>

      <section id="site-funnel" className={styles.funnelSection}>
        <div className={funnelStyles.inner}>
          <h2 className={styles.sectionH2}>Website activity &amp; conversions</h2>
          <p className={styles.sectionIntro}>
            These numbers are tracked directly by the website and stored for historical reporting. This view defaults to
            the current month and shows actions and sessions, not the full text of messages. For contact form copy and
            booking details, open the{" "}
            <Link href="/crm/submissions" className={funnelStyles.dashLink} style={{ display: "inline", margin: 0 }}>
              Form inbox
            </Link>
            .
          </p>

          <section className={funnelStyles.filterCard}>
            <form className={funnelStyles.filterForm} method="get">
              <div className={funnelStyles.field}>
                <label htmlFor="from">From</label>
                <input id="from" name="from" type="date" defaultValue={from} />
              </div>
              <div className={funnelStyles.field}>
                <label htmlFor="to">To</label>
                <input id="to" name="to" type="date" defaultValue={to} />
              </div>
              <button type="submit" className={funnelStyles.btnPrimary}>
                Apply range
              </button>
              <Link href={clearDatesHref} className={funnelStyles.btnGhost}>
                Clear dates
              </Link>
              <Link href={exportUrl} className={funnelStyles.btnExport}>
                Export CSV
              </Link>
            </form>
          </section>

          <section className={funnelStyles.pipeline}>
            {keyFunnelSummary.map(([label, count]) => (
              <div key={label} className={funnelStyles.pipe}>
                {label}
                <span className={funnelStyles.pipeCount}>{Number(count).toLocaleString()}</span>
              </div>
            ))}
          </section>

          <section className={funnelStyles.stats} aria-label="Website activity totals">
            <div className={funnelStyles.stat}>
              <div className={funnelStyles.statLabel}>Events in selected period</div>
              <div className={funnelStyles.statValue}>{stats.totals.totalEvents.toLocaleString()}</div>
            </div>
            <div className={funnelStyles.stat}>
              <div className={funnelStyles.statLabel}>Unique website sessions</div>
              <div className={funnelStyles.statValue}>{stats.totals.uniqueSessions.toLocaleString()}</div>
            </div>
            <div className={funnelStyles.stat}>
              <div className={funnelStyles.statLabel}>Tracked conversion rate*</div>
              <div className={funnelStyles.statValue}>{stats.totals.conversionRate.toFixed(1)}%</div>
            </div>
          </section>

          <p className={styles.metricNote}>
            *Calculated only when the selected period contains both tracked start and completion events. Form submissions
            are still counted in the event totals above.
          </p>

          <section className={funnelStyles.grid3}>
            <div className={funnelStyles.card}>
              <h3 className={funnelStyles.cardTitle}>Website actions</h3>
              {keyFunnelSummary.map(([name, count], i) => (
                <div key={`${name}-${i}`} className={funnelStyles.row}>
                  <span className={funnelStyles.rowLeft}>{name}</span>
                  <span className={funnelStyles.rowRight}>{Number(count).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className={funnelStyles.card}>
              <h3 className={funnelStyles.cardTitle}>Actions by category</h3>
              {topFunnels.length ? (
                topFunnels.map(([name, count]) => (
                  <div key={name} className={funnelStyles.row}>
                    <span className={funnelStyles.rowLeft}>{funnelBucketLabel(name)}</span>
                    <span className={funnelStyles.rowRight}>{count.toLocaleString()}</span>
                  </div>
                ))
              ) : (
                <EmptyFunnel />
              )}
            </div>

            <div className={funnelStyles.card}>
              <h3 className={funnelStyles.cardTitle}>Tracked event types</h3>
              {topEvents.length ? (
                topEvents.map(([name, count]) => (
                  <div key={name} className={funnelStyles.row}>
                    <span className={funnelStyles.rowLeftMono}>{name}</span>
                    <span className={funnelStyles.rowRight}>{count.toLocaleString()}</span>
                  </div>
                ))
              ) : (
                <EmptyFunnel />
              )}
            </div>
          </section>

          <section className={funnelStyles.trend}>
            <h3 className={funnelStyles.trendTitle}>Website activity by day</h3>
            <div
              className={funnelStyles.trendBars}
              style={{
                gridTemplateColumns: `repeat(${trendCols}, minmax(0, 1fr))`,
                display: "grid",
              }}
            >
              {stats.trend.map((d) => (
                <div key={d.day} className={funnelStyles.trendDay} title={`${d.day}: ${d.count}`}>
                  <div
                    className={funnelStyles.bar}
                    style={{
                      height: `${Math.max(8, Math.min(90, d.count * 8))}px`,
                      opacity: d.count ? 1 : 0.25,
                    }}
                  />
                  <div className={funnelStyles.trendLabel}>{d.day.slice(5)}</div>
                </div>
              ))}
            </div>
          </section>

          <section className={funnelStyles.recent}>
            <h3 className={funnelStyles.recentTitle}>Recent tracked activity</h3>
            {stats.recent.length ? (
              stats.recent.map((event) => (
                <div key={event.id} className={funnelStyles.eventRow}>
                  <div>
                    <div className={funnelStyles.eventName}>{event.name}</div>
                    <div className={funnelStyles.eventMeta}>
                      {event.page || "unknown page"} {event.sessionId ? `· ${event.sessionId}` : ""}
                    </div>
                  </div>
                  <div className={funnelStyles.eventTime}>{new Date(event.createdAt).toLocaleString()}</div>
                </div>
              ))
            ) : (
              <EmptyFunnel />
            )}
          </section>
        </div>
      </section>

    </main>
  );
}
