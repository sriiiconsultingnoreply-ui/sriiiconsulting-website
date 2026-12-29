import { randomUUID } from "node:crypto";
import { analyseLead, type LeadIntelligence } from "@/lib/ai-intelligence";
import { brandedTemplate, sendTransactionalEmail } from "@/lib/email-service";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export type SubmissionInput = {
  id?: string;
  submissionType: "contact" | "booking_request" | "newsletter" | "assessment" | "accelerator_application" | "sbap_plan";
  name: string;
  email: string;
  phone?: string;
  interest?: string;
  message?: string;
  stage?: string;
  page: string;
  source: string;
  payload?: Record<string, unknown>;
};

function fallbackDuplicateIntelligence(input: SubmissionInput): LeadIntelligence {
  const name = input.name.trim().split(/\s+/).filter(Boolean);
  return {
    firstName: name[0] || "",
    lastName: name.slice(1).join(" "),
    intent: input.submissionType,
    businessStage: input.stage || "Not provided",
    industry: "Not provided",
    mainChallenge: input.message || "Not provided",
    coachingInterest: input.interest || "General coaching",
    urgency: input.submissionType === "booking_request" ? "high" : "medium",
    leadPriority: input.submissionType === "booking_request" ? "high" : "medium",
    spamProbability: 0.08,
    relevantResource: "SriiiConsulting Smart Hustler Toolkit",
    recommendedNextAction: "Review existing submission to avoid duplicate follow-up.",
    personalisationContext: name[0] ? `Address ${name[0]} personally.` : "Use a warm, general greeting.",
    factualContext: input.message || "No additional submitted context.",
    source: "fallback",
  };
}

