import { getSupabaseAdmin } from "@/lib/supabase-admin";

export type CycleReport = {
  inspectedContacts: number;
  cleanedContacts: number;
  recommendationsCreated: number;
  teamTasksCreated: number;
  quarantinedContacts: number;
  engagementReassessed: number;
  recommendationErrors: string[];
  taskErrors: string[];
  recommendationCandidates: number;
};

export function classifyLeadSubmission(
  submissions: Array<{ type?: unknown; payload?: unknown; created_at?: unknown }>,
  websiteEvents: number,
) {
  const types = submissions.map((submission) => String(submission.type || "").toLowerCase());
  const aiPayloads = submissions
    .map((submission) => (submission.payload as Record<string, unknown> | null)?.ai)
    .filter((value): value is Record<string, unknown> => Boolean(value));
  const spamProbability = aiPayloads.reduce(
    (highest, ai) => Math.max(highest, Number(ai.spamProbability || 0)),
    0,
  );

  let score = Math.min(30, websiteEvents);
  if (types.includes("booking_request")) score += 55;
  if (types.includes("assessment")) score += 25;
  if (types.includes("sbap_plan")) score += 35;
  if (types.includes("accelerator_application")) score += 30;
  if (types.includes("contact")) score += 20;
  if (types.includes("newsletter")) score += 10;

  if (spamProbability >= 0.75) score = 0;
  const clamped = Math.max(0, Math.min(100, score));
  const priority = spamProbability >= 0.75 ? "low" : clamped >= 70 ? "high" : clamped >= 35 ? "medium" : "low";
  return { score: clamped, priority, spamProbability };
}

