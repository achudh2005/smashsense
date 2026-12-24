export interface FatigueDetectionResult {
  speedDropPercent: number;
  recoveryDelayPercent: number;
  tiring: boolean;
  tactic: string;
}

export function detectOpponentFatigue(
  earlySpeedMps: number,
  lateSpeedMps: number,
  earlyRecoverySec: number,
  lateRecoverySec: number
): FatigueDetectionResult {
  const speedDropPercent =
    earlySpeedMps <= 0 ? 0 : Math.round(((earlySpeedMps - lateSpeedMps) / earlySpeedMps) * 1000) / 10;
  const recoveryDelayPercent =
    earlyRecoverySec <= 0 ? 0 : Math.round(((lateRecoverySec - earlyRecoverySec) / earlyRecoverySec) * 1000) / 10;
  const tiring = speedDropPercent >= 12 || recoveryDelayPercent >= 18;

  return {
    speedDropPercent,
    recoveryDelayPercent,
    tiring,
    tactic: tiring
      ? 'Opponent is slowing—move them front-back to all four corners with clears and drops.'
      : 'Opponent movement looks fresh—mix pace and angles.',
  };
}
