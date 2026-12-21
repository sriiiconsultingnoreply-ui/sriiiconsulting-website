import { NextResponse } from "next/server";
import { getReadinessCategory, validateReadinessAnswers } from "@/lib/readiness-assessment";
import { processSubmission } from "@/lib/workflow-engine";
import { checkPublicRateLimit } from "@/lib/rate-limit";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LEGACY_ASSESSMENT_SHEET_URL = "https://smart-hustler-2.onrender.com/api/submit";

function getLegacySheetParams(name: string, email: string, score: number, category: string, answers: Record<string, number>) {
  const params = new URLSearchParams({
    firstName: name,
    email,
    score: String(score),
    category,
    timestamp: new Date().toISOString(),
    source: "Brothers_Code_Expo",
  });
  for (let index = 1; index <= 11; index++) {
    params.append(`q${index}`, String(answers[`q${index}`]));
  }
  return params;
}

async function syncLegacyAssessmentSheet(url: string, name: string, email: string, score: number, category: string, answers: Record<string, number>) {
  const params = getLegacySheetParams(name, email, score, category, answers);
  const postResponse = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    signal: AbortSignal.timeout(10_000),
    body: params.toString(),
  });
  if (postResponse.ok) {
    try {
      const result = JSON.parse(await postResponse.text()) as { success?: boolean };
      if (result.success === false) {
        const getResponse = await fetch(`${url}?${params.toString()}`, {
          signal: AbortSignal.timeout(10_000),
        });
        return getResponse.ok;
      }
    } catch {
      return true;
    }
    return true;
  }

  const getResponse = await fetch(`${url}?${params.toString()}`, {
    signal: AbortSignal.timeout(10_000),
  });
  return getResponse.ok;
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
      return NextResponse.json({ error: "Invalid assessment submission." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid assessment submission." }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }
  if (!checkPublicRateLimit(`assessment:${getClientKey(request)}`, 8, 60 * 60 * 1000).allowed) {
    return NextResponse.json({ error: "Too many assessment submissions. Please try again later." }, { status: 429 });
  }
  if (body.completed !== true) {
    return NextResponse.json({ error: "Assessment is not complete." }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ error: "Consent is required to save your result for follow-up." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!name || name.length > 160) {
    return NextResponse.json({ error: "Enter your name (up to 160 characters)." }, { status: 400 });
  }
  if (!emailPattern.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const answersResult = validateReadinessAnswers(body.answers);
  if ("error" in answersResult) {
    return NextResponse.json({ error: answersResult.error }, { status: 400 });
  }
  const { answers, score } = answersResult;
  const category = getReadinessCategory(score);

  const turnstile = await verifyTurnstile(request, body.cfTurnstileResponse, "assessment");
  if (!turnstile.ok) {
    return NextResponse.json({ error: "Please complete the security check and try again." }, { status: 403 });
  }

  if (!getSupabaseAdmin()) {
    return NextResponse.json({ error: "Assessment saving is temporarily unavailable. Please try again later." }, { status: 503 });
  }

  let result: Awaited<ReturnType<typeof processSubmission>>;
  try {
    result = await processSubmission({
      submissionType: "assessment",
      name,
      email,
      page: "/assessment",
      source: "website_assessment",
      interest: "Smarter Hustle Readiness Check",
      message: `Readiness result: ${category.title} (${score}/110).`,
      payload: {
        score,
        completed: true,
        identityEstablished: true,
        consent: true,
        category: category.title,
        answers,
      },
    });
  } catch (error) {
    console.error("Unable to save readiness assessment:", error instanceof Error ? error.message : "Unknown server error");
    return NextResponse.json({ error: "We couldn't save your readiness result. Please try again shortly." }, { status: 502 });
  }

  let sheetSync: "synced" | "failed" | "not_configured" = "not_configured";
  const sheetWebhook = process.env.ASSESSMENT_SHEET_WEBHOOK_URL || LEGACY_ASSESSMENT_SHEET_URL;
  if (sheetWebhook) {
    try {
      if (sheetWebhook === LEGACY_ASSESSMENT_SHEET_URL) {
        sheetSync = await syncLegacyAssessmentSheet(sheetWebhook, name, email, score, category.title, answers)
          ? "synced"
          : "failed";
        if (sheetSync === "failed") {
          console.error("Legacy assessment spreadsheet sync failed.");
        }
      } else {
        const sheetResponse = await fetch(sheetWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(10_000),
          body: JSON.stringify({
            timestamp: new Date().toISOString(),
            source: "SriiiConsulting Website",
            leadId: result.leadId,
            name,
            email,
            score,
            category: category.title,
            answers,
            consent: true,
          }),
        });
        if (sheetResponse.ok) {
          sheetSync = "synced";
        } else {
          sheetSync = "failed";
          console.error("Assessment spreadsheet returned a non-success status:", sheetResponse.status);
        }
      }
    } catch (error) {
      sheetSync = "failed";
      console.error("Assessment spreadsheet sync failed:", error instanceof Error ? error.message : "Unknown server error");
    }
  }

  return NextResponse.json({ ok: true, leadId: result.leadId, score, category: category.title, sheetSync }, { status: 201 });
}
