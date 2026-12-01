import { NextResponse } from "next/server";
import { getCrmSession } from "@/lib/crm-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function POST() {
  const session = await getCrmSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ error: "Supabase is unavailable." }, { status: 503 });
  const [contacts, leads, bookings, events, recentLeads, recentEvents] = await Promise.all([
    supabase.from("crm_contacts").select("id", { count: "exact", head: true }),
    supabase.from("lead_submissions").select("id", { count: "exact", head: true }),
    supabase.from("lead_submissions").select("id", { count: "exact", head: true }).eq("type", "booking_request"),
    supabase.from("funnel_events").select("id", { count: "exact", head: true }),
    supabase.from("lead_submissions").select("type,status,payload,created_at").order("created_at", { ascending: false }).limit(100),
    supabase.from("funnel_events").select("event_name,page,payload,created_at").order("created_at", { ascending: false }).limit(200),
  ]);

  const apiKey = process.env.GROQ_API_KEY;
  const model = process.env.GROQ_MODEL;
  if (!apiKey || !model) return NextResponse.json({
    unavailable: true,
    reason: "GROQ_API_KEY or GROQ_MODEL is not configured.",
  }, { status: 503 });

  const sample = {
    contacts: contacts.count,
    submissions: leads.count,
    bookingRequests: bookings.count,
    funnelEvents: events.count,
    recentSubmissionTypes: (recentLeads.data || []).reduce<Record<string, number>>((counts, row) => {
      const key = String(row.type || "other");
      counts[key] = (counts[key] || 0) + 1;
      return counts;
    }, {}),
    recentEventTypes: (recentEvents.data || []).reduce<Record<string, number>>((counts, row) => {
      const key = String(row.event_name || "unknown");
      counts[key] = (counts[key] || 0) + 1;
      return counts;
    }, {}),
    recentLeads: (recentLeads.data || []).slice(0, 20).map((row) => ({
      type: row.type,
      createdAt: row.created_at,
      status: row.status,
    })),
    recentEvents: (recentEvents.data || []).slice(0, 20).map((row) => ({
      eventName: row.event_name,
      page: row.page,
      createdAt: row.created_at,
    })),
  };
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      temperature: 0,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "Analyze only the supplied verified Supabase counts. Never invent trends or statistics. Return JSON with summary, verifiedFindings, emergingTrends, recommendedActions, limitations." },
        { role: "user", content: JSON.stringify(sample) },
      ],
    }),
  });
  if (!response.ok) return NextResponse.json({ unavailable: true, reason: "Groq analysis unavailable." }, { status: 502 });
  const json = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
  try {
    return NextResponse.json({ verifiedData: sample, analysis: JSON.parse(json.choices?.[0]?.message?.content || "{}") });
  } catch {
    return NextResponse.json({ unavailable: true, reason: "Groq returned an invalid response." }, { status: 502 });
  }
}
