export function evaluatePartnerCoverageGap(
  p1x: number,
  p1y: number,
  p2x: number,
  p2y: number
): { distanceMeters: number; status: 'crowded' | 'optimal' | 'exposed' } {
  const distanceMeters = Math.round(Math.hypot(p2x - p1x, p2y - p1y) * 100) / 100;
  const status = distanceMeters < 1.6 ? 'crowded' : distanceMeters <= 3.8 ? 'optimal' : 'exposed';
  return { distanceMeters, status };
}
