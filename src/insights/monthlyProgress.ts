export interface MonthSnapshot {
  matches: number;
  winRatePercent: number;
  avgUnforcedErrors: number;
}

export function compareMonthlyProgress(prev: MonthSnapshot, curr: MonthSnapshot): {
  winRateDelta: number;
  errorDelta: number;
  matchCountDelta: number;
  improving: boolean;
} {
  const round1 = (n: number) => Math.round(n * 10) / 10;
  const winRateDelta = round1(curr.winRatePercent - prev.winRatePercent);
  const errorDelta = round1(curr.avgUnforcedErrors - prev.avgUnforcedErrors);
  const matchCountDelta = curr.matches - prev.matches;
  return {
    winRateDelta,
    errorDelta,
    matchCountDelta,
    improving: winRateDelta > 0 || errorDelta < 0,
  };
}
