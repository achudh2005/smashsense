export interface ScoringFormatPreset {
  id: 'bwf-21' | 'classic-15' | 'sprint-11' | 'quick-7';
  name: string;
  targetPoints: number;
  maxCap: number;
  winBy: number;
  bestOfGames: 1 | 3 | 5;
}

export const SCORING_FORMATS: Record<ScoringFormatPreset['id'], ScoringFormatPreset> = {
  'bwf-21': { id: 'bwf-21', name: 'BWF Standard (21)', targetPoints: 21, maxCap: 30, winBy: 2, bestOfGames: 3 },
  'classic-15': { id: 'classic-15', name: '15-Point Game', targetPoints: 15, maxCap: 21, winBy: 2, bestOfGames: 3 },
  'sprint-11': { id: 'sprint-11', name: '11-Point Best of 5', targetPoints: 11, maxCap: 15, winBy: 2, bestOfGames: 5 },
  'quick-7': { id: 'quick-7', name: 'Quick 7-Point Tiebreak', targetPoints: 7, maxCap: 11, winBy: 2, bestOfGames: 1 },
};

export function evaluateGameWinner(
  scoreA: number,
  scoreB: number,
  format: ScoringFormatPreset
): 'A' | 'B' | null {
  if (scoreA >= format.maxCap && scoreA > scoreB) return 'A';
  if (scoreB >= format.maxCap && scoreB > scoreA) return 'B';
  if (scoreA >= format.targetPoints && scoreA - scoreB >= format.winBy) return 'A';
  if (scoreB >= format.targetPoints && scoreB - scoreA >= format.winBy) return 'B';
  return null;
}
