export interface QueuePlayer {
  id: string;
  name: string;
  rating: number;
  gamesPlayed: number;
}

export interface DoublesPairing {
  teamA: [QueuePlayer, QueuePlayer];
  teamB: [QueuePlayer, QueuePlayer];
  ratingDiff: number;
}

/**
 * Selects the 4 players with the fewest games played and pairs them into the
 * most rating-balanced doubles match.
 */
export function generateBalancedDoublesMatch(players: QueuePlayer[]): DoublesPairing | null {
  if (players.length < 4) return null;

  const selected = [...players]
    .sort((a, b) => a.gamesPlayed - b.gamesPlayed || b.rating - a.rating)
    .slice(0, 4);

  const [p0, p1, p2, p3] = selected;
  const candidates: Array<{ teamA: [QueuePlayer, QueuePlayer]; teamB: [QueuePlayer, QueuePlayer] }> = [
    { teamA: [p0, p3], teamB: [p1, p2] },
    { teamA: [p0, p2], teamB: [p1, p3] },
    { teamA: [p0, p1], teamB: [p2, p3] },
  ];

  let best = candidates[0];
  let bestDiff = Infinity;

  for (const c of candidates) {
    const diff = Math.abs(c.teamA[0].rating + c.teamA[1].rating - (c.teamB[0].rating + c.teamB[1].rating));
    if (diff < bestDiff) {
      bestDiff = diff;
      best = c;
    }
  }

  return {
    teamA: best.teamA,
    teamB: best.teamB,
    ratingDiff: Math.round(bestDiff),
  };
}
