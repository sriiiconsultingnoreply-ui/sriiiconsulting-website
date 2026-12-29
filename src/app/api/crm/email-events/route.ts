import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

const allowedTypes = new Set(["delivered", "opened", "clicked", "replied", "bounced", "complained"]);

export async function POST(request: Request) {
  const secret = process.env.CRM_EMAIL_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Email engagement webhook is not configured." }, { status: 503 });
  const raw = await request.text();
  const signature = request.headers.get("x-srii-signature") || "";
  const expected = createHmac("sha256", secret).update(raw).digest("hex");
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (signatureBuffer.length !== expectedBuffer.length || !timingSafeEqual(signatureBuffer, expectedBuffer)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  let body: { email?: unknown; event?: unknown; providerMessageId?: unknown; eventId?: unknown };
  try {
    body = JSON.parse(raw) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid email event." }, { status: 400 });
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const event = typeof body.event === "string" ? body.event.toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !allowedTypes.has(event)) {
    return NextResponse.json({ error: "Invalid email event payload." }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ error: "Supabase is unavailable." }, { status: 503 });

  const eventId = typeof body.eventId === "string" && body.eventId.trim()
    ? body.eventId.trim().slice(0, 100)
    : `provider:${typeof body.providerMessageId === "string" ? body.providerMessageId : ""}:${event}`;
  const { data: existing } = await supabase
    .from("funnel_events")
    .select("id")
    .contains("payload", { event_id: eventId })
    .limit(1);
  if (existing?.length) {
    return NextResponse.json({ ok: true, duplicate: true }, { status: 202 });
  }

  await supabase.from("funnel_events").insert({
    event_name: `email_${event}`,
    page: "/email",
    session_id: "",
    payload: {
      email,
      provider_message_id: typeof body.providerMessageId === "string" ? body.providerMessageId : "",
      event,
      event_id: eventId,
    },
  });
  return NextResponse.json({ ok: true });
}
