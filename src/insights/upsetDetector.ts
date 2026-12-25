export function detectStatisticalUpset(
  winnerElo: number,
  loserElo: number,
  minGap = 100
): { isUpset: boolean; eloGap: number } {
  const eloGap = Math.round(loserElo - winnerElo);
  return {
    isUpset: eloGap >= minGap,
    eloGap: Math.max(0, eloGap),
  };
}
