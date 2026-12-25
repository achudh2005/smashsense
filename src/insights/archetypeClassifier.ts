export type PlayerStyleArchetype =
  | 'power-attacker'
  | 'net-specialist'
  | 'marathon-retriever'
  | 'all-rounder';

export function classifyPlayerArchetype(stats: {
  smashWinnerSharePercent: number;
  netWinnerSharePercent: number;
  avgRallyShots: number;
}): PlayerStyleArchetype {
  if (stats.smashWinnerSharePercent >= 45) return 'power-attacker';
  if (stats.netWinnerSharePercent >= 40) return 'net-specialist';
  if (stats.avgRallyShots >= 12) return 'marathon-retriever';
  return 'all-rounder';
}
