import Link from "next/link";
import { redirect } from "next/navigation";
import { getCrmSession } from "@/lib/crm-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { CrmRecordActions } from "@/components/crm-record-actions";
import { CrmDataControls } from "@/components/crm-data-controls";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ module: string }>; searchParams?: Promise<{ q?: string }> };

const titles: Record<string, string> = {
  contacts: "Leads and Contacts",
  enquiries: "Website Enquiries",
  bookings: "Bookings and Appointments",
  analytics: "Website Analytics",
  resources: "Resource Downloads",
  insights: "AI Business Intelligence",
  "follow-ups": "Follow-up Management",
  reports: "Reports",
  integrations: "Integrations",
  settings: "Settings",
  automation: "Automation Centre",
  cleaning: "Data Cleaning",
};

function formatRow(row: Record<string, unknown>) {
  const readableDate = (value: unknown) => {
    if (typeof value !== "string" || !value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(date);
  };
  return [
    row.name,
    row.email,
    row.contact_email,
    row.status,
    row.priority,
    row.type,
    row.workflow,
    row.title,
    row.recommended_action,
    row.event_name,
    row.page,
    row.provider,
    readableDate(row.created_at),
  ].filter((value, index, values) => value !== undefined && value !== null && value !== "" && values.indexOf(value) === index).slice(0, 6);
}

export default async function CrmModulePage({ params, searchParams }: PageProps) {
  const session = await getCrmSession();
  if (!session) redirect("/crm/login");
  const { module } = await params;
  if (module === "journeys") redirect("/crm/analytics");
  const query = ((await searchParams)?.q || "").trim().toLowerCase();
  const title = titles[module] || "CRM Module";
  const supabase = getSupabaseAdmin();

  let rows: Record<string, unknown>[] = [];
  let unavailable = false;

  if (supabase) {
    try {
      let table = "";
      if (module === "contacts") table = "crm_contacts";
      if (module === "enquiries") table = "lead_submissions";
      if (module === "bookings") table = "lead_submissions";
      if (module === "analytics") table = "funnel_events";
      if (module === "resources") table = "funnel_events";
      if (module === "follow-ups") table = "crm_team_tasks";
      if (module === "insights") table = "crm_ai_insights";
      if (module === "automation") table = "automation_runs";
      if (module === "reports") table = "crm_analytics_reports";
      if (module === "integrations") table = "crm_integrations";
      if (module === "automation") table = "automation_runs";
      if (module === "cleaning") table = "crm_cleaning_actions";
      if (module === "settings") table = "";

      if (table) {
        let result;
        if (module === "enquiries") {
          result = await supabase.from(table).select("*").neq("type", "booking_request").order("created_at", { ascending: false }).limit(100);
        } else if (module === "bookings") {
          result = await supabase.from(table).select("*").eq("type", "booking_request").order("created_at", { ascending: false }).limit(100);
        } else if (module === "resources") {
          result = await supabase.from(table).select("*").eq("event_name", "resource_download").order("created_at", { ascending: false }).limit(100);
        } else {
          result = await supabase.from(table).select("*").order("created_at", { ascending: false }).limit(100);
        }
        if (result.error) unavailable = true;
        else rows = result.data || [];
      }
    } catch {
      unavailable = true;
    }
  } else {
    unavailable = true;
  }
  if (query) {
    rows = rows.filter((row) =>
      JSON.stringify(row).toLowerCase().includes(query),
    );
  }
  const analyticsEventCounts = module === "analytics"
    ? rows.reduce<Record<string, number>>((counts, row) => {
        const name = String(row.event_name || "unknown");
        counts[name] = (counts[name] || 0) + 1;
        return counts;
      }, {})
    : {};
  const analyticsPageCounts = module === "analytics"
    ? rows.reduce<Record<string, number>>((counts, row) => {
        const page = String(row.page || "/");
        counts[page] = (counts[page] || 0) + 1;
        return counts;
      }, {})
    : {};

  return (
    <main className="crm-page">
      <header className="crm-topbar">
        <div><span className="crm-kicker">SRIII CONSULTING · CRM</span><h1>{title}</h1></div>
        <Link className="crm-logout" href="/crm">Executive overview</Link>
      </header>
      {["contacts", "enquiries", "bookings", "follow-ups", "automation", "cleaning"].includes(module) && (
        <form className="crm-search" method="get">
          <input name="q" defaultValue={query} placeholder={`Search ${title.toLowerCase()}...`} />
          <button type="submit">Search</button>
        </form>
      )}
      {module === "cleaning" && (
        <section className="crm-section"><h2>Automatic data hygiene</h2><p>Scans CRM contacts, submissions, events, outreach, email deliveries, recommendations, and team tasks. Invalid and duplicate entries are removed deterministically; suspicious entries are quarantined or deleted by rule.</p><CrmDataControls mode="clean" /></section>
      )}
      {module === "insights" && (
        <section className="crm-section"><h2>Real CRM intelligence</h2><p>Scans canonical CRM source tables first, then adds Groq analysis when configured. If Groq is unavailable, verified deterministic findings remain available.</p><CrmDataControls mode="ai" /></section>
      )}

      {module === "settings" ? (
        <section className="crm-section">
          <h2>System status</h2>
          <div className="crm-module-grid">
            <article className="crm-module"><div><strong>Supabase</strong><span>{supabase ? "Configured" : "Unavailable"}</span></div></article>
            <article className="crm-module"><div><strong>Groq</strong><span>{process.env.GROQ_API_KEY && process.env.GROQ_MODEL ? "Configured" : "Unavailable"}</span></div></article>
            <article className="crm-module"><div><strong>SMTP</strong><span>{process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS ? "Configured" : "Unavailable"}</span></div></article>
            <article className="crm-module"><div><strong>Google Analytics</strong><span>{process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ? "Measurement configured; Data API credentials unavailable unless separately configured" : "Unavailable"}</span></div></article>
            <article className="crm-module"><div><strong>CoachAccountable</strong><span>{process.env.COACH_ACCOUNTABLE_API_ID && process.env.COACH_ACCOUNTABLE_API_KEY ? "Configured" : "Unavailable"}</span></div></article>
            <article className="crm-module"><div><strong>Constant Contact</strong><span>Not connected; no CRM email API or tracking in use</span></div></article>
          </div>
        </section>
      ) : module === "integrations" ? (
        <section className="crm-section">
          <h2>Integration health</h2>
          <div className="crm-module-grid">
            <article className="crm-module"><div><strong>Supabase</strong><span>{supabase ? "Configured" : "Unavailable"}</span></div></article>
            <article className="crm-module"><div><strong>Groq AI</strong><span>{process.env.GROQ_API_KEY && process.env.GROQ_MODEL ? "Configured" : "Not configured"}</span></div></article>
            <article className="crm-module"><div><strong>Transactional SMTP</strong><span>{process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS ? "Configured" : "Not configured"}</span></div></article>
            <article className="crm-module"><div><strong>CoachAccountable</strong><span>Not connected — coaching delivery remains external</span></div></article>
            <article className="crm-module"><div><strong>Google Analytics</strong><span>Browser measurement configured; CRM Data API not connected</span></div></article>
            <article className="crm-module"><div><strong>Constant Contact</strong><span>Not connected; API and reply tracking unavailable</span></div></article>
          </div>
        </section>
      ) : unavailable ? (
        <section className="crm-unavailable">
          <h2>Data unavailable</h2>
          <p>No live data is available for this module. This is not an empty or simulated result.</p>
        </section>
      ) : module === "analytics" ? (
        <section className="crm-section">
          <h2>Website analytics</h2>
          <div className="crm-analytics-grid">
            <article>
              <span>Tracked events</span>
              <strong>{rows.length.toLocaleString()}</strong>
            </article>
            {Object.entries(analyticsEventCounts).slice(0, 8).map(([name, count]) => (
              <article key={name}><span>{name.replace(/_/g, " ")}</span><strong>{count.toLocaleString()}</strong></article>
            ))}
          </div>
          <h3>Top pages</h3>
          <div className="crm-page-count-list">
            {Object.entries(analyticsPageCounts).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([page, count]) => (
              <div key={page}><span>{page}</span><strong>{count.toLocaleString()}</strong></div>
            ))}
          </div>
          {rows.length === 0 && <p className="crm-empty">No website event records are available.</p>}
        </section>
      ) : module === "insights" ? (
        <section className="crm-section">
          <h2>Latest verified intelligence</h2>
          {rows.length === 0 ? (
            <p className="crm-empty">No CRM analysis has been generated yet. Run the real-data analysis above.</p>
          ) : (
            <div className="crm-record-list">
              {rows.map((row, index) => (
                <article className="crm-record crm-insight-record" key={String(row.id || index)}>
                  <span>{String(row.type || "CRM analysis").replace(/_/g, " ")}</span>
                  <span>{typeof row.created_at === "string" ? new Intl.DateTimeFormat("en-US", { year:"numeric", month:"short", day:"numeric", hour:"numeric", minute:"2-digit" }).format(new Date(row.created_at)) : "Unknown time"}</span>
                  <p>{String(row.insight || "No insight text.")}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      ) : rows.length === 0 ? (
        <section className="crm-unavailable">
          <h2>No records found</h2>
          <p>The connected Supabase table returned no records.</p>
        </section>
      ) : (
        <section className="crm-section">
          <h2>Latest records</h2>
          <div className="crm-record-list">
            {rows.map((row, index) => (
              <article className="crm-record" key={String(row.id || row.email || index)}>
                {formatRow(row).map((value, valueIndex) => (
                  <span key={valueIndex}>{String(value)}</span>
                ))}
                {module === "contacts" && typeof row.email === "string" && (
                  <Link className="crm-record-link" href={`/crm/contacts/${encodeURIComponent(row.email)}`}>Open profile</Link>
                )}
                {module === "insights" && typeof row.id === "string" && (
                  <span className="crm-record-action-row">
                    <CrmRecordActions action="approve_recommendation" id={row.id} email={typeof row.contact_email === "string" ? row.contact_email : undefined} label="Approve" />
                    <CrmRecordActions action="dismiss_recommendation" id={row.id} label="Dismiss" />
                  </span>
                )}
                {module === "follow-ups" && typeof row.id === "string" && (
                  <span className="crm-record-action-row">
                    <CrmRecordActions action="start_task" id={row.id} label="Start" />
                    <CrmRecordActions action="complete_task" id={row.id} label="Complete" />
                  </span>
                )}
                {module === "cleaning" && typeof row.id === "string" && (
                  <CrmRecordActions action="restore_cleaning" id={row.id} email={typeof row.contact_email === "string" ? row.contact_email : undefined} label="Restore" />
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
