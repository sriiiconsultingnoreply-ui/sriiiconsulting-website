const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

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
    const stripeSecretKey = Deno.env.get("STRIPE_SECRET_KEY");
    const stripePriceId = Deno.env.get("STRIPE_PRICE_ID");

    if (!stripeSecretKey) {
      return new Response(JSON.stringify({ error: "Stripe secret key missing" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = await req.json();
    const {
      email,
      firstName,
      lastName,
      couponCode,
      successUrl,
      cancelUrl,
      isGift,
      country,
      paymentMethod,
      amount,
    } = body ?? {};

    if (!email || !successUrl || !cancelUrl) {
      return new Response(JSON.stringify({ error: "Missing required checkout fields" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const form = new URLSearchParams();
    form.append("mode", "payment");
    if (stripePriceId) {
      form.append("line_items[0][price]", stripePriceId);
    } else {
      const amountValue = Number(amount);
      const unitAmount = Number.isFinite(amountValue) ? Math.round(amountValue * 100) : 4999;
      form.append("line_items[0][price_data][currency]", "usd");
      form.append("line_items[0][price_data][product_data][name]", "Side Hustle Accelerator");
      form.append("line_items[0][price_data][unit_amount]", String(Math.max(50, unitAmount)));
    }
    form.append("line_items[0][quantity]", "1");
    form.append("success_url", successUrl);
    form.append("cancel_url", cancelUrl);
    form.append("customer_email", email);
    form.append("metadata[first_name]", String(firstName || ""));
    form.append("metadata[last_name]", String(lastName || ""));
    form.append("metadata[coupon_code]", String(couponCode || ""));
    form.append("metadata[country]", String(country || ""));
    form.append("metadata[payment_method]", String(paymentMethod || ""));
    form.append("metadata[is_gift]", isGift ? "1" : "0");

    const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${stripeSecretKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });

    const stripeData = await stripeRes.json();
    if (!stripeRes.ok) {
      return new Response(JSON.stringify({ error: stripeData?.error?.message || "Stripe error" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ url: stripeData.url, sessionId: stripeData.id }), {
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
