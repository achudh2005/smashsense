export interface LeaderboardEntry {
  player: string;
  elo: number;
  matchesPlayed: number;
  winRatePercent: number;
}

export function buildQualifiedLeaderboard(
  entries: LeaderboardEntry[],
  minMatches = 3
): LeaderboardEntry[] {
  return entries
    .filter((e) => e.matchesPlayed >= minMatches)
    .sort((a, b) => b.elo - a.elo || b.winRatePercent - a.winRatePercent);
}
