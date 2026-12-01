const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, stripe-signature",
};

function secureCompare(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i += 1) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

async function hmacSha256Hex(secret: string, payload: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function parseStripeSignature(header: string): { t: string; v1: string[] } {
  const parts = header.split(",").map((p) => p.trim());
  let t = "";
  const v1: string[] = [];
  for (const part of parts) {
    const [k, v] = part.split("=");
    if (k === "t") t = v || "";
    if (k === "v1" && v) v1.push(v);
  }
  return { t, v1 };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const endpointSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
    const relayUrl = Deno.env.get("NEXT_STRIPE_WEBHOOK_RELAY_URL");
    const relaySecret = Deno.env.get("STRIPE_WEBHOOK_SHARED_SECRET");
    const sigHeader = req.headers.get("stripe-signature") || "";

    if (!endpointSecret || !relayUrl || !relaySecret) {
      return new Response(JSON.stringify({ error: "Missing webhook env configuration" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!sigHeader) {
      return new Response(JSON.stringify({ error: "Missing stripe-signature header" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const bodyText = await req.text();
    const { t, v1 } = parseStripeSignature(sigHeader);
    if (!t || v1.length === 0) {
      return new Response(JSON.stringify({ error: "Invalid stripe-signature header format" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const signedPayload = `${t}.${bodyText}`;
    const expected = await hmacSha256Hex(endpointSecret, signedPayload);
    const valid = v1.some((sig) => secureCompare(sig, expected));
    if (!valid) {
      return new Response(JSON.stringify({ error: "Invalid Stripe signature" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const parsed = JSON.parse(bodyText) as Record<string, unknown>;
    const relayRes = await fetch(relayUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-webhook-secret": relaySecret,
      },
      body: JSON.stringify(parsed),
    });

    if (!relayRes.ok) {
      const relayText = await relayRes.text();
      return new Response(JSON.stringify({ error: "Relay failed", relayStatus: relayRes.status, relayText }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
