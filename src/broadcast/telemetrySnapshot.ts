export interface TelemetrySnapshot {
  timestampIso: string;
  scoreA: number;
  scoreB: number;
  server: 'A' | 'B';
  rallyShots: number;
  peakSmashKmh: number;
  momentumIndex: number; // -100..100
}

export function createTelemetrySnapshot(
  input: Omit<TelemetrySnapshot, 'timestampIso'>
): TelemetrySnapshot {
  return {
    timestampIso: new Date().toISOString(),
    scoreA: Math.max(0, input.scoreA),
    scoreB: Math.max(0, input.scoreB),
    server: input.server,
    rallyShots: Math.max(0, input.rallyShots),
    peakSmashKmh: Math.max(0, Math.round(input.peakSmashKmh)),
    momentumIndex: Math.max(-100, Math.min(100, Math.round(input.momentumIndex))),
  };
}
