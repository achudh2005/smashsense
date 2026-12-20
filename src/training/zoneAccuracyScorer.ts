export interface LandingPoint {
  xMeters: number;
  yMeters: number;
}

export interface TargetAccuracyReport {
  shotsCount: number;
  avgErrorMeters: number;
  bullseyes: number; // within 0.30m
  innerHits: number; // within 0.65m
  misses: number;
  accuracyScore: number; // 0-100
}

export function scoreTargetZoneAccuracy(
  target: LandingPoint,
  shots: LandingPoint[]
): TargetAccuracyReport {
  if (shots.length === 0) {
    return { shotsCount: 0, avgErrorMeters: 0, bullseyes: 0, innerHits: 0, misses: 0, accuracyScore: 0 };
  }

  let errorSum = 0;
  let bullseyes = 0;
  let innerHits = 0;
  let misses = 0;
  let scoreSum = 0;

  for (const s of shots) {
    const dist = Math.hypot(s.xMeters - target.xMeters, s.yMeters - target.yMeters);
    errorSum += dist;
    if (dist <= 0.3) {
      bullseyes += 1;
      scoreSum += 100;
    } else if (dist <= 0.65) {
      innerHits += 1;
      scoreSum += 70;
    } else if (dist <= 1.0) {
      scoreSum += 35;
    } else {
      misses += 1;
    }
  }

  return {
    shotsCount: shots.length,
    avgErrorMeters: Math.round((errorSum / shots.length) * 100) / 100,
    bullseyes,
    innerHits,
    misses,
    accuracyScore: Math.round(scoreSum / shots.length),
  };
}
