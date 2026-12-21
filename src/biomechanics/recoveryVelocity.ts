export interface RecoveryVelocityResult {
  distanceMeters: number;
  elapsedSec: number;
  avgSpeedMps: number;
  avgSpeedKmh: number;
  rating: 'explosive' | 'fast' | 'average' | 'slow';
}

export function calculateRecoveryVelocity(
  fromX: number,
  fromY: number,
  baseX: number,
  baseY: number,
  elapsedSec: number
): RecoveryVelocityResult {
  const distanceMeters = Math.round(Math.hypot(baseX - fromX, baseY - fromY) * 100) / 100;
  const t = Math.max(0.05, elapsedSec);
  const avgSpeedMps = Math.round((distanceMeters / t) * 100) / 100;
  const avgSpeedKmh = Math.round(avgSpeedMps * 3.6 * 10) / 10;

  let rating: RecoveryVelocityResult['rating'];
  if (avgSpeedMps >= 3.8) rating = 'explosive';
  else if (avgSpeedMps >= 2.9) rating = 'fast';
  else if (avgSpeedMps >= 2.0) rating = 'average';
  else rating = 'slow';

  return { distanceMeters, elapsedSec: t, avgSpeedMps, avgSpeedKmh, rating };
}
