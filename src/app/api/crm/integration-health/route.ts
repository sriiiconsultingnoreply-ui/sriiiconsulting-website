import { NextResponse } from "next/server";
import { getCrmSession } from "@/lib/crm-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function GET() {
  const session = await getCrmSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const supabase = getSupabaseAdmin();
  const health = {
    supabase: {
      status: supabase ? "configured" : "missing_credentials",
      centralStore: Boolean(supabase),
    },
    groq: {
      status: process.env.GROQ_API_KEY && process.env.GROQ_MODEL ? "configured" : "missing_credentials",
    },
    smtp: {
      status: process.env.SMTP_HOST && process.env.SMTP_PORT && process.env.SMTP_USER && process.env.SMTP_PASS
        ? "configured"
        : "missing_credentials",
      sender: "noreply@sriiiconsulting.org",
    },
    constantContact: { status: "configured_tracker_not_api_connection" },
    coachAccountable: {
      status: process.env.COACH_ACCOUNTABLE_API_ID && process.env.COACH_ACCOUNTABLE_API_KEY
        ? "configured_not_verified"
        : "missing_credentials",
    },
    stripe: { status: process.env.STRIPE_SECRET_KEY ? "configured_not_tested" : "missing_credentials" },
    thinkific: { status: "not_connected" },
    googleAnalytics: {
      status: "browser_tracking_configured",
      measurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-P1DNDGG9YP",
      dataApiReporting: "not_connected_to_crm",
    },
    vercelAnalytics: { status: "implemented_in_application" },
    vercelSpeedInsights: { status: "implemented_in_application" },
  };

  return NextResponse.json({ ok: true, health, testedAt: new Date().toISOString() });
}
