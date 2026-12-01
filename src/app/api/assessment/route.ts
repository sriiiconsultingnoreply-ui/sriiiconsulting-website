import { NextResponse } from "next/server";
import { processSubmission } from "@/lib/workflow-engine";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function POST(request: Request) {
  let body: { email?: unknown; name?: unknown; score?: unknown; completed?: unknown; website?: unknown };
  try {
    body = await request.json() as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid assessment submission." }, { status: 400 });
  }
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }
  if (body.completed !== true) {
    return NextResponse.json({ error: "Assessment is not complete." }, { status: 400 });
  }
  const score = Number(body.score);
  if (!Number.isFinite(score) || score < 0 || score > 20) {
    return NextResponse.json({ error: "Invalid assessment score." }, { status: 400 });
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 160) : "";
  const page = "/assessment";
  if (!email) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("funnel_events").insert({
        event_name: "assessment_completed",
        page,
        session_id: "",
        payload: { score, completed: true, identity_established: false },
      });
    }
    return NextResponse.json({ ok: true }, { status: 202 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  const result = await processSubmission({
    submissionType: "assessment",
    name,
    email,
    page,
    source: "website_assessment",
    payload: { score, completed: true, identityEstablished: true },
  });
  return NextResponse.json({ ok: true, leadId: result.leadId }, { status: 201 });
}
