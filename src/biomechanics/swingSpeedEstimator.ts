export interface SwingSpeedInput {
  angularVelocityDegPerSec: number;
  leverArmMeters?: number; // shoulder-to-sweetspot ~ 0.90m
}

export interface SwingSpeedResult {
  racketHeadSpeedMps: number;
  racketHeadSpeedKmh: number;
  estimatedShuttleExitKmh: number;
}

export function estimateSwingSpeed(input: SwingSpeedInput): SwingSpeedResult {
  const omegaRad = (Math.max(0, input.angularVelocityDegPerSec) * Math.PI) / 180;
  const lever = Math.max(0.4, input.leverArmMeters ?? 0.9);
  const vMps = omegaRad * lever;
  const vKmh = vMps * 3.6;

  // Approximate smash exit multiplier from racket-head speed
  const estimatedShuttleExitKmh = Math.round(vKmh * 1.48);

  return {
    racketHeadSpeedMps: Math.round(vMps * 10) / 10,
    racketHeadSpeedKmh: Math.round(vKmh),
    estimatedShuttleExitKmh,
  };
}
