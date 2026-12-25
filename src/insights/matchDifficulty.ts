export type DifficultyTier = 'easy' | 'balanced' | 'tough' | 'underdog';

export function estimateMatchDifficulty(selfElo: number, opponentElo: number): {
  eloDiff: number;
  tier: DifficultyTier;
} {
  const eloDiff = Math.round(selfElo - opponentElo);
  let tier: DifficultyTier;
  if (eloDiff >= 120) tier = 'easy';
  else if (eloDiff >= -60) tier = 'balanced';
  else if (eloDiff >= -180) tier = 'tough';
  else tier = 'underdog';
  return { eloDiff, tier };
}
