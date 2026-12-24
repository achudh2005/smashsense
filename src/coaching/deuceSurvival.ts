/**
 * Computes exact probability of winning from a 20-20 BWF deuce (win by 2, capped at 30)
 * given constant per-point win probability p.
 */
export function calculateDeuceWinProbability(pointWinProb: number): number {
  const p = Math.max(0, Math.min(1, pointWinProb));
  const q = 1 - p;
  if (p === 0) return 0;
  if (p === 1) return 1;

  // DP from 29-29 down to 20-20
  let tieProb = p; // At 29-29, next point wins (golden point)
  for (let score = 28; score >= 20; score--) {
    tieProb = p * p + 2 * p * q * tieProb;
  }
  return Math.round(tieProb * 10000) / 10000;
}
