export interface RallyShotSequence {
  shots: string[];
  won: boolean;
}

export interface ShotComboStat {
  combo: string;
  count: number;
  wins: number;
  winRatePercent: number;
}

export function detectWinningCombos(
  rallies: RallyShotSequence[],
  comboLength: 2 | 3 = 2,
  minOccurrences = 2
): ShotComboStat[] {
  const stats = new Map<string, { count: number; wins: number }>();

  for (const rally of rallies) {
    if (rally.shots.length < comboLength) continue;
    const seenInRally = new Set<string>();
    for (let i = 0; i <= rally.shots.length - comboLength; i++) {
      const key = rally.shots.slice(i, i + comboLength).join(' → ');
      if (seenInRally.has(key)) continue;
      seenInRally.add(key);

      const entry = stats.get(key) ?? { count: 0, wins: 0 };
      entry.count += 1;
      if (rally.won) entry.wins += 1;
      stats.set(key, entry);
    }
  }

  return Array.from(stats.entries())
    .filter(([, v]) => v.count >= minOccurrences)
    .map(([combo, v]) => ({
      combo,
      count: v.count,
      wins: v.wins,
      winRatePercent: Math.round((v.wins / v.count) * 1000) / 10,
    }))
    .sort((a, b) => b.winRatePercent - a.winRatePercent || b.count - a.count);
}
