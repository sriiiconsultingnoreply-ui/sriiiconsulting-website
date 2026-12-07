export const READINESS_QUESTION_COUNT = 11;

export type ReadinessCategory = {
  title: string;
  className: string;
  text: string;
};

export function getReadinessCategory(score: number): ReadinessCategory {
  if (score <= 54) {
    return {
      title: "Curious Starter",
      className: "curious",
      text: "You have useful ideas and a starting point. Build clarity by learning, testing one simple idea, and choosing a small first step.",
    };
  }
  if (score <= 93) {
    return {
      title: "Motivated Mover",
      className: "mover",
      text: "You have momentum and enough structure to keep moving. Turn your ideas into a focused plan, repeatable actions, and measurable progress.",
    };
  }
  return {
    title: "Smart Hustler",
    className: "hustler",
    text: "You have a strong foundation. Focus on sustainable systems, clear offers, strong customer relationships, and support that protects your capacity.",
  };
}

export function validateReadinessAnswers(value: unknown):
  | { answers: Record<string, number>; score: number }
  | { error: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { error: "Please complete all readiness questions." };
  }

  const input = value as Record<string, unknown>;
  const answers: Record<string, number> = {};
  let score = 0;

  for (let index = 1; index <= READINESS_QUESTION_COUNT; index++) {
    const key = `q${index}`;
    const answer = input[key];
    if (typeof answer !== "number" || !Number.isInteger(answer) || answer < 1 || answer > 10) {
      return { error: "Each readiness answer must be a whole number from 1 to 10." };
    }
    answers[key] = answer;
    score += answer;
  }

  if (Object.keys(input).length !== READINESS_QUESTION_COUNT) {
    return { error: "Please submit exactly 11 readiness answers." };
  }

  return { answers, score };
}
