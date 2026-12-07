import { NextResponse } from "next/server";
import { brandedTemplate, sendTransactionalEmail } from "@/lib/email-service";
import { checkPublicRateLimit } from "@/lib/rate-limit";
import { formatShortyPlan, validateShortyPlan } from "@/lib/shorty-plan";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { verifyTurnstile } from "@/lib/turnstile";
import { processSubmission } from "@/lib/workflow-engine";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function getClientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("cf-connecting-ip") || "unknown";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid plan request." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid plan request." }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }

  const action = body.action;
  if (action !== "save" && action !== "email") {
    return NextResponse.json({ error: "Choose whether to save or email your plan." }, { status: 400 });
  }

  const rateKey = getClientKey(request);
  if (!checkPublicRateLimit(`shorty-plan:${rateKey}`, 8, 60 * 60 * 1000).allowed) {
    return NextResponse.json({ error: "Too many plan requests. Please try again in an hour." }, { status: 429 });
  }

  const turnstile = await verifyTurnstile(request, body.cfTurnstileResponse, "shorty_plan");
  if (!turnstile.ok) {
    return NextResponse.json({ error: "Complete the security check and try again." }, { status: 403 });
  }

  const planResult = validateShortyPlan(body.plan);
  if ("error" in planResult) {
    return NextResponse.json({ error: planResult.error }, { status: 400 });
  }
  const plan = planResult.plan;
  const contactName = typeof body.contactName === "string" ? body.contactName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const planId = typeof body.planId === "string" ? body.planId : "";

  if (!contactName || contactName.length > 120) {
    return NextResponse.json({ error: "Enter your name (up to 120 characters)." }, { status: 400 });
  }
  if (!emailPattern.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ error: "Please agree to plan storage and follow-up before submitting." }, { status: 400 });
  }
  if (!uuidPattern.test(planId)) {
    return NextResponse.json({ error: "Your plan session expired. Please start the plan again." }, { status: 400 });
  }
  if (action === "email" && !checkPublicRateLimit(`shorty-plan-email:${email}`, 3, 60 * 60 * 1000).allowed) {
    return NextResponse.json({ error: "This email address has reached its hourly plan-email limit. Please try again later." }, { status: 429 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Plan saving is temporarily unavailable. Please try again later." }, { status: 503 });
  }

  const existingResult = await supabase
    .from("lead_submissions")
    .select("id,payload")
    .eq("id", planId)
    .eq("type", "sbap_plan")
    .eq("email", email)
    .maybeSingle();
  if (existingResult.error) {
    console.error("Unable to check saved Shorty plan:", existingResult.error.message);
    return NextResponse.json({ error: "We couldn't verify your saved plan. Please try again." }, { status: 503 });
  }

  let savedPlan = plan;
  let savedContactName = contactName;
  if (existingResult.data) {
    const payload = existingResult.data.payload;
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return NextResponse.json({ error: "The saved plan could not be read. Please start again." }, { status: 500 });
    }
    const savedPlanResult = validateShortyPlan((payload as Record<string, unknown>).shortyPlan);
    if ("error" in savedPlanResult) {
      return NextResponse.json({ error: "The saved plan could not be read. Please start again." }, { status: 500 });
    }
    savedPlan = savedPlanResult.plan;
    const storedName = (payload as Record<string, unknown>).contactName;
    if (typeof storedName === "string" && storedName.trim()) savedContactName = storedName.trim();
  } else {
    const summary = `Business: ${plan.businessName}\nType: ${plan.businessType}\nTop goals: ${plan.goals}`;
    try {
      await processSubmission({
        id: planId,
        submissionType: "sbap_plan",
        name: contactName,
        email,
        interest: "Shorty Business Action Plan",
        stage: plan.businessType,
        message: summary,
        page: "/shorty-business-action-plan",
        source: "website_shorty_business_action_plan",
        payload: {
          shortyPlan: plan,
          contactName,
          consent: true,
        },
      });
    } catch (error) {
      console.error("Unable to save Shorty plan to CRM:", error instanceof Error ? error.message : "Unknown server error");
      return NextResponse.json({ error: "We couldn't save your plan. Please try again." }, { status: 503 });
    }
  }

  const consentResult = await supabase.from("crm_communication_consent").upsert({
    email,
    consent_type: "sbap_plan_followup",
    granted: true,
    source: "website_shorty_business_action_plan",
  }, { onConflict: "email,consent_type" });
  if (consentResult.error) {
    console.error("Unable to record Shorty plan consent:", consentResult.error.message);
    return NextResponse.json({
      error: "Your plan was saved, but we couldn't record your follow-up preference. Please try again.",
      leadId: planId,
      saved: true,
    }, { status: 503 });
  }

  if (action === "save") {
    return NextResponse.json({ ok: true, saved: true, leadId: planId }, { status: 200 });
  }

  const delivery = await sendTransactionalEmail({
    to: email,
    subject: "Your Shorty Business Action Plan",
    template: brandedTemplate({
      firstName: savedContactName.split(/\s+/)[0],
      heading: "Your Shorty Business Action Plan",
      body: `Here is the completed plan you requested:\n\n${formatShortyPlan(savedPlan)}`,
    }),
    idempotencyKey: `sbap-plan-${planId}-${email}`,
    type: "sbap_plan_email",
    contactEmail: email,
  });

  if (delivery.pending) {
    return NextResponse.json({
      ok: true,
      saved: true,
      pending: true,
      leadId: planId,
      message: "Your plan is saved and its email is already being processed.",
    }, { status: 202 });
  }
  if (!delivery.sent) {
    return NextResponse.json({
      error: "Your plan is saved, but we couldn't email it. Please try again.",
      saved: true,
      leadId: planId,
    }, { status: 503 });
  }

  return NextResponse.json({
    ok: true,
    saved: true,
    emailed: true,
    alreadySent: delivery.duplicate === true,
    leadId: planId,
  }, { status: 200 });
}
