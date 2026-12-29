import { NextResponse } from "next/server";
import { getCrmSession } from "@/lib/crm-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function POST() {
  const session = await getCrmSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ error: "Supabase is unavailable." }, { status: 503 });

  const [
    contacts,
    leads,
    bookings,
    events,
    outreach,
    deliveries,
    tasks,
    recommendations,
  ] = await Promise.all([
    supabase.from("crm_contacts").select("email,name,status,interest_area,platform_source,how_met,updated_at").limit(500),
    supabase.from("lead_submissions").select("id,type,email,name,source,page,notes,payload,created_at").order("created_at", { ascending: false }).limit(500),
    supabase.from("lead_submissions").select("id,email,type,status,created_at").eq("type", "booking_request").limit(500),
    supabase.from("funnel_events").select("event_name,page,payload,created_at").order("created_at", { ascending: false }).limit(1000),
    supabase.from("crm_outreach").select("email,subject,opened_at,clicked_at,replied_at,sent_at").limit(500),
    supabase.from("automation_email_deliveries").select("recipient,status,created_at,updated_at").limit(500),
    supabase.from("crm_team_tasks").select("id,title,status,priority,due_at").limit(500),
    supabase.from("crm_ai_recommendations").select("contact_email,status,confidence,recommended_action,created_at").limit(500),
  ]);

  const contactRows = contacts.data || [];
  const leadRows = leads.data || [];
  const bookingRows = bookings.data || [];
  const eventRows = events.data || [];
  const outreachRows = outreach.data || [];
  const deliveryRows = deliveries.data || [];
  const taskRows = tasks.data || [];
  const recommendationRows = recommendations.data || [];

  const submissionTypes = leadRows.reduce<Record<string, number>>((counts, row) => {
    const type = String(row.type || "other");
    counts[type] = (counts[type] || 0) + 1;
    return counts;
  }, {});
  const eventTypes = eventRows.reduce<Record<string, number>>((counts, row) => {
    const type = String(row.event_name || "unknown");
    counts[type] = (counts[type] || 0) + 1;
    return counts;
  }, {});
  const topPages = eventRows.reduce<Record<string, number>>((counts, row) => {
    const page = String(row.page || "/");
    counts[page] = (counts[page] || 0) + 1;
    return counts;
  }, {});
  const highPriorityContacts = contactRows.filter((row) => row.status === "high_priority").length;
  const sentEmails = deliveryRows.filter((row) => row.status === "sent").length;
  const openedEmails = outreachRows.filter((row) => row.opened_at).length;
  const clickedEmails = outreachRows.filter((row) => row.clicked_at).length;
  const repliedEmails = outreachRows.filter((row) => row.replied_at).length;
  const openTasks = taskRows.filter((row) => row.status !== "done").length;
  const pendingRecommendations = recommendationRows.filter((row) => row.status === "pending").length;

  const verifiedData = {
    scannedAt: new Date().toISOString(),
    tablesScanned: [
      "crm_contacts",
      "lead_submissions",
      "funnel_events",
      "crm_outreach",
      "automation_email_deliveries",
      "crm_team_tasks",
      "crm_ai_recommendations",
    ],
    contacts: contactRows.length,
    submissions: leadRows.length,
    bookingRequests: bookingRows.length,
    websiteEvents: eventRows.length,
    highPriorityContacts,
    sentEmails,
    openedEmails,
    clickedEmails,
    repliedEmails,
    openTasks,
    pendingRecommendations,
    submissionTypes,
    eventTypes,
    topPages,
  };

  const dataForPrompt = {
    ...verifiedData,
    recentLeads: leadRows.slice(0, 40).map((row) => ({
      type: row.type,
      source: row.source,
      page: row.page,
      interest: (row.payload as Record<string, unknown> | null)?.category || (row.payload as Record<string, unknown> | null)?.service || "",
      ai: (row.payload as Record<string, unknown> | null)?.ai || null,
      createdAt: row.created_at,
    })),
  };

  const deterministic = {
    summary: `${contactRows.length} contacts, ${leadRows.length} submissions, ${bookingRows.length} booking requests, and ${eventRows.length} website events are currently available.`,
    verifiedFindings: [
      `${highPriorityContacts} contacts are currently marked high priority.`,
      `${openTasks} team tasks remain open.`,
      `${pendingRecommendations} AI recommendations await human review.`,
    ],
    emergingTrends: [
      `${sentEmails} emails were delivered; ${repliedEmails} replies and ${clickedEmails} clicks have been recorded.`,
    ],
    recommendedActions: [
      bookingRows.length ? "Review high-intent booking requests first and offer a personalized consultation next step." : "Prioritize qualified contacts that have a real assessment or coaching submission.",
      "Review pending AI recommendations and approve only a factual, consent-safe follow-up.",
      "Use the data cleaning module before exporting or contacting a lead list.",
    ],
    limitations: [
      "Google Analytics Data API and provider reply webhooks may not be connected.",
      "The CRM does not send personalized follow-up emails automatically.",
    ],
  };

  const apiKey = process.env.GROQ_API_KEY;
  const model = process.env.GROQ_MODEL;
  if (!apiKey || !model) {
    await supabase.from("crm_ai_insights").insert({
      id: `dashboard-${Date.now()}`,
      type: "lead_scoring",
      target_id: "crm-dashboard",
      insight: JSON.stringify(deterministic),
      confidence: 0.75,
      metadata: verifiedData,
    });
    return NextResponse.json({ verifiedData, analysis: deterministic, source: "verified-deterministic" });
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        model,
        temperature: 0,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: "Analyze the supplied verified CRM data only. Never invent contacts, prices, guarantees or trends. Return JSON: summary, verifiedFindings, emergingTrends, recommendedActions, limitations.",
          },
          { role: "user", content: JSON.stringify(dataForPrompt) },
        ],
      }),
    });
    if (!response.ok) {
      return NextResponse.json({ verifiedData, analysis: deterministic, source: "verified-deterministic" });
    }
    const json = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
    const analysis = JSON.parse(json.choices?.[0]?.message?.content || "{}") as Record<string, unknown>;
    await supabase.from("crm_ai_insights").insert({
      id: `dashboard-${Date.now()}`,
      type: "lead_scoring",
      target_id: "crm-dashboard",
      insight: JSON.stringify(analysis),
      confidence: 0.7,
      metadata: verifiedData,
    });
    return NextResponse.json({ verifiedData, analysis, source: "groq" });
  } catch {
    return NextResponse.json({ verifiedData, analysis: deterministic, source: "verified-deterministic" });
  }
}
