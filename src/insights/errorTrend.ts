export function computeErrorTrendSlope(errorsPerMatch: number[]): {
  slope: number;
  trend: 'improving' | 'stable' | 'worsening';
} {
  const n = errorsPerMatch.length;
  if (n < 2) return { slope: 0, trend: 'stable' };

  const meanX = (n - 1) / 2;
  const meanY = errorsPerMatch.reduce((s, v) => s + v, 0) / n;
  let num = 0;
  let den = 0;

  for (let i = 0; i < n; i++) {
    num += (i - meanX) * (errorsPerMatch[i] - meanY);
    den += (i - meanX) * (i - meanX);
  }

  const slope = den === 0 ? 0 : Math.round((num / den) * 100) / 100;
  const trend = slope <= -0.25 ? 'improving' : slope >= 0.25 ? 'worsening' : 'stable';
  return { slope, trend };
}
