export interface RefuelGuide {
  gapMinutes: number;
  windowType: 'quick-turnaround' | 'moderate-break' | 'extended-rest';
  carbsGrams: number;
  guidance: string;
}

export function getBetweenMatchRefuel(gapMinutes: number): RefuelGuide {
  const gap = Math.max(5, Math.round(gapMinutes));
  if (gap < 35) {
    return {
      gapMinutes: gap,
      windowType: 'quick-turnaround',
      carbsGrams: 30,
      guidance: 'Sip electrolyte drink, eat a banana/gel, towel off, and stay lightly warm.',
    };
  }
  if (gap < 90) {
    return {
      gapMinutes: gap,
      windowType: 'moderate-break',
      carbsGrams: 55,
      guidance: 'Simple carbs + small protein snack, rehydrate 500 mL, brief re-warmup 10 min before.',
    };
  }
  return {
    gapMinutes: gap,
    windowType: 'extended-rest',
    carbsGrams: 85,
    guidance: 'Proper light meal, elevate legs 15 min, then complete a full 10-min dynamic warm-up.',
  };
}
