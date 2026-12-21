export interface ResetTriggerResult {
  triggered: boolean;
  consecutiveLosses: number;
  consecutiveUnforcedErrors: number;
  suggestion: string;
}

export function detectMentalResetTrigger(
  recentPoints: Array<{ won: boolean; unforcedError?: boolean }>
): ResetTriggerResult {
  let consecutiveLosses = 0;
  let consecutiveUnforcedErrors = 0;

  for (let i = recentPoints.length - 1; i >= 0; i--) {
    if (!recentPoints[i].won) consecutiveLosses += 1;
    else break;
  }

  for (let i = recentPoints.length - 1; i >= 0; i--) {
    if (!recentPoints[i].won && recentPoints[i].unforcedError) consecutiveUnforcedErrors += 1;
    else break;
  }

  const triggered = consecutiveLosses >= 4 || consecutiveUnforcedErrors >= 2;
  const suggestion = triggered
    ? consecutiveUnforcedErrors >= 2
      ? 'Pause, wipe sweat, and play one safe high-percentage clear to break error streak.'
      : 'Take a slow breath, tie shoelaces/towel break, and reset your next serve target.'
    : 'Composure steady—stay locked into the current point.';

  return { triggered, consecutiveLosses, consecutiveUnforcedErrors, suggestion };
}
