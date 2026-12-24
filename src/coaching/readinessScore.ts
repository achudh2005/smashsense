export interface ReadinessInput {
  sleepHours: number; // 0-12
  sorenessScore: number; // 1 (fresh) to 10 (very sore)
  hydrationLevel: number; // 1-10
  mentalFocus: number; // 1-10
}

export function calculateMatchReadiness(input: ReadinessInput): {
  score: number;
  tier: 'peak' | 'ready' | 'caution' | 'rest';
} {
  const sleepPts = Math.min(30, (Math.max(0, input.sleepHours) / 8) * 30);
  const sorenessPts = ((11 - Math.min(10, Math.max(1, input.sorenessScore))) / 10) * 25;
  const hydroPts = (Math.min(10, Math.max(1, input.hydrationLevel)) / 10) * 20;
  const focusPts = (Math.min(10, Math.max(1, input.mentalFocus)) / 10) * 25;

  const score = Math.round(Math.min(100, sleepPts + sorenessPts + hydroPts + focusPts));
  const tier = score >= 82 ? 'peak' : score >= 65 ? 'ready' : score >= 45 ? 'caution' : 'rest';
  return { score, tier };
}
