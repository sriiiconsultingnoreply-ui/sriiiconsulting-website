import fs from "node:fs";
import path from "node:path";

function readEnvFile(envPath) {
  const out = {};
  if (!fs.existsSync(envPath)) return out;
  const raw = fs.readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx <= 0) continue;
    const key = trimmed.slice(0, idx).trim();
    const val = trimmed.slice(idx + 1).trim();
    out[key] = val;
  }
  return out;
}

const envPath = path.join(process.cwd(), ".env");
const fileEnv = readEnvFile(envPath);
const functionsBase =
  process.env.NEXT_PUBLIC_SUPABASE_FUNCTIONS_URL ||
  fileEnv.NEXT_PUBLIC_SUPABASE_FUNCTIONS_URL ||
  "";
const key =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  fileEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY ||
  fileEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "";

if (!functionsBase) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_FUNCTIONS_URL");
  process.exit(1);
}
if (!key) {
  console.error("Missing publishable/anon key");
  process.exit(1);
}

const endpoint = functionsBase.replace(/\/$/, "") + "/create-stripe-checkout";
const payload = {
  email: "test@example.com",
  firstName: "Test",
  lastName: "User",
  country: "united-states",
  isGift: false,
  couponCode: "",
  paymentMethod: "card",
  amount: 49.99,
  successUrl: "http://localhost:3000/enroll?checkout_success=1&session_id={CHECKOUT_SESSION_ID}",
  cancelUrl: "http://localhost:3000/enroll",
};

console.log("Endpoint:", endpoint);
console.log("Key prefix:", key.slice(0, 20) + "...");

const res = await fetch(endpoint, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    apikey: key,
    Authorization: `Bearer ${key}`,
  },
  body: JSON.stringify(payload),
});


const text = await res.text();


console.log("HTTP:", res.status, res.statusText);
console.log("Body:", text);
