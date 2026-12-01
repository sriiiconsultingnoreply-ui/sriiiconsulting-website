import Link from "next/link";
import { redirect } from "next/navigation";
import { getCrmSession } from "@/lib/crm-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ module: string }>; searchParams?: Promise<{ q?: string }> };

const titles: Record<string, string> = {
  contacts: "Leads and Contacts",
  enquiries: "Website Enquiries",
  bookings: "Bookings and Appointments",
  journeys: "Customer Journeys",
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
  return [
    row.name,
    row.email,
    row.status,
    row.type,
    row.event_name,
    row.page,
    row.title,
    row.provider,
    row.workflow,
    row.created_at,
  ].filter((value) => value !== undefined && value !== null && value !== "").slice(0, 5);
}

export default async function CrmModulePage({ params, searchParams }: PageProps) {
  const session = await getCrmSession();
  if (!session) redirect("/crm/login");
  const { module } = await params;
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
      if (module === "journeys") table = "funnel_events";
      if (module === "analytics") table = "funnel_events";
      if (module === "resources") table = "funnel_events";
      if (module === "follow-ups") table = "crm_team_tasks";
      if (module === "insights") table = "crm_ai_insights";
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

      {module === "settings" ? (
        <section className="crm-section">
          <h2>System status</h2>
          <div className="crm-module-grid">
            <article className="crm-module"><div><strong>Supabase</strong><span>{supabase ? "Configured" : "Unavailable"}</span></div></article>
            <article className="crm-module"><div><strong>Groq</strong><span>{process.env.GROQ_API_KEY && process.env.GROQ_MODEL ? "Configured" : "Unavailable"}</span></div></article>
            <article className="crm-module"><div><strong>SMTP</strong><span>{process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS ? "Configured" : "Unavailable"}</span></div></article>
            <article className="crm-module"><div><strong>Google Analytics</strong><span>{process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ? "Measurement configured; Data API credentials unavailable unless separately configured" : "Unavailable"}</span></div></article>
            <article className="crm-module"><div><strong>CoachAccountable</strong><span>{process.env.COACH_ACCOUNTABLE_API_ID && process.env.COACH_ACCOUNTABLE_API_KEY ? "Configured" : "Unavailable"}</span></div></article>
            <article className="crm-module"><div><strong>Constant Contact</strong><span>Tracker configured; API not connected</span></div></article>
          </div>
        </section>
      ) : unavailable ? (
        <section className="crm-unavailable">
          <h2>Data unavailable</h2>
          <p>No live data is available for this module. This is not an empty or simulated result.</p>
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
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
