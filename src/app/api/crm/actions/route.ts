import { NextResponse } from "next/server";
import { getCrmSession } from "@/lib/crm-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { runCrmCycle } from "@/lib/crm-cycle";

export async function POST(request: Request) {
  const session = await getCrmSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ error: "Supabase is unavailable." }, { status: 503 });

  let body: { action?: unknown; id?: unknown; email?: unknown };
  try {
    body = await request.json() as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid action." }, { status: 400 });
  }
  const action = typeof body.action === "string" ? body.action : "";
  const id = typeof body.id === "string" ? body.id : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (action === "run_cycle") {
    try {
      const report = await runCrmCycle();
      return NextResponse.json({ ok: true, report, ranAt: new Date().toISOString() });
    } catch (error) {
      console.error("Manual CRM cycle failed:", error instanceof Error ? error.message : "Unknown server error");
      return NextResponse.json({ error: "The CRM cycle could not run." }, { status: 502 });
    }
  }
  if (!id && !email) return NextResponse.json({ error: "An action target is required." }, { status: 400 });

  if (action === "approve_recommendation" || action === "dismiss_recommendation" || action === "complete_recommendation") {
    const status = action === "approve_recommendation" ? "approved" : action === "dismiss_recommendation" ? "dismissed" : "completed";
    const update = await supabase.from("crm_ai_recommendations").update({
      status,
      reviewed_at: new Date().toISOString(),
      reviewed_by: session.email,
    }).eq("id", id);
    if (update.error) return NextResponse.json({ error: "Could not update the recommendation." }, { status: 502 });
    if (action === "approve_recommendation" && email) {
      await supabase.from("crm_team_tasks").upsert({
        id: `approved-recommendation-${id}`,
        title: `Human-approved follow-up: ${email}`,
        assignee: "Team",
        due_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        status: "todo",
        priority: "high",
      }, { onConflict: "id" });
    }
    return NextResponse.json({ ok: true, status });
  }

  if (action === "complete_task" || action === "start_task") {
    const status = action === "complete_task" ? "done" : "in_progress";
    const update = await supabase.from("crm_team_tasks").update({ status }).eq("id", id);
    if (update.error) return NextResponse.json({ error: "Could not update the task." }, { status: 502 });
    return NextResponse.json({ ok: true, status });
  }

  if (action === "restore_cleaning") {
    const update = await supabase.from("crm_cleaning_actions").update({
      restored_at: new Date().toISOString(),
    }).eq("id", id);
    if (email) await supabase.from("crm_contacts").update({ status: "qualified" }).eq("email", email);
    if (update.error) return NextResponse.json({ error: "Could not restore the contact." }, { status: 502 });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unsupported CRM action." }, { status: 400 });
}
