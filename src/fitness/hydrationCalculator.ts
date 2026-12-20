export interface HydrationInput {
  weightKg: number;
  durationMinutes: number;
  ambientTempC: number;
  sweatRateLevel?: 'low' | 'moderate' | 'heavy';
}

export interface HydrationPlan {
  estimatedSweatLossMl: number;
  totalFluidTargetMl: number;
  sipEvery15MinMl: number;
  electrolytePacketsNeeded: number;
  postMatchRehydrationMl: number;
}

const SWEAT_RATE_ML_PER_HR: Record<'low' | 'moderate' | 'heavy', number> = {
  low: 550,
  moderate: 900,
  heavy: 1350,
};

export function estimateHydrationPlan(input: HydrationInput): HydrationPlan {
  const hours = Math.max(0, input.durationMinutes) / 60;
  const baseRate = SWEAT_RATE_ML_PER_HR[input.sweatRateLevel ?? 'moderate'];
  const tempMultiplier = input.ambientTempC >= 30 ? 1.3 : input.ambientTempC >= 24 ? 1.12 : 0.92;
  const weightMultiplier = Math.max(0.75, Math.min(1.35, input.weightKg / 70));

  const estimatedSweatLossMl = Math.round(baseRate * hours * tempMultiplier * weightMultiplier);
  const totalFluidTargetMl = Math.round(estimatedSweatLossMl * 0.85);
  const sipIntervals = Math.max(1, Math.round(input.durationMinutes / 15));
  const sipEvery15MinMl = Math.round(totalFluidTargetMl / sipIntervals / 10) * 10;
  const electrolytePacketsNeeded = estimatedSweatLossMl >= 1600 ? 2 : estimatedSweatLossMl >= 700 ? 1 : 0;
  const postMatchRehydrationMl = Math.round((estimatedSweatLossMl - totalFluidTargetMl) * 1.25);

  return {
    estimatedSweatLossMl,
    totalFluidTargetMl,
    sipEvery15MinMl,
    electrolytePacketsNeeded,
    postMatchRehydrationMl: Math.max(0, postMatchRehydrationMl),
  };
}
