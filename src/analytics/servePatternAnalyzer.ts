export type ServeType = 'short' | 'flick' | 'drive' | 'high';
export type ServiceBox = 'even-right' | 'odd-left';

export interface ServeEventRecord {
  type: ServeType;
  box: ServiceBox;
  pointWon: boolean;
  isFault?: boolean;
}

export interface ServeTypeStats {
  type: ServeType;
  count: number;
  winRatePercent: number;
  faultRatePercent: number;
}

export interface ServePatternReport {
  totalServes: number;
  overallWinRatePercent: number;
  totalFaults: number;
  byType: ServeTypeStats[];
  evenBoxWinRatePercent: number;
  oddBoxWinRatePercent: number;
  mostEffectiveServe: ServeType | null;
}

export function analyzeServePatterns(serves: ServeEventRecord[]): ServePatternReport {
  const total = serves.length;
  if (total === 0) {
    return {
      totalServes: 0,
      overallWinRatePercent: 0,
      totalFaults: 0,
      byType: [],
      evenBoxWinRatePercent: 0,
      oddBoxWinRatePercent: 0,
      mostEffectiveServe: null,
    };
  }

  const pct = (num: number, den: number) => (den === 0 ? 0 : Math.round((num / den) * 1000) / 10);
  const types: ServeType[] = ['short', 'flick', 'drive', 'high'];

  const byType: ServeTypeStats[] = types
    .map((type) => {
      const subset = serves.filter((s) => s.type === type);
      return {
        type,
        count: subset.length,
        winRatePercent: pct(subset.filter((s) => s.pointWon).length, subset.length),
        faultRatePercent: pct(subset.filter((s) => s.isFault).length, subset.length),
      };
    })
    .filter((t) => t.count > 0);

  const even = serves.filter((s) => s.box === 'even-right');
  const odd = serves.filter((s) => s.box === 'odd-left');

  const best = [...byType].sort((a, b) => b.winRatePercent - a.winRatePercent)[0] ?? null;

  return {
    totalServes: total,
    overallWinRatePercent: pct(serves.filter((s) => s.pointWon).length, total),
    totalFaults: serves.filter((s) => s.isFault).length,
    byType,
    evenBoxWinRatePercent: pct(even.filter((s) => s.pointWon).length, even.length),
    oddBoxWinRatePercent: pct(odd.filter((s) => s.pointWon).length, odd.length),
    mostEffectiveServe: best?.type ?? null,
  };
}
