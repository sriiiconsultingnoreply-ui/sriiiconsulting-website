export type ShortyPlan = {
  businessName: string;
  mission: string;
  idealClient: string;
  lifestyle: string;
  personalIncome: string;
  annualRevenue: string;
  incomeStreams: string;
  businessType: "Side Hustle" | "Full-Time Business";
  goals: string;
  smarterGoal: string;
};

const shortyPlanFields = [
  ["businessName", "Business name", 160],
  ["mission", "Mission", 2000],
  ["idealClient", "Ideal client", 2000],
  ["lifestyle", "Lifestyle goals", 2000],
  ["personalIncome", "Personal income goal", 160],
  ["annualRevenue", "Annual revenue goal", 160],
  ["incomeStreams", "Income streams", 2000],
  ["goals", "Top goals", 2000],
  ["smarterGoal", "SMARTER goal", 2000],
] as const;

export function validateShortyPlan(value: unknown): { plan: ShortyPlan } | { error: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { error: "Please complete each section of your plan." };
  }
  const input = value as Record<string, unknown>;
  const normalized: Record<string, string> = {};

  for (const [field, label, maxLength] of shortyPlanFields) {
    const answer = input[field];
    if (typeof answer !== "string" || !answer.trim()) {
      return { error: `${label} is required.` };
    }
    if (answer.trim().length > maxLength) {
      return { error: `${label} must be ${maxLength} characters or fewer.` };
    }
    normalized[field] = answer.trim();
  }

  if (input.businessType !== "Side Hustle" && input.businessType !== "Full-Time Business") {
    return { error: "Choose a valid business type." };
  }

  return {
    plan: {
      businessName: normalized.businessName,
      mission: normalized.mission,
      idealClient: normalized.idealClient,
      lifestyle: normalized.lifestyle,
      personalIncome: normalized.personalIncome,
      annualRevenue: normalized.annualRevenue,
      incomeStreams: normalized.incomeStreams,
      businessType: input.businessType,
      goals: normalized.goals,
      smarterGoal: normalized.smarterGoal,
    },
  };
}

export function formatShortyPlan(plan: ShortyPlan): string {
  return [
    `Business name: ${plan.businessName}`,
    `Mission: ${plan.mission}`,
    `Ideal client: ${plan.idealClient}`,
    `Lifestyle goals: ${plan.lifestyle}`,
    `Personal income goal: ${plan.personalIncome}`,
    `Annual revenue goal: ${plan.annualRevenue}`,
    `Income streams: ${plan.incomeStreams}`,
    `Business type: ${plan.businessType}`,
    `Top goals: ${plan.goals}`,
    `SMARTER goal: ${plan.smarterGoal}`,
  ].join("\n\n");
}
