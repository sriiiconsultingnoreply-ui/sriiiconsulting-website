import { NextResponse } from "next/server";
import { processSubmission } from "@/lib/workflow-engine";
import { checkPublicRateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkPublicRateLimit(`newsletter:${forwarded}`, 6).allowed) {
    return NextResponse.json({ error: "Please wait a moment before subscribing again." }, { status: 429 });
  }
  let body: { email?: unknown; firstName?: unknown; consent?: unknown; sourcePage?: unknown; website?: unknown; cfTurnstileResponse?: unknown };
  try {
    body = await request.json() as typeof body;
  } catch {
    return NextResponse.json({ error: "Please submit a valid newsletter request." }, { status: 400 });
  }
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }
  const turnstile = await verifyTurnstile(request, body.cfTurnstileResponse, "newsletter");
  if (!turnstile.ok) {
    return NextResponse.json({ error: "Please complete the security check and try again.", code: turnstile.reason }, { status: 403 });
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const firstName = typeof body.firstName === "string" ? body.firstName.trim().slice(0, 80) : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ error: "Consent is required to subscribe." }, { status: 400 });
  }
  const page = typeof body.sourcePage === "string" ? body.sourcePage.slice(0, 500) : "/newsletter";
  const result = await processSubmission({
    submissionType: "newsletter",
    name: firstName,
    email,
    page,
    source: "website_newsletter",
    payload: { consent: true, consentType: "newsletter" },
  });
  return NextResponse.json({ ok: true, leadId: result.leadId }, { status: 201 });
}
