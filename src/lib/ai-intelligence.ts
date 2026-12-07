export type LeadIntelligence = {
  firstName: string;
  lastName: string;
  intent: string;
  businessStage: string;
  industry: string;
  mainChallenge: string;
  coachingInterest: string;
  urgency: "low" | "medium" | "high";
  leadPriority: "low" | "medium" | "high";
  spamProbability: number;
  relevantResource: string;
  recommendedNextAction: string;
  personalisationContext: string;
  factualContext: string;
  source: "groq" | "fallback";
};

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function fallbackIntelligence(input: {
  name?: string;
  email?: string;
  interest?: string;
  message?: string;
  stage?: string;
  submissionType?: string;
}) {
  const nameParts = clean(input.name, 160).split(/\s+/).filter(Boolean);
  const firstName = nameParts[0] || "";
  const lastName = nameParts.slice(1).join(" ");
  const text = `${input.interest || ""} ${input.message || ""}`.toLowerCase();
  let intent = "Other";
  if (input.submissionType === "booking_request") intent = "Booking request";
  else if (input.submissionType === "newsletter") intent = "Newsletter";
  else if (input.submissionType === "assessment") intent = "Assessment";
  else if (input.submissionType === "sbap_plan") intent = "Shorty Business Action Plan";
  else if (/accelerator|cohort/.test(text)) intent = "Accelerator application";
  else if (/partner/.test(text)) intent = "Partnership";
  else if (/group|workshop|training/.test(text)) intent = "Group training";
  else if (/coaching|consult|business|strategy|scale/.test(text)) intent = "Coaching enquiry";

  const spamProbability = /https?:\/\/|buy now|casino|crypto|prize/i.test(text) ? 0.75 : 0.08;
  return {
    firstName,
    lastName,
    intent,
    businessStage: clean(input.stage, 80) || "Not provided",
    industry: "Not provided",
    mainChallenge: clean(input.message, 300) || "Not provided",
    coachingInterest: clean(input.interest, 120) || "General coaching",
    urgency: intent === "Booking request" ? "high" : "medium",
    leadPriority: spamProbability > 0.6 ? "low" : intent === "Booking request" ? "high" : "medium",
    spamProbability,
    relevantResource:
      intent === "Accelerator application"
        ? "SriiiConsulting Shorty Business Action Plan"
        : "SriiiConsulting Smart Hustler Toolkit",
    recommendedNextAction: intent === "Booking request"
      ? "Review the booking request and prepare personalized scheduling next steps."
      : intent === "Shorty Business Action Plan"
        ? "Review the completed Shorty Business Action Plan and follow up on the visitor's requested next steps."
      : "Review the enquiry and prepare an appropriate response.",
    personalisationContext: firstName ? `Address ${firstName} personally and reference their stated enquiry.` : "Use a warm, general greeting.",
    factualContext: clean(input.message, 300) || "No additional submitted context.",
    source: "fallback",
  } satisfies LeadIntelligence;
}

export async function analyseLead(input: {
  name?: string;
  email?: string;
  interest?: string;
  message?: string;
  stage?: string;
  submissionType?: string;
}): Promise<LeadIntelligence> {
  const fallback = fallbackIntelligence(input);
  const apiKey = process.env.GROQ_API_KEY;
  const model = process.env.GROQ_MODEL;
  if (!apiKey || !model) return fallback;

  const submittedFacts = [
    `Name: ${clean(input.name, 160) || "Not provided"}`,
    `Submission type: ${clean(input.submissionType, 80) || "Other"}`,
    `Interest: ${clean(input.interest, 120) || "Not provided"}`,
    `Business stage: ${clean(input.stage, 80) || "Not provided"}`,
    `Message: ${clean(input.message, 3000) || "Not provided"}`,
  ].join("\n");

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "Return valid JSON only. Extract or classify only the supplied prospect facts. Do not invent names, services, prices, guarantees or contact information. Distinguish facts from recommendations. Use short strings.",
          },
          {
            role: "user",
            content:
              `${submittedFacts}\n\nReturn keys: firstName,lastName,intent,businessStage,industry,mainChallenge,coachingInterest,urgency,leadPriority,spamProbability,relevantResource,recommendedNextAction,personalisationContext,factualContext. ` +
              "urgency and leadPriority must be low, medium or high. spamProbability must be 0 to 1.",
          },
        ],
      }),
    });
    if (!response.ok) return fallback;
    const json = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
    const raw = json.choices?.[0]?.message?.content;
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<LeadIntelligence>;
    const spamProbability = Number(parsed.spamProbability);
    return {
      firstName: clean(parsed.firstName || fallback.firstName, 80),
      lastName: clean(parsed.lastName || fallback.lastName, 80),
      intent: clean(parsed.intent || fallback.intent, 120),
      businessStage: clean(parsed.businessStage || fallback.businessStage, 80),
      industry: clean(parsed.industry || fallback.industry, 120),
      mainChallenge: clean(parsed.mainChallenge || fallback.mainChallenge, 300),
      coachingInterest: clean(parsed.coachingInterest || fallback.coachingInterest, 120),
      urgency: parsed.urgency === "high" || parsed.urgency === "medium" ? parsed.urgency : "low",
      leadPriority: parsed.leadPriority === "high" || parsed.leadPriority === "medium" ? parsed.leadPriority : "low",
      spamProbability: Number.isFinite(spamProbability) ? Math.max(0, Math.min(1, spamProbability)) : fallback.spamProbability,
      relevantResource: clean(parsed.relevantResource || fallback.relevantResource, 160),
      recommendedNextAction: clean(parsed.recommendedNextAction || fallback.recommendedNextAction, 300),
      personalisationContext: clean(parsed.personalisationContext || fallback.personalisationContext, 300),
      factualContext: clean(parsed.factualContext || fallback.factualContext, 500),
      source: "groq",
    };
  } catch {
    return fallback;
  }
}
