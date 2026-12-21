export interface Point2D {
  x: number;
  y: number;
}

export interface LungeSafetyResult {
  kneeFlexionDeg: number;
  safeRange: boolean;
  risk: 'low' | 'moderate' | 'high';
  note: string;
}

/**
 * Calculates internal knee angle from hip, knee, and ankle 2D coordinates.
 */
export function assessLungeKneeSafety(
  hip: Point2D,
  knee: Point2D,
  ankle: Point2D
): LungeSafetyResult {
  const v1x = hip.x - knee.x;
  const v1y = hip.y - knee.y;
  const v2x = ankle.x - knee.x;
  const v2y = ankle.y - knee.y;
  const mag1 = Math.hypot(v1x, v1y);
  const mag2 = Math.hypot(v2x, v2y);

  if (mag1 === 0 || mag2 === 0) {
    return { kneeFlexionDeg: 180, safeRange: true, risk: 'low', note: 'Insufficient landmark separation.' };
  }

  const cosTheta = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (mag1 * mag2)));
  const kneeFlexionDeg = Math.round((Math.acos(cosTheta) * 180) / Math.PI);

  if (kneeFlexionDeg >= 85 && kneeFlexionDeg <= 125) {
    return { kneeFlexionDeg, safeRange: true, risk: 'low', note: 'Strong athletic lunge angle with safe joint load.' };
  }
  if (kneeFlexionDeg >= 70 && kneeFlexionDeg < 85) {
    return { kneeFlexionDeg, safeRange: false, risk: 'moderate', note: 'Deep knee bend increases patellar tendon stress.' };
  }
  if (kneeFlexionDeg < 70) {
    return { kneeFlexionDeg, safeRange: false, risk: 'high', note: 'Acute knee angle (<70°) risks joint strain; widen lunge stride.' };
  }
  return { kneeFlexionDeg, safeRange: true, risk: 'low', note: 'Shallow lunge; safe for knee.' };
}
