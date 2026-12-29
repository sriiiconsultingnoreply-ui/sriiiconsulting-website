import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";

const envText = fs.readFileSync(".env", "utf8");
const env = Object.fromEntries(
  envText.split(/\r?\n/)
    .map((line) => line.match(/^([A-Z0-9_]+)=(.*)$/))
    .filter(Boolean)
    .map((match) => [match[1], match[2].replace(/^"|"$/g, "")]),
);
const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const email = "crm-e2e-20261229@sriiiconsulting.org";
const duplicate = await supabase.from("lead_submissions").insert({
  id: "crm-e2e-20261229-duplicate-2",
  type: "contact",
  name: "CRM Verification Lead Duplicate",
  email,
  source: "safe_e2e_test",
  page: "/contact",
  notes: "Duplicate safe test enquiry.",
  payload: { test_record: true, ai: { spamProbability: 0.08, leadPriority: "medium" } },
}).select("*").single();
console.log(JSON.stringify({ insertedDuplicate: duplicate.error ? { error: duplicate.error.message } : duplicate.data }, null, 2));
