export type CourtSide = 'right-even' | 'left-odd';

export interface ServicePositionInfo {
  servingCourt: CourtSide;
  receivingCourt: CourtSide;
  scoreIsEven: boolean;
  cue: string;
}

/**
 * Returns the exact BWF service and receive court side for the serving side's score.
 */
export function getServiceCourtSide(serverTeamScore: number): ServicePositionInfo {
  const score = Math.max(0, Math.floor(serverTeamScore));
  const scoreIsEven = score % 2 === 0;
  const side: CourtSide = scoreIsEven ? 'right-even' : 'left-odd';

  return {
    servingCourt: side,
    receivingCourt: side, // diagonally opposite = same right/left label from each player's POV
    scoreIsEven,
    cue: scoreIsEven
      ? `Even score (${score}): serve diagonally from RIGHT court to opponent's RIGHT court.`
      : `Odd score (${score}): serve diagonally from LEFT court to opponent's LEFT court.`,
  };
}
