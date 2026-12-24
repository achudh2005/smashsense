export interface ReturnOutcome {
  returned: boolean;
  aggressive: boolean;
  wonPoint: boolean;
}

export function calculateReturnEfficiency(returns: ReturnOutcome[]): {
  returnRatePercent: number;
  aggressiveSharePercent: number;
  returnWinRatePercent: number;
} {
  if (returns.length === 0) {
    return { returnRatePercent: 0, aggressiveSharePercent: 0, returnWinRatePercent: 0 };
  }
  const pct = (n: number, d: number) => Math.round((n / d) * 1000) / 10;
  return {
    returnRatePercent: pct(returns.filter((r) => r.returned).length, returns.length),
    aggressiveSharePercent: pct(returns.filter((r) => r.aggressive).length, returns.length),
    returnWinRatePercent: pct(returns.filter((r) => r.wonPoint).length, returns.length),
  };
}
