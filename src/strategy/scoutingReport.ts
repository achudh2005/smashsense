export interface ScoutingInput {
  opponentName: string;
  backhandErrorRatePercent: number;
  smashWinRatePercent: number;
  shortServePercent: number;
  longRallyWinRatePercent: number;
}

export interface ScoutingBrief {
  opponentName: string;
  primaryThreat: string;
  primaryWeakness: string;
  keyTactics: string[];
}

export function buildScoutingReport(input: ScoutingInput): ScoutingBrief {
  const keyTactics: string[] = [];

  const primaryThreat =
    input.smashWinRatePercent >= 60
      ? 'Heavy attacking smash game'
      : input.longRallyWinRatePercent >= 60
        ? 'High endurance retriever in long rallies'
        : 'Balanced all-court shotmaker';

  const primaryWeakness =
    input.backhandErrorRatePercent >= 40
      ? `Backhand pressure (${input.backhandErrorRatePercent}% error rate)`
      : input.longRallyWinRatePercent < 40
        ? 'Fades in extended rallies'
        : 'Vulnerable to sudden pace changes';

  if (input.backhandErrorRatePercent >= 35) {
    keyTactics.push('Pin opponent deep to their backhand rear corner.');
  }
  if (input.shortServePercent >= 75) {
    keyTactics.push('Step slightly closer to rush the short serve early.');
  }
  if (input.smashWinRatePercent >= 55) {
    keyTactics.push('Avoid high mid-court lifts; prioritize tight net shots and flat drives.');
  }
  if (keyTactics.length === 0) {
    keyTactics.push('Vary clear depth and keep rallies unpredictable.');
  }

  return {
    opponentName: input.opponentName,
    primaryThreat,
    primaryWeakness,
    keyTactics,
  };
}
