import Link from "next/link";
import { redirect } from "next/navigation";
import { getCrmSession } from "@/lib/crm-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ email: string }> };

function readableDate(value: unknown) {
  if (typeof value !== "string" || !value) return "Unknown time";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown time";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export default async function CrmContactProfilePage({ params }: PageProps) {
  const session = await getCrmSession();
  if (!session) redirect("/crm/login");
  const { email: encodedEmail } = await params;
  const email = decodeURIComponent(encodedEmail).trim().toLowerCase();
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return <main className="crm-page"><section className="crm-unavailable"><h1>Customer profile unavailable</h1><p>Supabase credentials are not configured.</p></section></main>;
  }

  const [contactResult, submissionsResult, outreachResult, eventsResult] = await Promise.all([
    supabase.from("crm_contacts").select("*").eq("email", email).limit(1),
    supabase.from("lead_submissions").select("*").eq("email", email).order("created_at", { ascending: false }).limit(100),
    supabase.from("crm_outreach").select("*").eq("email", email).order("sent_at", { ascending: false }).limit(100),
    supabase.from("funnel_events").select("*").contains("payload", { email }).order("created_at", { ascending: false }).limit(200),
  ]);

  const contact = contactResult.data?.[0] as Record<string, unknown> | undefined;
  const submissions = submissionsResult.data || [];
  const outreach = outreachResult.data || [];
  const events = eventsResult.data || [];

  return (
    <main className="crm-page">
      <header className="crm-topbar">
        <div><span className="crm-kicker">CUSTOMER PROFILE</span><h1>{String(contact?.name || email)}</h1></div>
        <Link className="crm-logout" href="/crm/contacts">All contacts</Link>
      </header>
      {!contact ? (
        <section className="crm-unavailable"><h2>Contact not found</h2><p>No canonical CRM contact exists for this email.</p></section>
      ) : (
        <>
          <section className="crm-profile-grid">
            <article className="crm-profile-card"><span>Email</span><strong>{String(contact.email || "")}</strong></article>
            <article className="crm-profile-card"><span>Acquisition source</span><strong>{String(contact.platform_source || "Not provided")}</strong></article>
            <article className="crm-profile-card"><span>Interest</span><strong>{String(contact.interest_area || "Not provided")}</strong></article>
            <article className="crm-profile-card"><span>Pipeline status</span><strong>{String(contact.status || "new")}</strong></article>
          </section>
          <section className="crm-profile-columns">
            <div className="crm-section">
              <h2>Relationship history</h2>
              <div className="crm-timeline">
                {[
                  ...submissions.map((row) => ({ at: row.created_at, title: `Submission: ${row.type}`, detail: row.notes || "" })),
                  ...outreach.map((row) => ({ at: row.sent_at, title: `Email: ${row.subject || "Outreach"}`, detail: "" })),
                  ...events.map((row) => ({ at: row.created_at, title: String(row.event_name || "Website activity"), detail: String(row.page || "") })),
                ].sort((a, b) => String(b.at).localeCompare(String(a.at))).map((item, index) => (
                  <article key={index}><span>{readableDate(item.at)}</span><strong>{item.title}</strong>{item.detail && <p>{item.detail}</p>}</article>
                ))}
                {submissions.length === 0 && outreach.length === 0 && events.length === 0 && <p className="crm-empty">No interaction history is available.</p>}
              </div>
            </div>
            <aside className="crm-section">
              <h2>CRM notes</h2>
              <p><strong>How met:</strong> {String(contact.how_met || "Not provided")}</p>
              <p><strong>Conversation:</strong> {String(contact.conversation_notes || "No conversation notes.")}</p>
              <p><strong>Admin note:</strong> {String(contact.admin_note || "No admin note.")}</p>
            </aside>
          </section>
        </>
      )}
    </main>
  );
}
