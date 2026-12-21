export interface FuelingPlan {
  carbsGrams: number;
  fluidMl: number;
  timingNote: string;
}

export function planPreMatchFueling(weightKg: number, hoursUntilMatch: number): FuelingPlan {
  const mass = Math.max(35, weightKg);
  const hrs = Math.max(0.25, hoursUntilMatch);

  if (hrs >= 3) {
    return {
      carbsGrams: Math.round(mass * 2.5),
      fluidMl: 600,
      timingNote: 'Full balanced meal (rice/pasta/oats + lean protein); low fiber and low fat.',
    };
  }
  if (hrs >= 1.25) {
    return {
      carbsGrams: Math.round(mass * 1.2),
      fluidMl: 450,
      timingNote: 'Light easy-to-digest snack (banana, toast with honey, or yogurt).',
    };
  }
  return {
    carbsGrams: Math.round(mass * 0.5),
    fluidMl: 250,
    timingNote: 'Fast-acting carbs only (sports drink, dates, or energy gel).',
  };
}
