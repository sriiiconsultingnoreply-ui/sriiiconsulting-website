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
  for (const contact of data || []) {
    const email = String(contact.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) malformed.push(email);
    if (seen.has(email)) flagged.push(email);
    seen.add(email);
  }

  for (const email of malformed) {
    await supabase.from("crm_cleaning_actions").insert({
      action: "flag",
      contact_email: email,
      reason: "Malformed email address",
      confidence: 1,
    });
  }
  for (const email of flagged) {
    await supabase.from("crm_cleaning_actions").insert({
      action: "flag",
      contact_email: email,
      reason: "Repeated exact email match requires deterministic review",
      confidence: 1,
    });
  }
  return NextResponse.json({ ok: true, inspected: data?.length || 0, malformed: malformed.length, repeated: flagged.length });
}
