export interface ThirdShotRecord {
  serveType: 'short' | 'flick' | 'drive';
  pointWonOnThirdShot: boolean;
  pointWonOverall: boolean;
}

export interface ThirdShotReport {
  totalSequences: number;
  thirdShotKillRatePercent: number;
  overallConversionPercent: number;
  bestServeSetup: 'short' | 'flick' | 'drive' | null;
}

export function analyzeThirdShotAttack(records: ThirdShotRecord[]): ThirdShotReport {
  if (records.length === 0) {
    return { totalSequences: 0, thirdShotKillRatePercent: 0, overallConversionPercent: 0, bestServeSetup: null };
  }

  const pct = (n: number, d: number) => (d === 0 ? 0 : Math.round((n / d) * 1000) / 10);
  const kills = records.filter((r) => r.pointWonOnThirdShot).length;
  const wins = records.filter((r) => r.pointWonOverall).length;

  const serves: Array<'short' | 'flick' | 'drive'> = ['short', 'flick', 'drive'];
  let bestServe: 'short' | 'flick' | 'drive' | null = null;
  let bestRate = -1;
  for (const s of serves) {
    const sub = records.filter((r) => r.serveType === s);
    if (sub.length === 0) continue;
    const rate = sub.filter((r) => r.pointWonOverall).length / sub.length;
    if (rate > bestRate) {
      bestRate = rate;
      bestServe = s;
    }
  }

  return {
    totalSequences: records.length,
    thirdShotKillRatePercent: pct(kills, records.length),
    overallConversionPercent: pct(wins, records.length),
    bestServeSetup: bestServe,
  };
}
