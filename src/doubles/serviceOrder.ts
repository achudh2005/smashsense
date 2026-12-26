export interface DoublesSwapResult {
  servingTeamSwaps: boolean;
  receivingTeamSwaps: boolean;
  nextServingSide: 'right' | 'left';
}

export function resolveDoublesSwap(
  scoringTeam: 'A' | 'B',
  previousServerTeam: 'A' | 'B',
  newServingTeamScore: number
): DoublesSwapResult {
  const servingTeamSwaps = scoringTeam === previousServerTeam;
  return {
    servingTeamSwaps,
    receivingTeamSwaps: false,
    nextServingSide: newServingTeamScore % 2 === 0 ? 'right' : 'left',
  };
}
