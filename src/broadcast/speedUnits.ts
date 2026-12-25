export type SpeedTier = 'club' | 'competitive' | 'national' | 'pro' | 'world-class';

export function convertShuttleSpeed(kmh: number): {
  kmh: number;
  mph: number;
  mps: number;
  tier: SpeedTier;
} {
  const val = Math.max(0, kmh);
  const mph = Math.round(val * 0.621371 * 10) / 10;
  const mps = Math.round((val / 3.6) * 10) / 10;

  let tier: SpeedTier;
  if (val >= 380) tier = 'world-class';
  else if (val >= 310) tier = 'pro';
  else if (val >= 250) tier = 'national';
  else if (val >= 180) tier = 'competitive';
  else tier = 'club';

  return { kmh: Math.round(val * 10) / 10, mph, mps, tier };
}
