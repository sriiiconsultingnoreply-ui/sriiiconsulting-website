import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const canonical = (() => {
    try {
      return new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sriiiconsulting.org").hostname;
    } catch {
      return "";
    }
  })();
  const configuredHostnames = (process.env.TURNSTILE_HOSTNAMES || "")
    .split(",")
    .map((hostname) => hostname.trim())
    .filter(Boolean);
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const requestHostname = (forwardedHost || request.headers.get("host") || "").split(":")[0];

  return NextResponse.json({
    ok: Boolean(process.env.TURNSTILE_SECRET && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && canonical),
    secretConfigured: Boolean(process.env.TURNSTILE_SECRET),
    siteKeyConfigured: Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY),
    canonicalHostname: canonical,
    requestHostname,
    hostnamesConfigured: configuredHostnames,
  });
}
