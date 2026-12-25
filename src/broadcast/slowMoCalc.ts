export function calculateSlowMoPlayback(
  clipDurationSec: number,
  sourceFps: number,
  speedMultiplier: number
): {
  outputDurationSec: number;
  effectiveFps: number;
  smoothness: 'ultra-smooth' | 'smooth' | 'choppy';
} {
  const speed = Math.max(0.1, Math.min(1, speedMultiplier));
  const outputDurationSec = Math.round((Math.max(0, clipDurationSec) / speed) * 100) / 100;
  const effectiveFps = Math.round(sourceFps * speed);
  const smoothness = effectiveFps >= 24 ? 'ultra-smooth' : effectiveFps >= 15 ? 'smooth' : 'choppy';
  return { outputDurationSec, effectiveFps, smoothness };
}
