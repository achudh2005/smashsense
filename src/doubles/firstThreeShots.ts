export function analyzeFirstThreeShots(rallies: Array<{ shots: number; won: boolean }>): {
  shortCount: number;
  shortWinRatePercent: number;
  shortSharePercent: number;
} {
  if (rallies.length === 0) {
    return { shortCount: 0, shortWinRatePercent: 0, shortSharePercent: 0 };
  }
  const short = rallies.filter((r) => r.shots <= 3);
  const pct = (n: number, d: number) => (d === 0 ? 0 : Math.round((n / d) * 1000) / 10);
  return {
    shortCount: short.length,
    shortWinRatePercent: pct(short.filter((r) => r.won).length, short.length),
    shortSharePercent: pct(short.length, rallies.length),
  };
}
