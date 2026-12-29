import { NextResponse } from "next/server";
import { getCrmSession } from "@/lib/crm-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

function validEmail(value: unknown) {
  const email = String(value || "").trim().toLowerCase();
  if (!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(email)) return false;
  const [local = "", domain = ""] = email.split("@");
  if (local.length > 64 || domain.length > 253) return false;
  if (/^(test|fake|invalid|spam|asdf|abc|noemail|unknown|placeholder)/i.test(local)) return false;
  if (/^(example\.(com|org|net)|test\.(com|org|net)|invalid|mailinator\.com|yopmail\.com|10minutemail\.com|tempmail\.com)$/i.test(domain)) return false;
  return true;
}

async function logAction(supabase: NonNullable<ReturnType<typeof getSupabaseAdmin>>, action: "quarantine" | "merge" | "delete" | "flag", email: string, reason: string, confidence = 1) {
  await supabase.from("crm_cleaning_actions").insert({
    action,
    contact_email: email,
    reason,
    confidence,
  });
}

export async function POST() {
  const session = await getCrmSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ error: "Supabase is unavailable." }, { status: 503 });

  const report = {
    tablesInspected: 7,
    invalidEmailsRemoved: 0,
    duplicateEntriesRemoved: 0,
    suspiciousEntriesRemoved: 0,
    contactsNormalized: 0,
  };

  const [contactsResult, submissionsResult, deliveriesResult, outreachResult, recommendationsResult, eventsResult, tasksResult] = await Promise.all([
    supabase.from("crm_contacts").select("id,email,name,status,created_at").limit(5000),
    supabase.from("lead_submissions").select("id,email,name,type,notes,payload,created_at").order("created_at", { ascending: false }).limit(5000),
    supabase.from("automation_email_deliveries").select("id,recipient,status").limit(5000),
    supabase.from("crm_outreach").select("id,email,subject").limit(5000),
    supabase.from("crm_ai_recommendations").select("id,contact_email,status").limit(5000),
    supabase.from("funnel_events").select("id,event_name,page,payload").limit(5000),
    supabase.from("crm_team_tasks").select("id,title,status").limit(5000),
  ]);
  if (contactsResult.error || submissionsResult.error) {
    return NextResponse.json({ error: "Could not inspect CRM lead tables." }, { status: 502 });
  }

  const contacts = contactsResult.data || [];
  for (const contact of contacts) {
    const email = String(contact.email || "").trim().toLowerCase();
    if (!validEmail(email)) {
      await supabase.from("crm_contacts").delete().eq("id", contact.id);
      await logAction(supabase, "delete", email || "missing-email", "Automatically deleted malformed or placeholder CRM email.");
      report.invalidEmailsRemoved++;
      continue;
    }
    if (email !== String(contact.email || "").trim()) {
      await supabase.from("crm_contacts").update({ email }).eq("id", contact.id);
      report.contactsNormalized++;
    }
  }

  const submissions = submissionsResult.data || [];
  const seen = new Map<string, string>();
  for (const submission of submissions) {
    const email = String(submission.email || "").trim().toLowerCase();
    if (!validEmail(email)) {
      await supabase.from("lead_submissions").delete().eq("id", submission.id);
      await logAction(supabase, "delete", email || "missing-email", "Automatically deleted submission with malformed or placeholder email.");
      report.invalidEmailsRemoved++;
      continue;
    }
    const ai = (submission.payload as Record<string, unknown> | null)?.ai as Record<string, unknown> | undefined;
    const spamProbability = Number(ai?.spamProbability || 0);
    const text = `${String(submission.notes || "")} ${String(submission.name || "")}`;
    if (spamProbability >= 0.75 || /buy now|casino|crypto prize|guaranteed income|http[s]?:\/\//i.test(text)) {
      await supabase.from("lead_submissions").delete().eq("id", submission.id);
      await logAction(supabase, "quarantine", email, "Automatically removed submission with confirmed spam or suspicious link signals.", spamProbability || 0.85);
      report.suspiciousEntriesRemoved++;
      continue;
    }
    const key = `${email}|${String(submission.type || "other")}`;
    if (seen.has(key)) {
      await supabase.from("lead_submissions").delete().eq("id", submission.id);
      await logAction(supabase, "merge", email, "Removed duplicate submission; newest submission was retained.", 1);
      report.duplicateEntriesRemoved++;
    } else {
      seen.set(key, String(submission.id));
    }
  }

  for (const row of deliveriesResult.data || []) {
    const recipient = String(row.recipient || "").trim().toLowerCase();
    if (!validEmail(recipient)) {
      await supabase.from("automation_email_deliveries").delete().eq("id", row.id);
      report.invalidEmailsRemoved++;
    }
  }
  for (const row of outreachResult.data || []) {
    const email = String(row.email || "").trim().toLowerCase();
    if (!validEmail(email)) {
      await supabase.from("crm_outreach").delete().eq("id", row.id);
      report.invalidEmailsRemoved++;
    }
  }
  for (const row of recommendationsResult.data || []) {
    const email = String(row.contact_email || "").trim().toLowerCase();
    if (!validEmail(email)) {
      await supabase.from("crm_ai_recommendations").delete().eq("id", row.id);
      report.invalidEmailsRemoved++;
    }
  }
  for (const row of eventsResult.data || []) {
    const serialized = JSON.stringify(row.payload || {});
    const emails = serialized.match(/[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9.-]+\.[a-z]{2,}/gi) || [];
    if (emails.some((email) => !validEmail(email))) {
      await supabase.from("funnel_events").delete().eq("id", row.id);
      report.suspiciousEntriesRemoved++;
    }
  }
  for (const row of tasksResult.data || []) {
    const title = String(row.title || "").trim();
    if (!title || /test|fake|asdf|placeholder/i.test(title)) {
      await supabase.from("crm_team_tasks").delete().eq("id", row.id);
      report.suspiciousEntriesRemoved++;
    }
  }

  return NextResponse.json({ ok: true, report, cleanedAt: new Date().toISOString() });
}
