export interface CeilingCheckResult {
  heightMeters: number;
  tier: 'too-low' | 'casual' | 'club' | 'international';
  allowsHighLobs: boolean;
}

export function checkCeilingHeight(heightMeters: number): CeilingCheckResult {
  const h = Math.max(0, Math.round(heightMeters * 100) / 100);
  if (h < 6.0) return { heightMeters: h, tier: 'too-low', allowsHighLobs: false };
  if (h < 7.5) return { heightMeters: h, tier: 'casual', allowsHighLobs: false };
  if (h < 9.0) return { heightMeters: h, tier: 'club', allowsHighLobs: true };
  return { heightMeters: h, tier: 'international', allowsHighLobs: true };
}
