export function splitPrizePool(totalPool: number): {
  champion: number;
  runnerUp: number;
  semiFinalistEach: number;
} {
  const pool = Math.max(0, totalPool);
  const champion = Math.round(pool * 0.5 * 100) / 100;
  const runnerUp = Math.round(pool * 0.25 * 100) / 100;
  const semiFinalistEach = Math.round(((pool - champion - runnerUp) / 2) * 100) / 100;
  return { champion, runnerUp, semiFinalistEach };
}
