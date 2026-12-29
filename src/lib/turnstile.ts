type TurnstileResponse = {
  success: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
};

export async function verifyTurnstile(
  request: Request,
  token: unknown,
  expectedAction: string,
) {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) return { ok: false, reason: "missing_secret" };
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return { ok: false, reason: "missing_token" };
  }

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const remoteip = forwarded || undefined;
  const canonicalHostname = (() => {
    try {
      return new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sriiiconsulting.org").hostname.toLowerCase();
    } catch {
      return "";
    }
  })();
  const hostnames = new Set(
    (process.env.TURNSTILE_HOSTNAMES || "")
      .split(",")
      .map((hostname) => hostname.trim().toLowerCase())
      .filter(Boolean),
  );
  if (canonicalHostname) hostnames.add(canonicalHostname);
  if (canonicalHostname === "sriiiconsulting.org") hostnames.add("www.sriiiconsulting.org");
  if (hostnames.size === 0) return { ok: false, reason: "missing_hostnames" };

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({
        secret,
        response: token,
        ...(remoteip ? { remoteip } : {}),
      }),
    });
    if (!response.ok) return { ok: false, reason: "siteverify_error" };
    const result = await response.json() as TurnstileResponse;
    if (
      !result.success ||
      result.action !== expectedAction ||
      !result.hostname ||
      !hostnames.has(result.hostname)
    ) {
      return { ok: false, reason: "challenge_rejected" };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: "siteverify_unavailable" };
  }
}
