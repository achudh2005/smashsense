export interface NetCheckResult {
  centerDiffCm: number;
  postDiffCm: number;
  compliant: boolean;
  adjustment: string;
}

/**
 * BWF standards: center height 1.524m, post height 1.55m (tolerance ±1.0cm).
 */
export function verifyNetHeight(centerMeters: number, postMeters: number): NetCheckResult {
  const centerDiffCm = Math.round((centerMeters - 1.524) * 1000) / 10;
  const postDiffCm = Math.round((postMeters - 1.55) * 1000) / 10;
  const compliant = Math.abs(centerDiffCm) <= 1.0 && Math.abs(postDiffCm) <= 1.0;

  let adjustment = 'Net height meets official BWF specification.';
  if (!compliant) {
    const parts: string[] = [];
    if (centerDiffCm < -1) parts.push(`tighten net cord (center ${Math.abs(centerDiffCm)} cm low)`);
    if (centerDiffCm > 1) parts.push(`lower net slightly (center ${centerDiffCm} cm high)`);
    if (Math.abs(postDiffCm) > 1) parts.push(`adjust post height by ${(-postDiffCm).toFixed(1)} cm`);
    adjustment = parts.join('; ');
  }

  return { centerDiffCm, postDiffCm, compliant, adjustment };
}
