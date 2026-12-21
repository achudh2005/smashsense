export interface HeightSample {
  timestampMs: number;
  heightCm: number;
}

export interface JumpApex {
  apexIndex: number;
  apexTimestampMs: number;
  apexHeightCm: number;
  baselineHeightCm: number;
  clearanceCm: number;
}

export function detectJumpApex(samples: HeightSample[], minClearanceCm = 12): JumpApex | null {
  if (samples.length < 3) return null;

  const sortedHeights = [...samples.map((s) => s.heightCm)].sort((a, b) => a - b);
  const baselineHeightCm = sortedHeights[Math.floor(sortedHeights.length * 0.2)];

  let apexIndex = 0;
  for (let i = 1; i < samples.length; i++) {
    if (samples[i].heightCm > samples[apexIndex].heightCm) {
      apexIndex = i;
    }
  }

  const apex = samples[apexIndex];
  const clearanceCm = Math.round((apex.heightCm - baselineHeightCm) * 10) / 10;
  if (clearanceCm < minClearanceCm) return null;

  return {
    apexIndex,
    apexTimestampMs: apex.timestampMs,
    apexHeightCm: apex.heightCm,
    baselineHeightCm,
    clearanceCm,
  };
}
