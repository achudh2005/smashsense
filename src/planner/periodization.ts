export interface TrainingPhaseBlock {
  phase: 'base' | 'build' | 'peak' | 'taper';
  weeks: number;
}

export function buildPeriodizationPlan(totalWeeks: number): TrainingPhaseBlock[] {
  const w = Math.max(4, Math.min(24, Math.round(totalWeeks)));
  const taper = 1;
  const peak = w >= 8 ? 2 : 1;
  const remaining = w - taper - peak;
  const base = Math.ceil(remaining * 0.55);
  const build = remaining - base;

  return [
    { phase: 'base', weeks: base },
    { phase: 'build', weeks: build },
    { phase: 'peak', weeks: peak },
    { phase: 'taper', weeks: taper },
  ];
}
