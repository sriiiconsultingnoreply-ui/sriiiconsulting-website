import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: { field?: unknown; context?: unknown };
  try {
    body = await request.json() as typeof body;
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 });
  }
  const field = typeof body.field === "string" ? body.field.slice(0, 80) : "general";
  const context = typeof body.context === "string" ? body.context.slice(0, 3000) : "";
  const fallback = "Start simple: name the people you serve, the result you deliver, and one action you can take in the next 30 days.";
  const key = process.env.GROQ_API_KEY;
  const model = process.env.GROQ_MODEL;
  if (!key || !model) return NextResponse.json({ success: true, data: { suggestion: fallback } });
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        temperature: 0.65,
        max_tokens: 300,
        messages: [
          { role: "system", content: "You are Coach Sam, a practical SriiiConsulting business coach. Give useful, concise, honest guidance. Do not invent customer details, prices, guarantees or availability." },
          { role: "user", content: `Improve this answer for the SBAP field "${field}". Existing answer: ${context || "(empty)"}` },
        ],
      }),
    });
    if (!response.ok) return NextResponse.json({ success: true, data: { suggestion: fallback } });
    const json = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
    return NextResponse.json({ success: true, data: { suggestion: json.choices?.[0]?.message?.content?.trim() || fallback } });
  } catch {
    return NextResponse.json({ success: true, data: { suggestion: fallback } });
  }
}
