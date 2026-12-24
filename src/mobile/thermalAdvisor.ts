export function shouldStepDownResolution(
  recentFrameTimesMs: number[],
  budgetMs = 40,
  slowRatioThreshold = 0.6
): boolean {
  if (recentFrameTimesMs.length === 0) return false;
  const slowCount = recentFrameTimesMs.filter((t) => t > budgetMs).length;
  return slowCount / recentFrameTimesMs.length >= slowRatioThreshold;
}
