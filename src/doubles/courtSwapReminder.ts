export function getServingPairSideLabel(
  rightPlayer: string,
  leftPlayer: string,
  teamScoredOnOwnServe: boolean
): { rightCourt: string; leftCourt: string; swapped: boolean } {
  if (teamScoredOnOwnServe) {
    return { rightCourt: leftPlayer, leftCourt: rightPlayer, swapped: true };
  }
  return { rightCourt: rightPlayer, leftCourt: leftPlayer, swapped: false };
}