export async function runCrmCycle(): Promise<CycleReport> {
  const supabase = getSupabaseAdmin();
  if (!supabase) throw new Error("Supabase is unavailable.");

  const report: CycleReport = {
    inspectedContacts: 0,
    cleanedContacts: 0,
    recommendationsCreated: 0,
    teamTasksCreated: 0,
    quarantinedContacts: 0,
    engagementReassessed: 0,
    recommendationErrors: [],
    taskErrors: [],
    recommendationCandidates: 0,
  };

  const [contactsResult, submissionsResult, eventsResult, deliveriesResult] = await Promise.all([
    supabase.from("crm_contacts").select("id,email,name,status,interest_area,updated_at").limit(1000),
    supabase.from("lead_submissions").select("id,email,type,notes,payload,created_at").order("created_at", { ascending: false }).limit(1000),
    supabase.from("funnel_events").select("event_name,page,payload,created_at").order("created_at", { ascending: false }).limit(2000),
    supabase.from("automation_email_deliveries").select("recipient,status,updated_at,created_at").order("created_at", { ascending: false }).limit(1000),
  ]);

  if (contactsResult.error) throw new Error(`Could not inspect CRM contacts: ${contactsResult.error.message}`);
  if (submissionsResult.error) throw new Error(`Could not inspect lead submissions: ${submissionsResult.error.message}`);

  const contacts = contactsResult.data || [];
  const submissions = submissionsResult.data || [];
  const events = eventsResult.data || [];
  const deliveries = deliveriesResult.data || [];
  report.inspectedContacts = contacts.length;

  for (const contact of contacts) {
    const email = String(contact.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      await supabase.from("crm_contacts").update({ status: "needs_review" }).eq("id", contact.id);
      report.cleanedContacts++;
      continue;
    }

    const contactSubmissions = submissions.filter(
      (submission) => String(submission.email || "").trim().toLowerCase() === email,
    );
    const websiteEvents = events.filter((event) => {
      const payload = event.payload as Record<string, unknown> | null;
      return JSON.stringify(payload || {}).toLowerCase().includes(email);
    }).length;
    const classification = classifyLeadSubmission(contactSubmissions, websiteEvents);

    if (classification.spamProbability >= 0.75) {
      await supabase.from("crm_contacts").update({ status: "quarantined" }).eq("id", contact.id);
      report.quarantinedContacts++;
      continue;
    }

    const nextStatus = classification.priority === "high"
      ? "high_priority"
      : classification.priority === "medium"
        ? "qualified"
        : "new";
    if (String(contact.status || "") !== nextStatus) {
      await supabase.from("crm_contacts").update({ status: nextStatus }).eq("id", contact.id);
      report.cleanedContacts++;
    }

    if (classification.priority !== "low") {
      report.recommendationCandidates++;
      const action =
        classification.priority === "high"
          ? "Review immediately and offer a SriiiConsulting consultation."
          : "Prepare a personalized coaching follow-up based on the visitor's submitted need.";
      const leadId = contactSubmissions[0]?.id ? String(contactSubmissions[0].id) : String(contact.id);
      const { data: existingRecommendation } = await supabase
        .from("crm_ai_recommendations")
        .select("id")
        .eq("contact_email", email)
        .eq("status", "pending")
        .limit(1);
      if (!existingRecommendation?.length) {
        const recommendation = await supabase.from("crm_ai_recommendations").insert({
          contact_email: email,
          source_type: "circular_lead_reassessment",
          source_id: leadId,
          observation: `${contactSubmissions.length} submission(s) and ${websiteEvents} linked website event(s) indicate a ${classification.priority} priority lead.`,
          evidence: {
            leadScore: classification.score,
            priority: classification.priority,
            submissionTypes: contactSubmissions.map((submission) => submission.type),
            linkedWebsiteEvents: websiteEvents,
          },
          recommended_action: action,
          confidence: classification.score / 100,
          human_approval_required: true,
          status: "pending",
        });
        if (recommendation.error) {
          report.recommendationErrors.push(`${email}: ${recommendation.error.message}`);
        } else {
          report.recommendationsCreated++;
        }
      }

      const taskId = `cycle-followup-${email.replace(/[^a-z0-9]/gi, "-").slice(0, 80)}`;
      const task = await supabase.from("crm_team_tasks").upsert({
        id: taskId,
        title: `${classification.priority === "high" ? "High-priority" : "Qualify"} lead: ${contact.name || email}`,
        assignee: "Team",
        due_at: new Date(Date.now() + (classification.priority === "high" ? 8 : 24) * 60 * 60 * 1000).toISOString(),
        status: "todo",
        priority: classification.priority,
      }, { onConflict: "id" });
      if (task.error) {
        report.taskErrors.push(`${email}: ${task.error.message}`);
      } else {
        report.teamTasksCreated++;
      }
    }

    const contactDeliveries = deliveries.filter(
      (delivery) => String(delivery.recipient || "").trim().toLowerCase() === email,
    );
    const contactEmailEvents = events.filter((event) => {
      const payload = event.payload as Record<string, unknown> | null;
      return String(payload?.email || "").trim().toLowerCase() === email;
    });
    const replied = contactEmailEvents.some((event) => event.event_name === "email_replied");
    const clicked = contactEmailEvents.some((event) => event.event_name === "email_clicked");
    const opened = contactEmailEvents.some((event) => event.event_name === "email_opened");
    if (contactDeliveries.some((delivery) => delivery.status === "sent")) {
      const hasBooked = contactSubmissions.some((submission) => submission.type === "booking_request");
      if (!hasBooked) {
        report.engagementReassessed++;
        const { data: existingEngagementRecommendation } = await supabase
          .from("crm_ai_recommendations")
          .select("id")
          .eq("contact_email", email)
          .eq("source_type", "email_engagement_reassessment")
          .eq("status", "pending")
          .limit(1);
        if (!existingEngagementRecommendation?.length) {
          await supabase.from("crm_ai_recommendations").insert({
            contact_email: email,
            source_type: "email_engagement_reassessment",
            source_id: String(contact.id),
            observation: "A SriiiConsulting email was delivered, but no booking request is recorded.",
            evidence: {
              deliveredEmailCount: contactDeliveries.filter((delivery) => delivery.status === "sent").length,
              bookingRequestRecorded: false,
              replied,
              clicked,
              opened,
              leadScore: classification.score,
            },
            recommended_action: "Use the CRM to review engagement and decide whether a single personalized human-approved follow-up is appropriate.",
            confidence: 0.55,
            human_approval_required: true,
            status: "pending",
          }).then(({ error }) => {
            if (!error) report.recommendationsCreated++;
          });
        }
      }
    }
  }

  return report;
}
