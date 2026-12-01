import { NextResponse } from "next/server";
import { processSubmission } from "@/lib/workflow-engine";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { verifyTurnstile } from "@/lib/turnstile";

export async function POST(request: Request) {
  let body: { email?: unknown; name?: unknown; score?: unknown; completed?: unknown; website?: unknown; applicationType?: unknown; message?: unknown; stage?: unknown; consent?: unknown; cfTurnstileResponse?: unknown };
  try {
    body = await request.json() as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid assessment submission." }, { status: 400 });
  }
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }
  const action = body.applicationType === "accelerator" ? "accelerator" : "assessment";
  const turnstile = await verifyTurnstile(request, body.cfTurnstileResponse, action);
  if (!turnstile.ok) {
    return NextResponse.json({ error: "Please complete the security check and try again." }, { status: 403 });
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
    submissionType: body.applicationType === "accelerator" ? "accelerator_application" : "assessment",
    name,
    email,
    page,
    source: body.applicationType === "accelerator" ? "website_accelerator" : "website_assessment",
    stage: typeof body.stage === "string" ? body.stage : undefined,
    message: typeof body.message === "string" ? body.message : undefined,
    payload: {
      score,
      completed: true,
      identityEstablished: true,
      applicationType: typeof body.applicationType === "string" ? body.applicationType : "assessment",
      consent: body.consent === true,
    },
  });
  return NextResponse.json({ ok: true, leadId: result.leadId }, { status: 201 });
}
