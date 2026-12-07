import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { processSubmission } from "@/lib/workflow-engine";
import { checkPublicRateLimit } from "@/lib/rate-limit";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedStages = new Set(["idea", "just_starting", "early_growth", "looking_to_scale"]);

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function getClientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("cf-connecting-ip") || "unknown";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid application submission." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid application submission." }, { status: 400 });
  }

  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }
  if (!checkPublicRateLimit(`accelerator-application:${getClientKey(request)}`, 8, 60 * 60 * 1000).allowed) {
    return NextResponse.json({ error: "Too many application attempts. Please try again later." }, { status: 429 });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 254).toLowerCase();
  const businessName = clean(body.businessName, 160);
  const stage = clean(body.stage, 40);
  const goals = clean(body.goals, 3000);
  if (!name || !emailPattern.test(email) || !allowedStages.has(stage) || goals.length < 5) {
    return NextResponse.json({ error: "Please complete all required application fields." }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ error: "Consent is required before submitting your application." }, { status: 400 });
  }

  const turnstile = await verifyTurnstile(request, body.cfTurnstileResponse, "accelerator");
  if (!turnstile.ok) {
    return NextResponse.json({ error: "Please complete the security check and try again." }, { status: 403 });
  }
  if (!getSupabaseAdmin()) {
    return NextResponse.json({ error: "Application storage is temporarily unavailable. Please try again later." }, { status: 503 });
  }

  const leadId = randomUUID();
  try {
    await processSubmission({
      id: leadId,
      submissionType: "accelerator_application",
      name,
      email,
      interest: "Side Hustle Accelerator Application",
      message: goals,
      stage,
      page: "/enroll",
      source: "website_accelerator",
      payload: {
        applicationType: "accelerator",
        businessName,
        goals,
        consent: true,
      },
    });
  } catch (error) {
    console.error("Unable to save accelerator application:", error instanceof Error ? error.message : "Unknown server error");
    return NextResponse.json({ error: "We couldn't save your application. Please try again shortly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, applicationId: leadId }, { status: 201 });
}
