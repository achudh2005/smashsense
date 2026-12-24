export interface RallyTempoResult {
  shotsPerSecond: number;
  pace: 'slow' | 'moderate' | 'fast' | 'explosive';
  note: string;
}

export function analyzeRallyTempo(shots: number, durationSec: number): RallyTempoResult {
  const s = Math.max(1, shots);
  const d = Math.max(0.5, durationSec);
  const shotsPerSecond = Math.round((s / d) * 100) / 100;

  if (shotsPerSecond >= 1.2) {
    return { shotsPerSecond, pace: 'explosive', note: 'Flat drive/smash shootout pace.' };
  }
  if (shotsPerSecond >= 0.9) {
    return { shotsPerSecond, pace: 'fast', note: 'High-tempo attacking exchange.' };
  }
  if (shotsPerSecond >= 0.65) {
    return { shotsPerSecond, pace: 'moderate', note: 'Balanced all-court rally tempo.' };
  }
  return { shotsPerSecond, pace: 'slow', note: 'High-clear / defensive tactical pace.' };
}
