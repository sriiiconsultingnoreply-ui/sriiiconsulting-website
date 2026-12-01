import { NextResponse } from "next/server";
import { getCrmSession } from "@/lib/crm-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function POST() {
  const session = await getCrmSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ error: "Supabase is unavailable." }, { status: 503 });

  const { data, error } = await supabase
    .from("crm_contacts")
    .select("email,name,status,created_at")
    .order("created_at", { ascending: true })
    .limit(1000);
  if (error) return NextResponse.json({ error: "Could not inspect contacts." }, { status: 502 });

  const seen = new Set<string>();
  const malformed: string[] = [];
  const flagged: string[] = [];
  const spam: string[] = [];
  const exactDuplicateEmails = new Set<string>();
  for (const contact of data || []) {
    const email = String(contact.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) malformed.push(email);
    if (seen.has(email)) flagged.push(email);
    seen.add(email);
  }

  const { data: submissions } = await supabase
    .from("lead_submissions")
    .select("id,email,name,type,notes,payload,created_at")
    .order("created_at", { ascending: false })
    .limit(1000);
  for (const submission of submissions || []) {
    const email = String(submission.email || "").trim().toLowerCase();
    const ai = (submission.payload as Record<string, unknown> | null)?.ai as Record<string, unknown> | undefined;
    const spamProbability = Number(ai?.spamProbability || 0);
    const notes = `${String(submission.notes || "")} ${String(submission.name || "")}`;
    const suspiciousUrls = /https?:\/\/|buy now|casino|crypto prize|guaranteed income/i.test(notes);
    if (spamProbability >= 0.75 || suspiciousUrls) spam.push(email);
  }

  const submissionCounts = new Map<string, number>();
  for (const submission of submissions || []) {
    const email = String(submission.email || "").trim().toLowerCase();
    if (email) submissionCounts.set(email, (submissionCounts.get(email) || 0) + 1);
  }
  for (const [email, count] of submissionCounts) {
    if (count > 1) exactDuplicateEmails.add(email);
  }

  const cleanTableAvailable = await supabase
    .from("crm_cleaning_actions")
    .select("id")
    .limit(1);
  const cleaningAvailable = !cleanTableAvailable.error;

  for (const email of malformed) {
    if (cleaningAvailable) {
      await supabase.from("crm_cleaning_actions").insert({
        action: "flag",
        contact_email: email,
        reason: "Malformed email address",
        confidence: 1,
      });
    }
  }
  for (const email of flagged) {
    if (cleaningAvailable) {
      await supabase.from("crm_cleaning_actions").insert({
        action: "flag",
        contact_email: email,
        reason: "Repeated exact email match requires deterministic review",
        confidence: 1,
      });
    }
  }
  for (const email of spam) {
    if (cleaningAvailable) {
      await supabase.from("crm_cleaning_actions").insert({
        action: "quarantine",
        contact_email: email,
        reason: "Confirmed spam signal or suspicious URL pattern",
        confidence: 0.85,
      });
    }
  }
  for (const email of exactDuplicateEmails) {
    if (cleaningAvailable) {
      await supabase.from("crm_cleaning_actions").insert({
        action: "merge",
        contact_email: email,
        reason: "Exact email duplicates: preserve canonical contact and submission history",
        confidence: 1,
      });
    }
  }
  return NextResponse.json({
    ok: true,
    inspected: data?.length || 0,
    malformed: malformed.length,
    repeated: flagged.length,
    spamQuarantined: cleaningAvailable ? spam.length : 0,
    exactDuplicateEmails: exactDuplicateEmails.size,
    cleaningTableAvailable: cleaningAvailable,
  });
}
