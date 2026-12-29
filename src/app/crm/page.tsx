import Link from "next/link";
import { redirect } from "next/navigation";
import {
  BarChart3,
  CalendarDays,
  ContactRound,
  Download,
  FileText,
  Inbox,
  Sparkles,
  UserRoundCheck,
} from "lucide-react";
import { getCrmSession } from "@/lib/crm-auth";
import { getSupabaseAdmin, hasSupabaseAdmin } from "@/lib/supabase-admin";
import { CrmCycleControls } from "@/components/crm-cycle-controls";

export const dynamic = "force-dynamic";

async function countRows(table: string, filter?: { column: string; value: string }) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;
  let query = supabase.from(table).select("id", { count: "exact", head: true });
  if (filter) query = query.eq(filter.column, filter.value);
  const { count, error } = await query;
  return error ? null : count ?? 0;
}

async function countRecent(table: string, column: string, since: string) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;
  const { count, error } = await supabase
    .from(table)
    .select("id", { count: "exact", head: true })
    .gte(column, since);
  return error ? null : count ?? 0;
}

async function countFiltered(table: string, column: string, value: string) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;
  const { count, error } = await supabase
    .from(table)
    .select("id", { count: "exact", head: true })
    .eq(column, value);
  return error ? null : count ?? 0;
}

export default async function CrmDashboardPage() {
  const session = await getCrmSession();
  if (!session) redirect("/crm/login");

  const supabaseAvailable = hasSupabaseAdmin();
  const now = new Date();
  const since = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const [contacts, enquiries, bookings, funnelEvents, recentEvents, pendingRecommendations, dueTasks, sentEmails, failedEmails] = await Promise.all([
    countRows("crm_contacts"),
    countRows("lead_submissions", { column: "type", value: "contact" }),
    countRows("lead_submissions", { column: "type", value: "booking_request" }),
    countRows("funnel_events"),
    countRecent("funnel_events", "created_at", since),
    countFiltered("crm_ai_recommendations", "status", "pending"),
    countFiltered("crm_team_tasks", "status", "todo"),
    countFiltered("automation_email_deliveries", "status", "sent"),
    countFiltered("automation_email_deliveries", "status", "failed"),
  ]);

  const metrics = [
    { label: "Contacts", value: contacts, icon: ContactRound },
    { label: "Website enquiries", value: enquiries, icon: Inbox },
    { label: "Booking requests", value: bookings, icon: CalendarDays },
    { label: "Website events", value: funnelEvents, icon: BarChart3 },
  ];

  const modules = [
    { label: "Leads and Contacts", href: "/crm/contacts", icon: ContactRound, status: "crm_contacts" },
    { label: "Website Enquiries", href: "/crm/enquiries", icon: Inbox, status: "lead_submissions" },
    { label: "Bookings", href: "/crm/bookings", icon: CalendarDays, status: "lead_submissions" },
    { label: "Website Analytics", href: "/crm/analytics", icon: BarChart3, status: "funnel_events" },
    { label: "Resource Downloads", href: "/crm/resources", icon: Download, status: "funnel_events" },
    { label: "AI Business Intelligence", href: "/crm/insights", icon: Sparkles, status: "Groq service ready" },
    { label: "Follow-ups", href: "/crm/follow-ups", icon: UserRoundCheck, status: "crm_team_tasks" },
    { label: "Reports", href: "/crm/reports", icon: FileText, status: "crm_analytics_reports" },
    { label: "Automation Centre", href: "/crm/automation", icon: Sparkles, status: "Automation audit" },
    { label: "Data Cleaning", href: "/crm/cleaning", icon: UserRoundCheck, status: "Quarantine and merge audit" },
    { label: "Integrations", href: "/crm/integrations", icon: BarChart3, status: "crm_integrations" },
    { label: "Settings", href: "/crm/settings", icon: UserRoundCheck, status: "Server configuration" },
  ];

  return (
    <main className="crm-page">
      <header className="crm-topbar">
        <div>
          <span className="crm-kicker">SRIII CONSULTING · CRM</span>
          <h1>Executive overview</h1>
        </div>
        <form action="/api/crm/auth/logout" method="post">
          <button className="crm-logout" type="submit">Sign out</button>
        </form>
      </header>

      {!supabaseAvailable ? (
        <section className="crm-unavailable">
          <h2>Supabase unavailable</h2>
          <p>Server-side Supabase credentials are not configured. No CRM metrics are being simulated.</p>
        </section>
      ) : (
        <>
          <section className="crm-metrics" aria-label="Executive metrics">
            {metrics.map(({ label, value, icon: Icon }) => (
              <article className="crm-stat" key={label}>
                <Icon size={20} />
                <span>{label}</span>
                <strong>{value === null ? "Unavailable" : value.toLocaleString()}</strong>
              </article>
            ))}
          </section>
          <section className="crm-intelligence-strip">
            <div><span className="crm-kicker">BUSINESS OBSERVATION</span><h2>Command centre status</h2></div>
            <p>{contacts === null || enquiries === null || bookings === null
              ? "Some Supabase metrics are unavailable. No trend or lead-quality conclusion can be verified."
              : `${contacts.toLocaleString()} contacts, ${enquiries.toLocaleString()} website enquiries and ${bookings.toLocaleString()} booking requests are currently available in the connected data source.`}</p>
            <Link href="/crm/insights">Open AI intelligence →</Link>
          </section>
          <section className="crm-action-strip" aria-label="Actionable CRM status">
            <article><span>New activity / 7 days</span><strong>{recentEvents === null ? "Unavailable" : recentEvents.toLocaleString()}</strong></article>
            <article><span>Pending AI recommendations</span><strong>{pendingRecommendations === null ? "Unavailable" : pendingRecommendations.toLocaleString()}</strong></article>
            <article><span>Open team tasks</span><strong>{dueTasks === null ? "Unavailable" : dueTasks.toLocaleString()}</strong></article>
            <article><span>Email delivered / failed</span><strong>{sentEmails === null || failedEmails === null ? "Unavailable" : `${sentEmails.toLocaleString()} / ${failedEmails.toLocaleString()}`}</strong></article>
            <CrmCycleControls />
          </section>
        </>
      )}

      <section className="crm-section">
        <div className="crm-section-heading">
          <div>
            <span className="crm-kicker">BUSINESS OPERATIONS</span>
            <h2>Workspace</h2>
          </div>
        </div>
        <div className="crm-module-grid">
          {modules.map(({ label, href, icon: Icon, status }) => (
            <Link className="crm-module" href={href} key={label}>
              <Icon size={20} />
              <div><strong>{label}</strong><span>{status}</span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="crm-data-note">
        <div>
          <span className="crm-kicker">DATA STATUS</span>
          <h2>Central Supabase source</h2>
        </div>
        <p>Metrics are loaded through server-only credentials. When a table or data source is unavailable, the CRM shows an unavailable state rather than invented information.</p>
      </section>
    </main>
  );
}
