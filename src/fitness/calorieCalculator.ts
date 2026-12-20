export type BadmintonIntensity = 'casual' | 'club' | 'competitive' | 'singles-intense';

export interface CalorieInput {
  weightKg: number;
  durationMinutes: number;
  intensity: BadmintonIntensity;
  activeRallyRatio?: number; // 0.25 to 0.75
}

export interface CalorieResult {
  totalKcal: number;
  kcalPerHour: number;
  effectiveMet: number;
  activeMinutes: number;
}

const MET_BY_INTENSITY: Record<BadmintonIntensity, number> = {
  casual: 4.5,
  club: 6.0,
  competitive: 7.5,
  'singles-intense': 9.0,
};

export function calculateBadmintonCalories(input: CalorieInput): CalorieResult {
  const weight = Math.max(30, input.weightKg);
  const minutes = Math.max(0, input.durationMinutes);
  const baseMet = MET_BY_INTENSITY[input.intensity];
  const ratio = Math.min(0.85, Math.max(0.2, input.activeRallyRatio ?? 0.5));

  // Blend resting/walking MET (2.0) during breaks with playing MET during rallies
  const effectiveMet = Math.round((baseMet * ratio + 2.0 * (1 - ratio)) * 1.15 * 100) / 100;
  const hours = minutes / 60;
  const totalKcal = Math.round(effectiveMet * weight * hours);
  const kcalPerHour = hours > 0 ? Math.round(totalKcal / hours) : Math.round(effectiveMet * weight);

  return {
    totalKcal,
    kcalPerHour,
    effectiveMet,
    activeMinutes: Math.round(minutes * ratio),
  };
}
