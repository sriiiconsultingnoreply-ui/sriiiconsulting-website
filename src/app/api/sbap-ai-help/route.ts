import { NextResponse } from "next/server";
import { coachFallbackForField, formatCoachReply } from "@/lib/coach-reply";
import { checkPublicRateLimit } from "@/lib/rate-limit";

const allowedFields = new Set([
  "businessName",
  "contactName",
  "mission",
  "idealClient",
  "lifestyle",
  "personalIncome",
  "annualRevenue",
  "incomeStreams",
  "businessType",
  "goals",
  "smarterGoal",
  "general",
]);
const fallbackModel = "openai/gpt-oss-20b";

function getClientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("cf-connecting-ip") || "unknown";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid coaching request." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid coaching request." }, { status: 400 });
  }

  if (typeof body.field !== "string" || !allowedFields.has(body.field)) {
    return NextResponse.json({ error: "Choose a valid plan section for coaching." }, { status: 400 });
  }
  if (typeof body.context !== "undefined" && typeof body.context !== "string") {
    return NextResponse.json({ error: "The draft must be text." }, { status: 400 });
  }
  const context = typeof body.context === "string" ? body.context.trim() : "";
  if (context.length > 3000) {
    return NextResponse.json({ error: "Please shorten your draft to 3,000 characters or fewer." }, { status: 400 });
  }

  if (!checkPublicRateLimit(`sbap-ai:${getClientKey(request)}`, 20).allowed) {
    return NextResponse.json({ error: "Coach Sam is receiving too many requests. Please try again in 15 minutes." }, { status: 429 });
  }

  const key = process.env.GROQ_API_KEY;
  const model = process.env.GROQ_MODEL;
  if (!key || !model) {
    return NextResponse.json({ error: "Coach Sam’s AI is temporarily unavailable. You can continue your plan and try again later." }, { status: 503 });
  }

  try {
    const requestCompletion = (completionModel: string) => fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        model: completionModel,
        temperature: 0.65,
        max_tokens: 300,
        messages: [
          {
            role: "system",
            content: "You are Coach Sam, a practical SriiiConsulting business coach. Give useful, concise, honest guidance. Reply in plain text with at most three short sentences; do not use Markdown, bullets, headings, asterisks, or numbered lists. Do not invent customer details, prices, guarantees or availability.",
          },
          {
            role: "user",
            content: `Improve this answer for the SBAP field "${body.field}". Existing answer: ${context || "(empty)"}`,
          },
        ],
      }),
    });
    let response = await requestCompletion(model);
    if (!response.ok && response.status === 404 && model !== fallbackModel) {
      const providerError = await response.json() as { error?: { code?: string } };
      if (providerError.error?.code === "model_not_found") {
        console.warn("Configured Coach Sam model is unavailable; retrying with the fallback model.");
        response = await requestCompletion(fallbackModel);
      }
    }
    if (!response.ok) {
      console.error("Coach Sam AI provider returned an error:", response.status);
      return NextResponse.json({ error: "Coach Sam couldn’t prepare a suggestion right now. Your draft is unchanged; please try again." }, { status: 502 });
    }
    const json = await response.json() as {
      choices?: Array<{ finish_reason?: string; message?: { content?: string } }>;
    };
    const choice = json.choices?.[0];
    const suggestion = choice?.message?.content?.trim();
    if (!suggestion) {
      console.warn("Coach Sam AI provider returned an empty completion.", {
        finishReason: choice?.finish_reason || "not provided",
      });
      return NextResponse.json({
        success: true,
        data: { suggestion: coachFallbackForField(body.field) },
      });
    }
    return NextResponse.json({ success: true, data: { suggestion: formatCoachReply(suggestion) } });
  } catch (error) {
    console.error("Coach Sam AI request failed:", error instanceof Error ? error.message : "Unknown server error");
    return NextResponse.json({ error: "Coach Sam couldn’t prepare a suggestion right now. Your draft is unchanged; please try again." }, { status: 502 });
  }
}
