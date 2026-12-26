export function countDefenseToAttackFlips(
  rallies: Array<{ startedDefensive: boolean; flippedToAttack: boolean; won: boolean }>
): { defensiveRallies: number; flips: number; flipWinRatePercent: number } {
  const def = rallies.filter((r) => r.startedDefensive);
  const flips = def.filter((r) => r.flippedToAttack);
  const flipWins = flips.filter((r) => r.won).length;
  return {
    defensiveRallies: def.length,
    flips: flips.length,
    flipWinRatePercent: flips.length === 0 ? 0 : Math.round((flipWins / flips.length) * 1000) / 10,
  };
}
