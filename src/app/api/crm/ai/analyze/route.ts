import { NextResponse } from "next/server";
import { getCrmSession } from "@/lib/crm-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function POST() {
  const session = await getCrmSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ error: "Supabase is unavailable." }, { status: 503 });
  const [contacts, leads, bookings, events] = await Promise.all([
    supabase.from("crm_contacts").select("id", { count: "exact", head: true }),
    supabase.from("lead_submissions").select("id", { count: "exact", head: true }),
    supabase.from("lead_submissions").select("id", { count: "exact", head: true }).eq("type", "booking_request"),
    supabase.from("funnel_events").select("id", { count: "exact", head: true }),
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
