import { NextResponse } from "next/server";

const allowedAnswers = new Set([
  "I want to validate my business idea.",
  "I want to organise or improve my side hustle.",
  "I want to grow an established business.",
]);

export async function POST(request: Request) {
  let body: { answer?: unknown };
  try {
    body = await request.json() as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid concierge response." }, { status: 400 });
  }
  if (typeof body.answer !== "string" || !allowedAnswers.has(body.answer)) {
    return NextResponse.json({ error: "Choose an available concierge option." }, { status: 400 });
  }
  const key = process.env.GROQ_API_KEY;
  const model = process.env.GROQ_MODEL;
  if (!key || !model) {
    return NextResponse.json({ ok: true, data: { source: "predefined" } });
  }
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        model,
        temperature: 0.35,
        max_tokens: 120,
        messages: [
          {
            role: "system",
            content: "You are the SriiiConsulting website guide. Give one brief, encouraging sentence. Recommend only: the Smarter Hustle Readiness Check, business coaching, the Side Hustle Accelerator, Resource Library, or booking a consultation. Do not invent prices, guarantees, availability, or services.",
          },
          { role: "user", content: `Visitor answer: ${body.answer}` },
        ],
      }),
    });
    if (!response.ok) return NextResponse.json({ ok: true, data: { source: "predefined" } });
    const json = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
    const suggestion = json.choices?.[0]?.message?.content?.trim();
    return NextResponse.json({ ok: true, data: { source: "groq", suggestion: suggestion || undefined } });
  } catch {
    return NextResponse.json({ ok: true, data: { source: "predefined" } });
  }
}
