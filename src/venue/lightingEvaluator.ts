export interface LightingEvaluation {
  lux: number;
  grade: 'insufficient' | 'recreational' | 'club' | 'national' | 'international';
  note: string;
}

export function evaluateCourtLighting(lux: number): LightingEvaluation {
  const val = Math.max(0, Math.round(lux));
  if (val < 300) return { lux: val, grade: 'insufficient', note: 'Too dim for fast shuttle tracking; raise illumination above 300 lux.' };
  if (val < 500) return { lux: val, grade: 'recreational', note: 'Acceptable for casual play; borderline for high-speed camera CV.' };
  if (val < 750) return { lux: val, grade: 'club', note: 'Good club-level illumination for training and matches.' };
  if (val < 1000) return { lux: val, grade: 'national', note: 'Meets national competition lighting standards.' };
  return { lux: val, grade: 'international', note: 'Broadcast-grade BWF international lighting level.' };
}
