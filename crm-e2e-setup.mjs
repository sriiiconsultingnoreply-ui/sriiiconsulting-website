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

await supabase.from("lead_submissions").delete().eq("email", email);
await supabase.from("crm_contacts").delete().eq("email", email);
await supabase.from("funnel_events").delete().contains("payload", { email });
await supabase.from("crm_ai_recommendations").delete().eq("contact_email", email);
await supabase.from("crm_team_tasks").delete().like("title", `%${email}%`);

const lead = await supabase.from("lead_submissions").insert({
  id: "crm-e2e-20261229",
  type: "contact",
  name: "CRM Verification Lead",
  email,
  phone: "",
  source: "safe_e2e_test",
  page: "/contact",
  notes: "I want to validate how SriiiConsulting can help my small side hustle grow sustainably.",
  payload: {
    test_record: true,
    interest: "Business coaching",
    stage: "side_hustle",
    ai: {
      spamProbability: 0.08,
      leadPriority: "medium",
      intent: "Coaching enquiry",
      mainChallenge: "Need strategy for a growing side hustle",
      recommendedNextAction: "Offer a coaching consultation",
    },
  },
}).select("*").single();

const contact = await supabase.from("crm_contacts").insert({
  email,
  name: "CRM Verification Lead",
  phone: "",
  platform_source: "safe_e2e_test",
  how_met: "contact",
  interest_area: "Business coaching",
  conversation_notes: "I want to validate how SriiiConsulting can help my small side hustle grow sustainably.",
  status: "new",
}).select("*").single();

const event = await supabase.from("funnel_events").insert({
  event_name: "contact_submission",
  page: "/contact",
  session_id: "safe-e2e-session",
  payload: {
    email,
    test_record: true,
    lead_id: "crm-e2e-20261229",
    submission_type: "contact",
    event_id: "safe-e2e-contact-20261229",
  },
}).select("*").single();

console.log(JSON.stringify({
  lead: lead.error ? { error: lead.error.message } : lead.data,
  contact: contact.error ? { error: contact.error.message } : contact.data,
  event: event.error ? { error: event.error.message } : event.data,
}, null, 2));
