export interface EloUpdateResult {
  newRatingA: number;
  newRatingB: number;
  deltaA: number;
  deltaB: number;
  expectedWinA: number;
}

export function expectedEloScore(ratingA: number, ratingB: number): number {
  return 1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));
}

export function getAdaptiveKFactor(matchesPlayed: number, currentRating: number): number {
  if (matchesPlayed < 10) return 40;
  if (currentRating >= 2000) return 16;
  if (matchesPlayed < 30) return 32;
  return 24;
}

export function calculateEloUpdate(
  ratingA: number,
  ratingB: number,
  scoreA: 0 | 0.5 | 1,
  kFactorA = 32,
  kFactorB = kFactorA
): EloUpdateResult {
  const expectedA = expectedEloScore(ratingA, ratingB);
  const expectedB = 1 - expectedA;
  const scoreB = 1 - scoreA;

  const deltaA = Math.round(kFactorA * (scoreA - expectedA));
  const deltaB = Math.round(kFactorB * (scoreB - expectedB));

  return {
    newRatingA: Math.max(100, ratingA + deltaA),
    newRatingB: Math.max(100, ratingB + deltaB),
    deltaA,
    deltaB,
    expectedWinA: Math.round(expectedA * 1000) / 1000,
  };
}
