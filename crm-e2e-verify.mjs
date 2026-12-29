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

const [contact, leadRows, events, recommendations, tasks, outreach, deliveries, outreachColumns, insights] = await Promise.all([
  supabase.from("crm_contacts").select("*").eq("email", email).maybeSingle(),
  supabase.from("lead_submissions").select("id,type,email,notes,payload,created_at").eq("email", email).order("created_at", { ascending: false }),
  supabase.from("funnel_events").select("id,event_name,page,payload,created_at").contains("payload", { email }).order("created_at", { ascending: false }),
  supabase.from("crm_ai_recommendations").select("*").eq("contact_email", email).order("created_at", { ascending: false }),
  supabase.from("crm_team_tasks").select("*").or(`title.ilike.%${email}%,title.ilike.%CRM Verification Lead%`).order("created_at", { ascending: false }),
  supabase.from("crm_outreach").select("*").eq("email", email).order("sent_at", { ascending: false }),
  supabase.from("automation_email_deliveries").select("*").eq("recipient", email).order("created_at", { ascending: false }),
  supabase.from("crm_outreach").select("provider_message_id,opened_at,clicked_at,replied_at").limit(1),
  supabase.from("crm_ai_insights").select("id,type,insight,metadata,created_at").order("created_at", { ascending: false }).limit(5),
]);

console.log(JSON.stringify({
  contact: contact.error ? { error: contact.error.message } : contact.data,
  leadRows: leadRows.error ? { error: leadRows.error.message } : leadRows.data,
  linkedEvents: events.error ? { error: events.error.message } : events.data,
  recommendations: recommendations.error ? { error: recommendations.error.message } : recommendations.data,
  tasks: tasks.error ? { error: tasks.error.message } : tasks.data,
  outreach: outreach.error ? { error: outreach.error.message } : outreach.data,
  deliveries: deliveries.error ? { error: deliveries.error.message } : deliveries.data,
  outreachEngagementColumns: outreachColumns.error ? { error: outreachColumns.error.message } : "available",
  recentAIInsights: insights.error ? { error: insights.error.message } : insights.data,
}, null, 2));
