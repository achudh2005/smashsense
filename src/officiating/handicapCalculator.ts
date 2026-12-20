export interface HandicapResult {
  favoredTeam: 'A' | 'B' | 'even';
  startScoreA: number;
  startScoreB: number;
  advantagePoints: number;
}

/**
 * Calculates fair starting handicap points in a 21-point game from Elo rating gap.
 * Caps handicap at maxHandicap (default 10) to keep matches competitive.
 */
export function calculateMatchHandicap(
  ratingA: number,
  ratingB: number,
  eloPerPoint = 60,
  maxHandicap = 10
): HandicapResult {
  const diff = ratingA - ratingB;
  const pts = Math.min(maxHandicap, Math.floor(Math.abs(diff) / Math.max(10, eloPerPoint)));

  if (pts === 0) {
    return { favoredTeam: 'even', startScoreA: 0, startScoreB: 0, advantagePoints: 0 };
  }

  return diff > 0
    ? { favoredTeam: 'A', startScoreA: 0, startScoreB: pts, advantagePoints: pts }
    : { favoredTeam: 'B', startScoreA: pts, startScoreB: 0, advantagePoints: pts };
}
