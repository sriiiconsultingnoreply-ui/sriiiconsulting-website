import { NextResponse } from "next/server";
import { processSubmission } from "@/lib/workflow-engine";
import { checkPublicRateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";

type ContactBody = {
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  interest?: unknown;
  message?: unknown;
  website?: unknown;
  cfTurnstileResponse?: unknown;
};

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkPublicRateLimit(`contact:${forwarded}`).allowed) {
    return NextResponse.json({ error: "Please wait a moment before submitting again." }, { status: 429 });
  }
  let body: ContactBody;
  try {
    body = await request.json() as ContactBody;
  } catch {
    return NextResponse.json({ error: "Please submit a valid contact form." }, { status: 400 });
  }
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }
  const turnstile = await verifyTurnstile(request, body.cfTurnstileResponse, "contact");
  if (!turnstile.ok) {
    return NextResponse.json({ error: "Please complete the security check and try again." }, { status: 403 });
  }

  const firstName = cleanText(body.firstName, 80);
  const lastName = cleanText(body.lastName, 80);
  const email = cleanText(body.email, 254);
  const interest = cleanText(body.interest, 80);
  const message = cleanText(body.message, 3000);
  const validInterests = ["Business Coaching", "Side Hustle Accelerator", "Strategic Partnership", "General Inquiry"];

  if (!firstName || !lastName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !validInterests.includes(interest) || message.length < 5) {
    return NextResponse.json({ error: "Please complete all fields with valid information." }, { status: 400 });
  }


  try {
    const result = await processSubmission({
      submissionType: "contact",
      name: `${firstName} ${lastName}`.trim(),
      email,
      interest,
      message,
      page: "/contact",
      source: "website_contact",
      payload: { firstName, lastName, interest },
    });
    return NextResponse.json({ ok: true, leadId: result.leadId, aiSource: result.intelligence.source });
  } catch (error) {
    console.error("Unable to process contact submission:", error instanceof Error ? error.message : "Unknown server error");
    return NextResponse.json({ error: "We couldn't send your message right now. Please try again shortly." }, { status: 502 });
  }
}
