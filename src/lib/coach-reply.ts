const fallbackSuggestions: Record<string, string> = {
  businessName: "Choose a name that is easy to say, remember, and connected to what you offer.",
  contactName: "Use the name you want clients to use when they communicate with you.",
  mission: "Explain who you serve, what you help them do, and why that matters.",
  idealClient: "Describe one specific customer, including what they need and what matters to them.",
  lifestyle: "Describe the time, flexibility, and income you want this business to support.",
  personalIncome: "Set a monthly take-home target and clarify whether it is before or after taxes.",
  annualRevenue: "Choose a yearly sales target that fits your offer prices and business capacity.",
  incomeStreams: "List the products or services customers can buy and how each one earns revenue.",
  businessType: "Choose the option that best describes how much time you plan to commit right now.",
  goals: "Choose three measurable outcomes you can make progress on within the next 30 to 90 days.",
  smarterGoal: "Make the goal specific and measurable, set a deadline, and name the next action you will take.",
  general: "Share your goal and the main obstacle, and I can help you identify a practical next step.",
};

export function coachFallbackForField(field: string): string {
  return fallbackSuggestions[field] || fallbackSuggestions.general;
}

export function formatCoachReply(text: string): string {
  const cleaned = text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*•]\s+/gm, "")
    .replace(/^\s*\d+[.)]\s+/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return "No suggestion right now.";
  return cleaned.split(/(?<=[.!?])\s+/).filter(Boolean).slice(0, 3).join(" ");
}