export async function processSubmission(input: SubmissionInput) {
  const supabase = getSupabaseAdmin();
  const leadId = input.id || randomUUID();
  let automationRunId = "";
  const email = input.email.trim().toLowerCase();

  if (supabase && email && input.submissionType !== "sbap_plan" && !input.id) {
    const recent = await supabase
      .from("lead_submissions")
      .select("id")
      .eq("email", email)
      .eq("type", input.submissionType)
      .gte("created_at", new Date(Date.now() - 10 * 60 * 1000).toISOString())
      .order("created_at", { ascending: false })
      .limit(1);
    if (!recent.error && recent.data?.length) {
      return {
        leadId: String(recent.data[0].id),
        intelligence: fallbackDuplicateIntelligence(input),
        duplicate: true,
      } as {
        leadId: string;
        intelligence: LeadIntelligence;
        duplicate: true;
      };
    }
  }

  const intelligence = await analyseLead({
    name: input.name,
    email,
    interest: input.interest,
    message: input.message,
    stage: input.stage,
    submissionType: input.submissionType,
  });

  if (supabase) {
    const run = await supabase.from("automation_runs").insert({
      workflow: input.submissionType,
      status: "running",
      source_id: leadId,
    }).select("id").single();
    automationRunId = run.error ? "" : String(run.data?.id || "");
    const leadInsert = await supabase.from("lead_submissions").upsert({
      id: leadId,
      type: input.submissionType,
      name: input.name,
      email,
      phone: input.phone || "",
      source: input.source,
      page: input.page,
      notes: input.message || "",
      payload: {
        ...input.payload,
        ai: intelligence,
      },
    }, { onConflict: "id" });
    if (leadInsert.error) {
      throw new Error(`Supabase lead submission storage failed: ${leadInsert.error.message}`);
    }

    const contactUpsert = await supabase.from("crm_contacts").upsert({
      email,
      name: input.name,
      phone: input.phone || "",
      platform_source: input.source,
      how_met: input.submissionType,
      interest_area: input.interest || intelligence.coachingInterest,
      conversation_notes: input.message || "",
      status: intelligence.leadPriority === "high" ? "high_priority" : "new",
      updated_at: new Date().toISOString(),
    }, { onConflict: "email" });
    if (contactUpsert.error) {
      throw new Error(`Supabase CRM contact storage failed: ${contactUpsert.error.message}`);
    }

    const eventInsert = await supabase.from("funnel_events").insert({
      event_name: `${input.submissionType}_submission`,
      page: input.page,
      session_id: "",
      payload: {
        lead_id: leadId,
        submission_type: input.submissionType,
        intent: intelligence.intent,
        lead_priority: intelligence.leadPriority,
        ai_source: intelligence.source,
      },
    });
    if (eventInsert.error) {
      throw new Error(`Supabase journey event storage failed: ${eventInsert.error.message}`);
    }

    if (intelligence.leadPriority !== "low" && input.submissionType !== "newsletter") {
      await supabase.from("crm_team_tasks").upsert({
        id: `followup-${leadId}`,
        title: `Follow up with ${input.name || "new lead"}`,
        assignee: "Team",
        due_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        status: "todo",
        priority: intelligence.leadPriority === "high" ? "high" : "medium",
      }, { onConflict: "id" });
    }

    if (input.submissionType === "newsletter") {
      try {
        await supabase.from("crm_communication_consent").upsert({
          email,
          consent_type: "newsletter",
          granted: input.payload?.consent === true,
          source: input.source,
        }, { onConflict: "email,consent_type" });
      } catch {
        // Optional until the automation migration is applied.
      }
    }

    try {
      await supabase.from("crm_ai_recommendations").insert({
        contact_email: email,
        source_type: input.submissionType,
        source_id: leadId,
        observation: intelligence.mainChallenge,
        evidence: {
          submittedFacts: intelligence.factualContext,
          intent: intelligence.intent,
          businessStage: intelligence.businessStage,
          leadPriority: intelligence.leadPriority,
          aiSource: intelligence.source,
        },
        recommended_action: intelligence.recommendedNextAction,
        confidence: intelligence.leadPriority === "high" ? 0.85 : 0.65,
        human_approval_required: true,
        status: "pending",
      });
    } catch {
      // Optional until the automation migration is applied.
    }
  }

  if (intelligence.spamProbability < 0.75 && email) {
    if (input.submissionType !== "sbap_plan") {
      const clientTemplate = brandedTemplate({
        firstName: intelligence.firstName,
        heading: "Thank you for reaching out.",
        body: input.submissionType === "booking_request"
          ? "We received your booking request. SriiiConsulting will review it and follow up with the appropriate next steps. This message does not confirm an appointment."
          : "We received your submission and a member of the SriiiConsulting team will respond within one business day.",
        ctaLabel: "Visit SriiiConsulting",
        ctaUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://sriiiconsulting.org",
      });
      await sendTransactionalEmail({
        to: email,
        subject: input.submissionType === "booking_request" ? "We received your booking request" : "Thank you for contacting SriiiConsulting",
        template: clientTemplate,
        idempotencyKey: `client-${leadId}-${input.submissionType}`,
        type: `client_${input.submissionType}`,
        contactEmail: email,
      });
    }

    const teamAddress = process.env.LEADS_ADMIN_EMAIL || process.env.CRM_SUPPORT_EMAIL;
    if (teamAddress) {
      const teamTemplate = brandedTemplate({
        heading: "New website submission",
        body:
          `Name: ${input.name || "Not provided"}\nEmail: ${email}\nType: ${intelligence.intent}\nBusiness stage: ${intelligence.businessStage}\nMain challenge: ${intelligence.mainChallenge}\nPriority: ${intelligence.leadPriority}\nUrgency: ${intelligence.urgency}\nAI source: ${intelligence.source}\nSuggested next action: ${intelligence.recommendedNextAction}\n\nOriginal message:\n${input.message || "Not provided"}\n\nCRM: ${process.env.NEXT_PUBLIC_SITE_URL || "https://sriiiconsulting.org"}/crm`,
      });
      await sendTransactionalEmail({
        to: teamAddress,
        subject: `[${intelligence.leadPriority.toUpperCase()}] ${intelligence.intent} from ${input.name || "website visitor"}`,
        template: teamTemplate,
        idempotencyKey: `team-${leadId}-${input.submissionType}`,
        type: `team_${input.submissionType}`,
        contactEmail: undefined,
      });
    }
  }

  if (supabase && automationRunId) {
    await supabase.from("automation_runs").update({
      status: intelligence.spamProbability >= 0.75 ? "pending_approval" : "succeeded",
      result: {
        leadId,
        intent: intelligence.intent,
        leadPriority: intelligence.leadPriority,
        aiSource: intelligence.source,
        spamProbability: intelligence.spamProbability,
      },
      completed_at: new Date().toISOString(),
    }).eq("id", automationRunId);
  }

  return { leadId, intelligence } satisfies { leadId: string; intelligence: LeadIntelligence };
}
