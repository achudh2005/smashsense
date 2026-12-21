export interface StabilitySample {
  hipCenterX: number;
  leftAnkleX: number;
  rightAnkleX: number;
}

export interface StabilityReport {
  stabilityScore: number; // 0-100
  centeredRatioPercent: number;
  avgStanceWidth: number;
  status: 'rock-solid' | 'balanced' | 'off-balance';
}

export function scoreBalanceStability(samples: StabilitySample[]): StabilityReport {
  if (samples.length === 0) {
    return { stabilityScore: 0, centeredRatioPercent: 0, avgStanceWidth: 0, status: 'off-balance' };
  }

  let centered = 0;
  let widthSum = 0;

  for (const s of samples) {
    const minX = Math.min(s.leftAnkleX, s.rightAnkleX);
    const maxX = Math.max(s.leftAnkleX, s.rightAnkleX);
    const width = maxX - minX;
    widthSum += width;
    if (s.hipCenterX >= minX && s.hipCenterX <= maxX) {
      centered += 1;
    }
  }

  const centeredRatioPercent = Math.round((centered / samples.length) * 1000) / 10;
  const stabilityScore = Math.round(centeredRatioPercent);
  const status: StabilityReport['status'] =
    stabilityScore >= 80 ? 'rock-solid' : stabilityScore >= 55 ? 'balanced' : 'off-balance';

  return {
    stabilityScore,
    centeredRatioPercent,
    avgStanceWidth: Math.round((widthSum / samples.length) * 1000) / 1000,
    status,
  };
}
