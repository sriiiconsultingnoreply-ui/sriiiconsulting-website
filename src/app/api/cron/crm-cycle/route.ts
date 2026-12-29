import { NextResponse } from "next/server";
import { getCrmSession } from "@/lib/crm-auth";
import { runCrmCycle } from "@/lib/crm-cycle";

function authorized(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization");
  if (cronSecret && auth === `Bearer ${cronSecret}`) return true;
  return false;
}

export const runtime = "nodejs";

async function run(request: Request) {
  if (!authorized(request)) {
    const session = await getCrmSession();
    if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  try {
    const report = await runCrmCycle();
    return NextResponse.json({ ok: true, report, ranAt: new Date().toISOString() });
  } catch (error) {
    console.error("CRM cycle failed:", error instanceof Error ? error.message : "Unknown server error");
    return NextResponse.json({ error: "The CRM cycle could not complete." }, { status: 502 });
  }
}

export async function GET(request: Request) {
  return run(request);
}

export async function POST(request: Request) {
  return run(request);
}
