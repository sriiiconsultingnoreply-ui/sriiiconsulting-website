import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const allowedEvents = new Set([
  "page_view",
  "cta_click",
  "contact_submission",
  "newsletter_subscription",
  "booking_request",
  "assessment_started",
  "assessment_completed",
  "resource_download",
  "accelerator_application",
]);

type EventBody = {
  eventId?: unknown;
  eventName?: unknown;
  page?: unknown;
  ctaId?: unknown;
  ctaLabel?: unknown;
  destination?: unknown;
  category?: unknown;
  journey?: unknown;
  resourceId?: unknown;
  sessionId?: unknown;
};

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  let body: EventBody;
  try {
    body = await request.json() as EventBody;
  } catch {
    return NextResponse.json({ error: "Invalid event payload." }, { status: 400 });
  }

  const eventName = clean(body.eventName, 80);
  if (!allowedEvents.has(eventName)) {
    return NextResponse.json({ error: "Unsupported event." }, { status: 400 });
  }

  const eventId = clean(body.eventId, 100);
  const payload = {
    event_id: eventId,
    cta_id: clean(body.ctaId, 100),
    cta_label: clean(body.ctaLabel, 150),
    destination: clean(body.destination, 500),
    category: clean(body.category, 60),
    journey: clean(body.journey, 100),
    resource_id: clean(body.resourceId, 100),
  };

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supabaseUrl && supabaseKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      });
      if (eventId) {
        const { data: existing } = await supabase
          .from("funnel_events")
          .select("id")
          .contains("payload", { event_id: eventId })
          .limit(1);
        if (existing?.length) {
          return NextResponse.json({ ok: true, duplicate: true }, { status: 202 });
        }
      }
      const { error } = await supabase.from("funnel_events").insert({
        event_name: eventName,
        page: clean(body.page, 500),
        session_id: clean(body.sessionId, 100),
        referrer: clean(request.headers.get("referer"), 500),
        user_agent: clean(request.headers.get("user-agent"), 500),
        payload,
      });
      if (error) {
        console.error("Unable to record website event:", error.message);
        return NextResponse.json({ error: "We couldn't record that event." }, { status: 502 });
      }
    } catch (error) {
      console.error("Unable to record website event:", error instanceof Error ? error.message : "Unknown server error");
      return NextResponse.json({ error: "We couldn't record that event." }, { status: 502 });
    }
  }

  return NextResponse.json({ ok: true }, { status: 202 });
}
