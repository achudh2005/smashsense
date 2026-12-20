export type CardType = 'yellow' | 'red' | 'black';

export interface MisconductEvent {
  team: 'A' | 'B';
  playerName: string;
  card: CardType;
  reason: string;
  timestampIso: string;
}

export interface EscalationOutcome {
  event: MisconductEvent;
  awardPointToOpponent: boolean;
  disqualified: boolean;
  summary: string;
}

/**
 * Applies BWF misconduct escalation:
 * - First offense = Yellow (warning)
 * - Second+ offense = Red (fault, point to opponent)
 * - Severe breach = Black (disqualification)
 */
export function recordMisconduct(
  history: MisconductEvent[],
  team: 'A' | 'B',
  playerName: string,
  reason: string,
  severe = false
): EscalationOutcome {
  let card: CardType;
  if (severe) {
    card = 'black';
  } else {
    const priorForTeam = history.filter((e) => e.team === team);
    card = priorForTeam.length === 0 ? 'yellow' : 'red';
  }

  const event: MisconductEvent = {
    team,
    playerName,
    card,
    reason,
    timestampIso: new Date().toISOString(),
  };

  return {
    event,
    awardPointToOpponent: card === 'red',
    disqualified: card === 'black',
    summary:
      card === 'yellow'
        ? `Yellow Card (Warning) to ${playerName}: ${reason}`
        : card === 'red'
          ? `Red Card (Fault + Point to Opponent) to ${playerName}: ${reason}`
          : `Black Card (Disqualified) to ${playerName}: ${reason}`,
  };
}
