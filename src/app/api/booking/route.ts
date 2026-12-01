import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { processSubmission } from "@/lib/workflow-engine";
import { checkPublicRateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";

const serviceMap: Record<string, { label: string; duration: string }> = {
  clarity_call: { label: "Clarity Call", duration: "30 mins" },
  coaching_session: { label: "Coaching Session", duration: "60 mins" },
  strategy_session: { label: "Strategy Session", duration: "90 mins" },
  workshop_accelerator: { label: "Workshop or Accelerator Info", duration: "Next cohort" },
};

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkPublicRateLimit(`booking:${forwarded}`, 8).allowed) {
    return NextResponse.json({ error: "Please wait a moment before submitting another request." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try {
    body = await request.json() as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Please submit a valid booking request." }, { status: 400 });
  }

  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true, bookingId: randomUUID() }, { status: 202 });
  }
  const turnstile = await verifyTurnstile(request, body.cfTurnstileResponse, "booking");
  if (!turnstile.ok) {
    return NextResponse.json({ error: "Please complete the security check and try again." }, { status: 403 });
  }

  const fullName = clean(body.fullName, 120);
  const email = clean(body.email, 254).toLowerCase();
  const businessName = clean(body.businessName, 160);
  const stage = clean(body.stage, 40);
  const notes = clean(body.notes, 3000);
  const preferredDate = clean(body.preferredDate, 20);
  const preferredTime = clean(body.preferredTime, 20);
  const service = clean(body.service, 40);

  if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !serviceMap[service] || !["just_starting", "early_growth", "looking_to_scale"].includes(stage)) {
    return NextResponse.json({ error: "Please complete the required booking information." }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Booking storage is unavailable. Please email coach.reed@sriiiconsulting.org." }, { status: 503 });
  }

  const bookingId = randomUUID();
  const selectedService = serviceMap[service];
  const payload = {
    service,
    service_label: selectedService.label,
    duration: selectedService.duration,
    business_name: businessName,
    stage,
    preferred_date: preferredDate,
    preferred_time: preferredTime,
    notes,
    status: "request_pending",
  };

  const workflow = await processSubmission({
    id: bookingId,
    submissionType: "booking_request",
    name: fullName,
    email,
    interest: selectedService.label,
    message: notes,
    stage,
    source: "website_booking",
    page: "/booking",
    payload,
  });
  if (!workflow.leadId) {
    console.error("Unable to save booking request");
    return NextResponse.json({ error: "We couldn't save your booking request. Please try again shortly." }, { status: 502 });
  }


  return NextResponse.json({
    ok: true,
    bookingId,
    status: "request_pending",
  }, { status: 201 });
}
