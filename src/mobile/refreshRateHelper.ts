export type RefreshRateHz = 60 | 90 | 120 | 144;

export function getFrameBudgetMs(hz: RefreshRateHz): number {
  return Math.round((1000 / hz) * 100) / 100;
}

export function isWithinFrameBudget(frameTimeMs: number, hz: RefreshRateHz): boolean {
  return frameTimeMs <= getFrameBudgetMs(hz);
}
