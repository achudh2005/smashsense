export interface SeasonMatchEntry {
  won: boolean;
  durationMinutes: number;
  topSmashKmh: number;
  unforcedErrors: number;
}

export interface SeasonDigest {
  matchesPlayed: number;
  wins: number;
  losses: number;
  winRatePercent: number;
  totalMinutes: number;
  bestSmashKmh: number;
  avgUnforcedErrors: number;
}

export function buildSeasonDigest(matches: SeasonMatchEntry[]): SeasonDigest {
  if (matches.length === 0) {
    return {
      matchesPlayed: 0,
      wins: 0,
      losses: 0,
      winRatePercent: 0,
      totalMinutes: 0,
      bestSmashKmh: 0,
      avgUnforcedErrors: 0,
    };
  }

  const wins = matches.filter((m) => m.won).length;
  const totalMinutes = matches.reduce((s, m) => s + Math.max(0, m.durationMinutes), 0);
  const bestSmashKmh = Math.max(...matches.map((m) => m.topSmashKmh));
  const avgUe = matches.reduce((s, m) => s + Math.max(0, m.unforcedErrors), 0) / matches.length;

  return {
    matchesPlayed: matches.length,
    wins,
    losses: matches.length - wins,
    winRatePercent: Math.round((wins / matches.length) * 1000) / 10,
    totalMinutes: Math.round(totalMinutes),
    bestSmashKmh: Math.round(bestSmashKmh),
    avgUnforcedErrors: Math.round(avgUe * 10) / 10,
  };
}
